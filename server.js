const express = require('express');
const cors = require('cors');
const path = require('path');
const { connectToDatabase, getCollection, getDatabaseName, getMongoUri } = require('./db');
const { PROFILE_ID: DEFAULT_PROFILE_ID, seedDemoSongs } = require('./seed-data');

const app = express();
const PORT = process.env.PORT || 8000;
const MAX_RECENT_ACTIONS = 25;

function flattenFavorites(favorites) {
    return Object.entries(favorites || {}).map(([key, song]) => ({
        key,
        title: song.title || '',
        artist: song.artist || '',
        lang: song.lang || '',
        custom: Boolean(song.custom)
    }));
}

function flattenCustomSongs(customSongs) {
    return Object.entries(customSongs || {}).flatMap(([lang, songs]) =>
        Array.isArray(songs)
            ? songs.map((song) => ({
                title: song.title || '',
                artist: song.artist || '',
                mood: song.mood || '',
                lang,
                custom: true
            }))
            : []
    );
}

function flattenHiddenSongs(hiddenSongs) {
    return Object.entries(hiddenSongs || {})
        .filter(([, hidden]) => Boolean(hidden))
        .map(([key]) => ({ key }));
}

function getLanguageBreakdown(customSongs) {
    return Object.entries(customSongs || {}).map(([lang, songs]) => ({
        lang,
        count: Array.isArray(songs) ? songs.length : 0
    }));
}

function createProfileSummary(state) {
    const favoritesList = state.favoritesList || flattenFavorites(state.favorites || {});
    const customSongsList = state.customSongsList || flattenCustomSongs(state.customSongs || {});
    const hiddenSongsList = state.hiddenSongsList || flattenHiddenSongs(state.hiddenSongs || {});

    return {
        profileId: state.profileId,
        favorites: state.favorites || {},
        favoritesList,
        customSongs: state.customSongs || {},
        customSongsList,
        hiddenSongs: state.hiddenSongs || {},
        hiddenSongsList,
        recentActions: state.recentActions || [],
        createdAt: state.createdAt || null,
        updatedAt: state.updatedAt || null,
        counts: {
            favorites: favoritesList.length,
            customSongs: customSongsList.length,
            hiddenSongs: hiddenSongsList.length
        },
        customSongsByLanguage: getLanguageBreakdown(state.customSongs || {})
    };
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Disable caching for development
app.use((req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Expires', '0');
    res.setHeader('Pragma', 'no-cache');
    next();
});

// Serve static files (HTML, CSS, JS)
app.use(express.static(__dirname));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'moodmusic.html'));
});

app.get('/app', (req, res) => {
    res.sendFile(path.join(__dirname, 'moodmusic.html'));
});

app.get('/db-viewer', (req, res) => {
    res.sendFile(path.join(__dirname, 'db-viewer.html'));
});

// API endpoint example (you can add more as needed)
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Server is running',
        database: getDatabaseName()
    });
});

app.get('/api/state', async (req, res) => {
    try {
        const profileId = (req.query.profileId || DEFAULT_PROFILE_ID).trim();
        const states = await getCollection('user_states');
        const state = await states.findOne({ profileId });

        if (!state) {
            return res.json({
                profileId,
                favorites: {},
                customSongs: {},
                hiddenSongs: {},
                favoritesList: [],
                customSongsList: [],
                hiddenSongsList: [],
                recentActions: [],
                createdAt: null,
                updatedAt: null
            });
        }

        return res.json({
            profileId: state.profileId,
            favorites: state.favorites || {},
            customSongs: state.customSongs || {},
            hiddenSongs: state.hiddenSongs || {},
            favoritesList: state.favoritesList || flattenFavorites(state.favorites || {}),
            customSongsList: state.customSongsList || flattenCustomSongs(state.customSongs || {}),
            hiddenSongsList: state.hiddenSongsList || flattenHiddenSongs(state.hiddenSongs || {}),
            recentActions: state.recentActions || [],
            createdAt: state.createdAt || null,
            updatedAt: state.updatedAt || null
        });
    } catch (error) {
        console.error('Failed to load app state:', error);
        return res.status(500).json({ error: 'Failed to load app state' });
    }
});

