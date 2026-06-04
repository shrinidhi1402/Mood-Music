const PROFILE_ID = 'default-profile';

const SEED_SONGS = {
  en: [
    { title: 'Walking on Sunshine', artist: 'Katrina and the Waves', mood: 'happy' },
    { title: 'Good as Hell', artist: 'Lizzo', mood: 'happy' },
    { title: 'Perfect', artist: 'Ed Sheeran', mood: 'romantic' },
    { title: 'All of Me', artist: 'John Legend', mood: 'romantic' },
    { title: 'Sunset Lover', artist: 'Petit Biscuit', mood: 'chill' },
    { title: 'Electric Feel', artist: 'MGMT', mood: 'chill' },
    { title: 'Experience', artist: 'Ludovico Einaudi', mood: 'focus' },
    { title: 'Time', artist: 'Hans Zimmer', mood: 'focus' },
    { title: 'Someone You Loved', artist: 'Lewis Capaldi', mood: 'sad' },
    { title: 'The Night We Met', artist: 'Lord Huron', mood: 'sad' },
    { title: 'Titanium', artist: 'David Guetta ft. Sia', mood: 'energetic' },
    { title: 'Stronger', artist: 'Kanye West', mood: 'energetic' }
  ],
  hi: [
    { title: 'Nashe Si Chadh Gayi', artist: 'Arijit Singh', mood: 'happy' },
    { title: 'Balam Pichkari', artist: 'Vishal Dadlani, Shalmali Kholgade', mood: 'happy' },
    { title: 'Tum Hi Ho', artist: 'Arijit Singh', mood: 'romantic' },
    { title: 'Raabta', artist: 'Arijit Singh', mood: 'romantic' },
    { title: 'Khairiyat', artist: 'Arijit Singh', mood: 'chill' },
    { title: 'Agar Tum Saath Ho', artist: 'Alka Yagnik, Arijit Singh', mood: 'chill' },
    { title: 'Kun Faya Kun (Instrumental)', artist: 'A.R. Rahman', mood: 'focus' },
    { title: 'Roobaroo (Instrumental)', artist: 'A.R. Rahman', mood: 'focus' },
    { title: 'Channa Mereya', artist: 'Arijit Singh', mood: 'sad' },
    { title: 'Ae Dil Hai Mushkil', artist: 'Arijit Singh', mood: 'sad' },
    { title: 'Malhari', artist: 'Vishal Dadlani', mood: 'energetic' },
    { title: 'Apna Time Aayega', artist: 'Ranveer Singh', mood: 'energetic' }
  ]
};

function mergeSongs(existingSongs = [], newSongs = []) {
  const merged = [...existingSongs];

  for (const song of newSongs) {
    const exists = merged.some(
      (entry) =>
        entry.title === song.title &&
        entry.artist === song.artist &&
        entry.mood === song.mood
    );

    if (!exists) {
      merged.push(song);
    }
  }

  return merged;
}

function buildCustomSongsList(customSongs = {}) {
  return Object.entries(customSongs).flatMap(([lang, songs]) =>
    Array.isArray(songs)
      ? songs.map((song) => ({
          title: song.title,
          artist: song.artist,
          mood: song.mood,
          lang,
          custom: true
        }))
      : []
  );
}

async function seedDemoSongs({ connectToDatabase, getCollection, getDatabaseName, profileId = PROFILE_ID } = {}) {
  if (!connectToDatabase || !getCollection || !getDatabaseName) {
    throw new Error('seedDemoSongs requires connectToDatabase, getCollection, and getDatabaseName');
  }

  await connectToDatabase();

  const states = await getCollection('user_states');
  const existingState = await states.findOne({ profileId });
  const now = new Date();
  const customSongs = {
    ...(existingState?.customSongs || {})
  };

  let addedCount = 0;

  for (const [lang, songs] of Object.entries(SEED_SONGS)) {
    const existingSongs = Array.isArray(customSongs[lang]) ? customSongs[lang] : [];
    const mergedSongs = mergeSongs(existingSongs, songs);
    addedCount += mergedSongs.length - existingSongs.length;
    customSongs[lang] = mergedSongs;
  }

  if (existingState && addedCount === 0) {
    return {
      profileId,
      addedCount,
      totalCustomSongs: buildCustomSongsList(customSongs).length,
      database: getDatabaseName()
    };
  }

  const customSongsList = buildCustomSongsList(customSongs);
  const recentActions = Array.isArray(existingState?.recentActions) ? [...existingState.recentActions] : [];
  recentActions.unshift({
    type: 'seed-songs',
    message: addedCount > 0
      ? `Seeded ${addedCount} demo songs into MongoDB`
      : 'Initialized MongoDB demo songs',
    song: null,
    lang: 'en,hi',
    mood: 'all',
    createdAt: now
  });

  await states.updateOne(
    { profileId },
    {
      $set: {
        profileId,
        favorites: existingState?.favorites || {},
        favoritesList: existingState?.favoritesList || [],
        customSongs,
        customSongsList,
        hiddenSongs: existingState?.hiddenSongs || {},
        hiddenSongsList: existingState?.hiddenSongsList || [],
        recentActions: recentActions.slice(0, 25),
        updatedAt: now
      },
      $setOnInsert: {
        createdAt: now
      }
    },
    { upsert: true }
  );

  return {
    profileId,
    addedCount,
    totalCustomSongs: customSongsList.length,
    database: getDatabaseName()
  };
}

module.exports = {
  PROFILE_ID,
  SEED_SONGS,
  buildCustomSongsList,
  mergeSongs,
  seedDemoSongs
};