app.put('/api/state', async (req, res) => {
    try {
        const profileId = (req.body.profileId || DEFAULT_PROFILE_ID).trim();
        const nextState = {
            favorites: req.body.favorites && typeof req.body.favorites === 'object' ? req.body.favorites : {},
            customSongs: req.body.customSongs && typeof req.body.customSongs === 'object' ? req.body.customSongs : {},
            hiddenSongs: req.body.hiddenSongs && typeof req.body.hiddenSongs === 'object' ? req.body.hiddenSongs : {}
        };
        const action = req.body.action && typeof req.body.action === 'object' ? req.body.action : null;
        const favoritesList = flattenFavorites(nextState.favorites);
        const customSongsList = flattenCustomSongs(nextState.customSongs);
        const hiddenSongsList = flattenHiddenSongs(nextState.hiddenSongs);

        const states = await getCollection('user_states');
        const now = new Date();
        const existingState = await states.findOne(
            { profileId },
            { projection: { recentActions: 1 } }
        );
        const recentActions = Array.isArray(existingState?.recentActions) ? existingState.recentActions : [];

        if (action) {
            recentActions.unshift({
                type: action.type || 'unknown',
                message: action.message || 'User data updated',
                song: action.song || null,
                lang: action.lang || '',
                mood: action.mood || '',
                createdAt: now
            });
        }

        await states.updateOne(
            { profileId },
            {
                $set: {
                    ...nextState,
                    favoritesList,
                    customSongsList,
                    hiddenSongsList,
                    recentActions: recentActions.slice(0, MAX_RECENT_ACTIONS),
                    updatedAt: now
                },
                $setOnInsert: {
                    profileId,
                    createdAt: now
                }
            },
            { upsert: true }
        );

        return res.json({
            message: 'State saved successfully',
            profileId,
            database: getDatabaseName()
        });
    } catch (error) {
        console.error('Failed to save app state:', error);
        return res.status(500).json({ error: 'Failed to save app state' });
    }
});

app.get('/api/debug/state', async (req, res) => {
    try {
        const profileId = (req.query.profileId || DEFAULT_PROFILE_ID).trim();
        const states = await getCollection('user_states');
        const documents = await states.find({}).toArray();
        const profiles = documents.map(createProfileSummary);
        const selectedProfile = profiles.find((entry) => entry.profileId === profileId) || null;

        const totals = profiles.reduce(
            (accumulator, profile) => {
                accumulator.favorites += profile.counts.favorites;
                accumulator.customSongs += profile.counts.customSongs;
                accumulator.hiddenSongs += profile.counts.hiddenSongs;
                return accumulator;
            },
            { favorites: 0, customSongs: 0, hiddenSongs: 0 }
        );

        return res.json({
            database: getDatabaseName(),
            mongoUri: getMongoUri(),
            generatedAt: new Date().toISOString(),
            requestedProfileId: profileId,
            profileCount: profiles.length,
            totals,
            profiles,
            selectedProfile
        });
    } catch (error) {
        console.error('Failed to load debug state:', error);
        return res.status(500).json({ error: 'Failed to load debug state' });
    }
});

async function startServer() {
    try {
        await connectToDatabase();
        const seedResult = await seedDemoSongs({
            connectToDatabase,
            getCollection,
            getDatabaseName
        });
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
            console.log(`Open http://localhost:${PORT} to view the app`);
            console.log(`MongoDB connected: ${getMongoUri()} -> ${getDatabaseName()}`);
            console.log(`Demo song sync complete: ${seedResult.totalCustomSongs} demo songs available (${seedResult.addedCount} new this boot).`);
        });
    } catch (error) {
        console.error('Failed to start server because MongoDB connection failed:', error);
        process.exit(1);
    }
}

startServer();
