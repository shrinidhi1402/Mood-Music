// ====== FIREBASE INITIALIZATION ======
const firebaseConfig = {
  apiKey: "AIzaSyDpXTwmLvrWy_ypN3l5vwAUHBkHeiLVjJo",
  authDomain: "moodmusic-d128c.firebaseapp.com",
  databaseURL: "https://moodmusic-d128c-default-rtdb.firebaseio.com",
  projectId: "moodmusic-d128c",
  storageBucket: "moodmusic-d128c.firebasestorage.app",
  messagingSenderId: "393641821759",
  appId: "1:393641821759:web:88ebf78c70e49000239a8a",
  measurementId: "G-QYCE320G6Z"
};
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

let currentUser = { uid: 'public' };

try {
  database.ref('users/' + currentUser.uid + '/lastLogin').set(new Date().toISOString())
    .catch(err => console.warn('Database update failed:', err));
} catch (e) {
  console.warn('Database not configured:', e);
}

// Logout logic
document.getElementById('logoutBtn')?.addEventListener('click', () => {
  window.location.reload();
});

// ====== BASE CONTENT (language + mood tracks) ======
const CONTENT = {
  en: {
    label: 'English',
    flag: '🇺🇸',
    moods: {
      happy: [
        { title: "Can't Stop the Feeling!", artist: "Justin Timberlake" },
        { title: "Good 4 U", artist: "Olivia Rodrigo" },
        { title: "Levitating", artist: "Dua Lipa" },
        { title: "Blinding Lights", artist: "The Weeknd" },
        { title: "Happy", artist: "Pharrell Williams" }
      ],
      romantic: [
        { title: "Perfect", artist: "Ed Sheeran" },
        { title: "All of Me", artist: "John Legend" },
        { title: "Thinking Out Loud", artist: "Ed Sheeran" },
        { title: "At My Worst", artist: "Pink Sweat$" },
        { title: "Make You Feel My Love", artist: "Adele" }
      ],
      chill: [
        { title: "Sunset Lover", artist: "Petit Biscuit" },
        { title: "Coffee", artist: "Beabadoobee" },
        { title: "Slow Dancing in the Dark", artist: "Joji" },
        { title: "Weightless", artist: "Marconi Union" },
        { title: "Stay", artist: "Rihanna ft. Mikky Ekko" }
      ],
      focus: [
        { title: "Experience", artist: "Ludovico Einaudi" },
        { title: "Time", artist: "Hans Zimmer" },
        { title: "Prelude", artist: "Jon Hopkins" },
        { title: "Electra", artist: "Airstream" },
        { title: "Nuvole Bianche", artist: "Ludovico Einaudi" }
      ],
      sad: [
        { title: "Someone You Loved", artist: "Lewis Capaldi" },
        { title: "When The Party's Over", artist: "Billie Eilish" },
        { title: "Skinny Love", artist: "Bon Iver" },
        { title: "All I Want", artist: "Kodaline" },
        { title: "The Night We Met", artist: "Lord Huron" }
      ],
      energetic: [
        { title: "Titanium", artist: "David Guetta ft. Sia" },
        { title: "Eye of the Tiger", artist: "Survivor" },
        { title: "Don't Let Me Down", artist: "The Chainsmokers" },
        { title: "Stronger", artist: "Kanye West" },
        { title: "Thunder", artist: "Imagine Dragons" }
      ]
    }
  },
  hi: {
    label: 'Hindi',
    flag: '🇮🇳',
    moods: {
      happy: [
        { title: "Nashe Si Chadh Gayi", artist: "Arijit Singh" },
        { title: "Gallan Goodiyaan", artist: "Dil Dhadakne Do" },
        { title: "Kala Chashma", artist: "Amar Arshi" },
        { title: "Badtameez Dil", artist: "Sajid-Wajid" },
        { title: "Balam Pichkari", artist: "Vishal Dadlani, Shalmali Kholgade" }
      ],
      romantic: [
        { title: "Tum Hi Ho", artist: "Arijit Singh" },
        { title: "Raabta", artist: "Arijit Singh" },
        { title: "Tera Ban Jaunga", artist: "Tulsi Kumar & Akhil Sachdeva" },
        { title: "Mast Magan", artist: "Arijit Singh" },
        { title: "Pehla Nasha", artist: "Udit Narayan, Sadhana Sargam" }
      ],
      chill: [
        { title: "Khairiyat", artist: "Arijit Singh" },
        { title: "Agar Tum Saath Ho", artist: "Alka Yagnik, Arijit Singh" },
        { title: "Phir Le Aya Dil", artist: "Rekha Bhardwaj" },
        { title: "Dil Diyan Gallan", artist: "Atif Aslam" },
        { title: "Safar", artist: "Neeti Mohan" }
      ],
      focus: [
        { title: "Kun Faya Kun (Instrumental)", artist: "A.R. Rahman" },
        { title: "Maa", artist: "A. R. Rahman" },
        { title: "Roobaroo (Instrumental)", artist: "A. R. Rahman" },
        { title: "Jana Gana Mana (Instrumental)", artist: "A.R. Rahman" },
        { title: "Vande Mataram (Instrumental)", artist: "A.R. Rahman" }
      ],
      sad: [
        { title: "Channa Mereya", artist: "Arijit Singh" },
        { title: "Tujhe Kitna Chahne Lage", artist: "Arijit Singh" },
        { title: "Tum Se Hi", artist: "Mohit Chauhan" },
        { title: "Humsafar", artist: "Akhtar Chanal" },
        { title: "Ae Dil Hai Mushkil", artist: "Arijit Singh" }
      ],
      energetic: [
        { title: "Malhari", artist: "Vishal Dadlani" },
        { title: "Jai Ho", artist: "A. R. Rahman" },
        { title: "Aala Re Aala", artist: "Sukhwinder Singh" },
        { title: "Apna Time Aayega", artist: "Ranveer Singh" },
        { title: "Khalibali", artist: "Shivam Pathak" }
      ]
    }
  },
  kn: {
    label: 'Kannada',
    flag: '🇮🇳',
    moods: {
      happy: [
        { title: "Jigijigi", artist: "Vijay Prakash" },
        { title: "Ondu Malebillu", artist: "Sonu Nigam" },
        { title: "Bombe Helutaite", artist: "Vijay Prakash" },
        { title: "Ee Bhoomi Bannada Buguri", artist: "C. Ashwath" },
        { title: "Dum Dum", artist: "Armaan Malik" }
      ],
      romantic: [
        { title: "Neene Neene", artist: "Vijay Prakash" },
        { title: "Mungaru Maleye", artist: "Sonu Nigam" },
        { title: "Ninna Danigagi", artist: "Vijay Prakash" },
        { title: "Usire Usire", artist: "Shreya Ghoshal" },
        { title: "Yaare Koogadali", artist: "Shreya Ghoshal" }
      ],
      chill: [
        { title: "Hesaru Pyaru", artist: "Raghu Dixit" },
        { title: "Mysore Mallige", artist: "Rajkumar" },
        { title: "Kanasina Rani", artist: "Rajkumar" },
        { title: "Onde Ondu Saari", artist: "S. Janaki" },
        { title: "Annange Love Aagidhe", artist: "Santosh Venky" }
      ],
      focus: [
        { title: "Vande Mataram (Kannada)", artist: "A.R. Rahman" },
        { title: "Flute Instrumental", artist: "Ricky Kej" },
        { title: "Mysore Palace Theme", artist: "Instrumental" },
        { title: "Karnataka Classical", artist: "Traditional" },
        { title: "Peaceful Kannada", artist: "Instrumental" }
      ],
      sad: [
        { title: "Ee Sanje Yakagide", artist: "Rajkumar" },
        { title: "Baare Baare", artist: "Vijay Prakash" },
        { title: "Gelathi", artist: "Armaan Malik" },
        { title: "Nagu Enderidu", artist: "Rajkumar" },
        { title: "Elliruve Hengasu", artist: "Rajkumar" }
      ],
      energetic: [
        { title: "Yaarige Yaaro", artist: "Vijay Prakash" },
        { title: "Jogayya", artist: "V. Harikrishna" },
        { title: "Birugaali", artist: "Vijay Prakash" },
        { title: "Super Maga", artist: "Various Artists" },
        { title: "Endendu Ninnanu", artist: "Armaan Malik" }
      ]
    }
  },
  ta: {
    label: 'Tamil',
    flag: '🇮🇳',
    moods: {
      happy: [
        { title: "Aalaporaan Tamizhan", artist: "Kailash Kher" },
        { title: "Verithanam", artist: "Anirudh Ravichander" },
        { title: "Why This Kolaveri Di", artist: "Dhanush" },
        { title: "Vaathi Coming", artist: "Gana Balachandar" },
        { title: "Rowdy Baby", artist: "Dhanush, Dhee" }
      ],
      romantic: [
        { title: "Kannana Kanney", artist: "Sid Sriram" },
        { title: "Thalli Pogathey", artist: "A.R. Rahman" },
        { title: "Vaseegara", artist: "Bombay Jayashri" },
        { title: "Nenjukkule", artist: "Sid Sriram" },
        { title: "Idhayathai Yedho Ondru", artist: "Karthik" }
      ],
      chill: [
        { title: "Munbe Vaa", artist: "Naresh Iyer" },
        { title: "Adiye", artist: "Sid Sriram" },
        { title: "Kaatril Varum Geetham", artist: "S. P. Balasubrahmanyam" },
        { title: "Mazhai Kuruvi", artist: "Haricharan" },
        { title: "Yennai Arindhaal", artist: "Vijay Yesudas" }
      ],
      focus: [
        { title: "Theme of Baahubali", artist: "M. M. Keeravani" },
        { title: "Flute Meditation Tamil", artist: "Instrumental" },
        { title: "Carnatic Bliss", artist: "Traditional" },
        { title: "Tamil Veena", artist: "Instrumental" },
        { title: "Peaceful Tamil", artist: "Instrumental" }
      ],
      sad: [
        { title: "Kadhal Rojave", artist: "A.R. Rahman" },
        { title: "Maruvaarthai", artist: "Sid Sriram" },
        { title: "Yennai Maatrum Kadhale", artist: "Sid Sriram" },
        { title: "Oru Naalil", artist: "Vijay Yesudas" },
        { title: "Nee Paartha Vizhigal", artist: "K.J. Yesudas" }
      ],
      energetic: [
        { title: "Oruvan Oruvan", artist: "Anirudh Ravichander" },
        { title: "Surviva", artist: "Yogi B, Mali Manoj" },
        { title: "Meesaya Murukku", artist: "Hiphop Tamizha" },
        { title: "Takkunu Takkunu", artist: "Anirudh Ravichander" },
        { title: "Aathichudi", artist: "Hip Hop Tamizha" }
      ]
    }
  },
  te: {
    label: 'Telugu',
    flag: '🇮🇳',
    moods: {
      happy: [
        { title: "Butta Bomma", artist: "Armaan Malik" },
        { title: "Samajavaragamana", artist: "Sid Sriram" },
        { title: "Inkem Inkem", artist: "Sid Sriram" },
        { title: "Vachadayyo Saami", artist: "Shweta Mohan" },
        { title: "Ramuloo Ramulaa", artist: "Anurag Kulkarni" }
      ],
      romantic: [
        { title: "Neeli Neeli Aakasam", artist: "Sid Sriram" },
        { title: "Choosale Kallaraa", artist: "Yazin Nizar" },
        { title: "Ninnila", artist: "Armaan Malik" },
        { title: "Oh Baby", artist: "Sid Sriram" },
        { title: "Priyathama Priyathama", artist: "K.S. Chithra" }
      ],
      chill: [
        { title: "Adiga Adiga", artist: "Armaan Malik" },
        { title: "Maate Vinadhuga", artist: "Sid Sriram" },
        { title: "Ee Kshanam", artist: "Sagar" },
        { title: "Journey Song", artist: "Yazin Nizar" },
        { title: "Uppena", artist: "Javed Ali" }
      ],
      focus: [
        { title: "Veera Telangana", artist: "Instrumental" },
        { title: "Telugu Classical", artist: "Traditional" },
        { title: "Peaceful Telugu", artist: "Instrumental" },
        { title: "Nadaswaram", artist: "Instrumental" },
        { title: "Swarabhishekam", artist: "Instrumental" }
      ],
      sad: [
        { title: "Nee Kallalona", artist: "Kapil Kapilan" },
        { title: "Kanulalo", artist: "Sid Sriram" },
        { title: "Evare", artist: "Anurag Kulkarni" },
        { title: "Ninne Pelladatha", artist: "S.P. Balasubrahmanyam" },
        { title: "Yemito", artist: "Sagar, Ramya Behara" }
      ],
      energetic: [
        { title: "Srivalli", artist: "Javed Ali" },
        { title: "Arabic Kuthu", artist: "Anirudh Ravichander" },
        { title: "Dhaakad", artist: "Anurag Kulkarni" },
        { title: "Bullet", artist: "Performance" },
        { title: "Pakka Local", artist: "Geetha Madhuri" }
      ]
    }
  },
  es: {
    label: 'Spanish',
    flag: '🇪🇸',
    moods: {
      happy: [
        { title: "Vivir Mi Vida", artist: "Marc Anthony" },
        { title: "Bailando", artist: "Enrique Iglesias" },
        { title: "La Bicicleta", artist: "Carlos Vives & Shakira" },
        { title: "Danza Kuduro", artist: "Don Omar" },
        { title: "La Camisa Negra", artist: "Juanes" }
      ],
      romantic: [
        { title: "Bésame", artist: "Valentino" },
        { title: "Corazón Espinado", artist: "Santana & Maná" },
        { title: "Bailamos", artist: "Enrique Iglesias" },
        { title: "Te Amo", artist: "Franco De Vita" },
        { title: "Propuesta Indecente", artist: "Romeo Santos" }
      ],
      chill: [
        { title: "Amor Eterno (Acoustic)", artist: "Juan Gabriel" },
        { title: "Agua", artist: "Jarina De Marco" },
        { title: "Te Vi Venir", artist: "Sin Bandera" },
        { title: "Rayando el Sol (Acoustic)", artist: "Maná" },
        { title: "Fotografía", artist: "Juanes & Nelly Furtado" }
      ],
      focus: [
        { title: "Clubbed to Death (Spanish Mix)", artist: "Rob Dougan" },
        { title: "El Seco", artist: "Instrumental Focus" },
        { title: "Meditacion", artist: "Instrumental Latino" },
        { title: "Piano Study", artist: "Various Artists" },
        { title: "Paz Interior", artist: "Instrumental" }
      ],
      sad: [
        { title: "El Triste", artist: "José José" },
        { title: "La Llorona", artist: "Chavela Vargas" },
        { title: "Aunque No Sea Conmigo", artist: "Depedro" },
        { title: "Perdón", artist: "Nicky Jam & Enrique Iglesias" },
        { title: "Si Nos Dejan", artist: "Luis Miguel" }
      ],
      energetic: [
        { title: "Gasolina", artist: "Daddy Yankee" },
        { title: "La Gozadera", artist: "Gente de Zona" },
        { title: "Taki Taki", artist: "DJ Snake" },
        { title: "Mi Gente", artist: "J Balvin, Willy William" },
        { title: "Despacito", artist: "Luis Fonsi ft. Daddy Yankee" }
      ]
    }
  },
  fr: {
    label: 'French',
    flag: '🇫🇷',
    moods: {
      happy: [
        { title: "Dernière Danse", artist: "Indila" },
        { title: "Papaoutai", artist: "Stromae" },
        { title: "Tous Les Mêmes", artist: "Stromae" },
        { title: "Balance Ton Quoi", artist: "Angèle" },
        { title: "La Vie En Rose", artist: "Édith Piaf" }
      ],
      romantic: [
        { title: "La Vie En Rose", artist: "Édith Piaf" },
        { title: "Je T'aime", artist: "Lara Fabian" },
        { title: "Les Champs-Élysées", artist: "Joe Dassin" },
        { title: "Love Story", artist: "Indila" },
        { title: "Non, Je Ne Regrette Rien", artist: "Édith Piaf" }
      ],
      chill: [
        { title: "Comme Des Enfants", artist: "Cœur de Pirate" },
        { title: "La Mer", artist: "Charles Trenet" },
        { title: "Les Passants", artist: "Zaz" },
        { title: "Je Vole", artist: "Louane" },
        { title: "Mistral Gagnant", artist: "Renaud" }
      ],
      focus: [
        { title: "Gymnopédie No. 1", artist: "Erik Satie" },
        { title: "Clair de Lune", artist: "Claude Debussy" },
        { title: "Pavane", artist: "Gabriel Fauré" },
        { title: "Le Carnaval des Animaux", artist: "Camille Saint-Saëns" },
        { title: "Boléro", artist: "Maurice Ravel" }
      ],
      sad: [
        { title: "Ne Me Quitte Pas", artist: "Jacques Brel" },
        { title: "Je Suis Malade", artist: "Serge Lama" },
        { title: "Les Feuilles Mortes", artist: "Yves Montand" },
        { title: "Quand On N'a Que L'amour", artist: "Jacques Brel" },
        { title: "Amsterdam", artist: "Jacques Brel" }
      ],
      energetic: [
        { title: "Alors On Danse", artist: "Stromae" },
        { title: "Djadja", artist: "Aya Nakamura" },
        { title: "Tout Oublier", artist: "Angèle ft. Roméo Elvis" },
        { title: "Carmen", artist: "Stromae" },
        { title: "Copines", artist: "Aya Nakamura" }
      ]
    }
  }
};

// ====== DOM & STATE ======
const moodArea = document.getElementById('moodArea');
const playlistEl = document.getElementById('playlist');
const listTitle = document.getElementById('listTitle');
const subTitle = document.getElementById('subTitle');
const preview = document.getElementById('preview');
const searchInput = document.getElementById('searchInput');
const favCountEl = document.getElementById('favCount');
const exportBtn = document.getElementById('exportBtn');
const shareBtn = document.getElementById('shareBtn');
const clearFavsBtn = document.getElementById('clearFavsBtn');
const moodTextInput = document.getElementById('moodText');
const themeToggle = document.getElementById('themeToggle');
const newTitle = document.getElementById('newTitle');
const newArtist = document.getElementById('newArtist');
const addSongBtn = document.getElementById('addSongBtn');
const viewFavsBtn = document.getElementById('viewFavsBtn');
const songModal = document.getElementById('songModal');
const songOptions = document.getElementById('songOptions');
const closeModal = document.getElementById('closeModal');

let currentLang = null;
let currentMood = null;
let favorites = {};
let customSongs = {};
let hiddenSongs = {};

// ====== FIREBASE DATA HELPERS ======
function getUserRef() {
  if (!currentUser) return null;
  return database.ref('users/' + currentUser.uid);
}

function loadUserData() {
  if (!currentUser) return Promise.resolve();
  
  return getUserRef().once('value').then(snapshot => {
    const data = snapshot.val() || {};
    favorites = data.favorites || {};
    customSongs = data.customSongs || {};
    hiddenSongs = data.hiddenSongs || {};
    updateFavCount();
  });
}

function saveFavorites() {
  if (!currentUser) return;
  getUserRef().child('favorites').set(favorites);
  updateFavCount();
}

function saveCustomSongs() {
  if (!currentUser) return;
  getUserRef().child('customSongs').set(customSongs);
}

function saveHiddenSongs() {
  if (!currentUser) return;
  getUserRef().child('hiddenSongs').set(hiddenSongs);
}

function updateFavCount() {
  favCountEl.textContent = Object.keys(favorites).length;
}

function formatKey(song, lang) {
  return `${lang}|${song.title} - ${song.artist}`;
}

function openSearchOnSpotify(song, lang) {
  const q = encodeURIComponent(`${song.title} ${song.artist || ''}`);
  window.open(`https://open.spotify.com/search/${q}`, '_blank');
}

function openSearchOnYouTube(song, lang) {
  const q = encodeURIComponent(`${song.title} ${song.artist || ''} ${lang === 'hi' ? 'Hindi' : lang === 'es' ? 'Spanish' : ''}`.trim());
  window.open(`https://www.youtube.com/results?search_query=${q}`, '_blank');
}

// ====== THEME ======
function applyTheme(t) {
  if (t === 'light') document.documentElement.classList.add('light-theme');
  else document.documentElement.classList.remove('light-theme');
  try { localStorage.setItem('moodTunesTheme', t); } catch (e) { }
}

themeToggle.addEventListener('click', () => {
  const current = localStorage.getItem('moodTunesTheme') === 'light' ? 'light' : 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
});

(function initTheme() {
  const t = localStorage.getItem('moodTunesTheme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme:light)').matches ? 'light' : 'dark');
  applyTheme(t);
})();

// ====== RENDER LANGUAGES AS DROPDOWN ======
function populateLanguages() {
  console.log('🔍 populateLanguages called');
  const languageSelect = document.getElementById('languageSelect');
  console.log('🔍 languageSelect element:', languageSelect);
  console.log('🔍 CONTENT keys:', Object.keys(CONTENT));
  
  if (!languageSelect) {
    console.error('❌ languageSelect element not found');
    return;
  }
  
  // Only show Hindi and English for now
  const allowedLanguages = ['en', 'hi'];
  
  languageSelect.innerHTML = '<option value="">-- Choose a language --</option>';
  for (const code of allowedLanguages) {
    if (CONTENT[code]) {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = `${CONTENT[code].flag} ${CONTENT[code].label}`;
      languageSelect.appendChild(opt);
      console.log('✅ Added option:', code, CONTENT[code].label);
    }
  }
  console.log('🔍 populateLanguages completed. Total options:', languageSelect.options.length);
}

function selectLanguage(lang) {
  currentLang = lang;
  try { localStorage.setItem('moodTunesLang', currentLang); } catch (e) { }
  
  // Update dropdown value
  const languageSelect = document.getElementById('languageSelect');
  if (languageSelect) {
    languageSelect.value = lang;
  }
  
  currentMood = null;
  listTitle.textContent = `Pick a mood — ${CONTENT[currentLang].label}`;
  subTitle.textContent = `Select a mood to see tracks in ${CONTENT[currentLang].label}`;
  preview.style.display = 'none';
  renderMoodButtons();
  playlistEl.innerHTML = `<div class="empty">Pick a mood to display curated tracks in ${CONTENT[currentLang].label}.</div>`;
  updateFavCount();
}

function renderMoodButtons() {
  moodArea.innerHTML = '';
  const moods = Object.keys(CONTENT[currentLang].moods);
  for (const mood of moods) {
    const btn = document.createElement('button');
    btn.className = 'mood-btn';
    btn.dataset.mood = mood;
    const label = mood.charAt(0).toUpperCase() + mood.slice(1);
    btn.innerHTML = `${moodEmoji(mood)} ${label}`;
    btn.addEventListener('click', () => selectMood(mood));
    moodArea.appendChild(btn);
  }
}

function moodEmoji(mood) {
  const emojis = {
    happy: '😊',
    romantic: '💕',
    chill: '😌',
    focus: '🧠',
    sad: '😔',
    energetic: '⚡'
  };
  return emojis[mood] || '🎵';
}

// ====== MERGE CUSTOM SONGS WITH BASE CONTENT FOR CURRENT LANG ======
function getAllSongsForLangAndMood(lang, mood) {
  const base = (CONTENT[lang] && CONTENT[lang].moods[mood]) ? CONTENT[lang].moods[mood].slice() : [];
  const customForLang = customSongs[lang] || [];
  const customFiltered = customForLang.filter(s => s.mood === mood).map(s => ({ 
    title: s.title, 
    artist: s.artist || 'Unknown Artist', 
    custom: true 
  }));
  const all = [...customFiltered, ...base];
  // Filter out hidden songs
  return all.filter(song => !hiddenSongs[formatKey(song, lang)]);
}

// ====== RENDER PLAYLIST ======
function renderPlaylist(mood, filter = '') {
  playlistEl.innerHTML = '';
  const data = getAllSongsForLangAndMood(currentLang, mood);
  const filtered = data.filter(s => (s.title + ' ' + (s.artist || '')).toLowerCase().includes(filter.toLowerCase()));
  
  if (filtered.length === 0) {
    playlistEl.innerHTML = `<div class="empty">No tracks found for ${mood} in ${CONTENT[currentLang].label}.</div>`;
    return;
  }
  
  for (const song of filtered) {
    const lang = currentLang;
    const k = formatKey(song, lang);
    const div = document.createElement('div');
    div.className = 'song';
    div.innerHTML = `
      <div>
        <div class="title">${song.title}${song.custom ? ' • (custom)' : ''}</div>
        <div class="artist">${song.artist || 'Unknown Artist'}</div>
      </div>
      <div class="actions">
        <button class="btn secondary open-yt">YouTube</button>
        <button class="btn primary open-spot">Spotify</button>
        <button class="btn secondary delete-btn" title="Delete song">🗑️</button>
        <button class="fav ${favorites[k] ? 'active' : ''}" title="Toggle favorite">${favorites[k] ? '♥' : '♡'}</button>
      </div>`;
    
    // Clicking the whole card (except buttons) opens Spotify
    div.addEventListener('click', (e) => {
      if (e.target.closest('.fav') || e.target.closest('.delete-btn')) return;
      if (e.target.closest('.open-yt') || e.target.closest('.open-spot')) return;
      openSearchOnSpotify(song, lang);
    });
    
    div.querySelector('.open-yt').addEventListener('click', (ev) => {
      ev.stopPropagation();
      openSearchOnYouTube(song, lang);
    });
    
    div.querySelector('.open-spot').addEventListener('click', (ev) => {
      ev.stopPropagation();
      openSearchOnSpotify(song, lang);
    });

    // Delete Handler
    const delBtn = div.querySelector('.delete-btn');
    delBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (!confirm(`Delete "${song.title}"?`)) return;

      // If custom, remove from customSongs
      if (song.custom) {
        if (customSongs[lang]) {
          customSongs[lang] = customSongs[lang].filter(s => !(s.title === song.title && s.artist === song.artist));
          saveCustomSongs();
        }
      } else {
        // If built-in, add to hiddenSongs
        hiddenSongs[k] = true;
        saveHiddenSongs();
      }

      // Also remove from favorites if present
      if (favorites[k]) {
        delete favorites[k];
        saveFavorites();
      }

      renderPlaylist(mood, searchInput.value.trim());
    });

    const favBtn = div.querySelector('.fav');
    favBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (favorites[k]) {
        delete favorites[k];
        favBtn.classList.remove('active');
        favBtn.textContent = '♡';
      } else {
        favorites[k] = { ...song, lang };
        favBtn.classList.add('active');
        favBtn.textContent = '♥';
      }
      saveFavorites();
    });
    
    playlistEl.appendChild(div);
  }
}

// ====== LANGUAGE & MOOD SELECTION ======
function selectMood(mood) {
  currentMood = mood;
  // remove active from all mood buttons and the favorites button
  Array.from(moodArea.children).forEach(b => b.classList.remove('active'));
  viewFavsBtn.classList.remove('active');

  if (mood === 'favorites') {
    viewFavsBtn.classList.add('active');
    listTitle.textContent = `My Favorites ❤️`;
    subTitle.textContent = `All your starred tracks across all languages.`;
    preview.style.display = 'none';
    renderFavorites(searchInput.value.trim());
  } else {
    const btn = Array.from(moodArea.children).find(b => b.dataset.mood === mood);
    if (btn) btn.classList.add('active');
    listTitle.textContent = `${mood.charAt(0).toUpperCase() + mood.slice(1)} vibes — ${CONTENT[currentLang].label}`;
    subTitle.textContent = `Curated tracks for ${mood} in ${CONTENT[currentLang].label}.`;
    preview.style.display = 'block';
    preview.className = 'bg-mood bg-' + mood;
    preview.textContent = `${CONTENT[currentLang].label} • ${mood.toUpperCase()}`;
    renderPlaylist(mood, searchInput.value.trim());
  }
  
  try {
    localStorage.setItem('moodTunesLastMood', JSON.stringify({ lang: currentLang, mood: currentMood }));
  } catch (e) { }
}

viewFavsBtn.addEventListener('click', () => selectMood('favorites'));

function renderFavorites(filter = '') {
  playlistEl.innerHTML = '';
  const favList = Object.values(favorites);
  // Filter out hidden songs from favorites too
  const visibleFavs = favList.filter(s => {
    const k = formatKey(s, s.lang || 'en');
    return !hiddenSongs[k];
  });
  const filtered = visibleFavs.filter(s => (s.title + ' ' + (s.artist || '')).toLowerCase().includes(filter.toLowerCase()));

  if (filtered.length === 0) {
    playlistEl.innerHTML = `<div class="empty">You haven't added any favorites yet or none match your filter.</div>`;
    return;
  }

  for (const song of filtered) {
    const lang = song.lang || 'en';
    const k = formatKey(song, lang);
    const div = document.createElement('div');
    div.className = 'song';
    div.innerHTML = `
      <div>
        <div class="title">${song.title}${song.custom ? ' • (custom)' : ''}</div>
        <div class="artist">${song.artist || 'Unknown Artist'} <span class="hint" style="font-size:10px">(${lang.toUpperCase()})</span></div>
      </div>
      <div class="actions">
        <button class="btn secondary open-yt">YouTube</button>
        <button class="btn primary open-spot">Spotify</button>
        <button class="btn secondary delete-btn" title="Delete globally">🗑️</button>
        <button class="fav active" title="Remove from favorites">♥</button>
      </div>`;

    div.addEventListener('click', (e) => {
      if (e.target.closest('.fav') || e.target.closest('.delete-btn') || e.target.closest('.open-yt') || e.target.closest('.open-spot')) return;
      openSearchOnSpotify(song, lang);
    });
    
    div.querySelector('.open-yt').addEventListener('click', (ev) => {
      ev.stopPropagation();
      openSearchOnYouTube(song, lang);
    });
    
    div.querySelector('.open-spot').addEventListener('click', (ev) => {
      ev.stopPropagation();
      openSearchOnSpotify(song, lang);
    });

    // Delete btn in favorites (removes globally)
    const delBtn = div.querySelector('.delete-btn');
    delBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (!confirm(`Permanently delete "${song.title}" from all lists?`)) return;

      // If custom, remove from customSongs
      if (song.custom) {
        if (customSongs[lang]) {
          customSongs[lang] = customSongs[lang].filter(s => !(s.title === song.title && s.artist === song.artist));
          saveCustomSongs();
        }
      } else {
        // If built-in, add to hiddenSongs
        hiddenSongs[k] = true;
        saveHiddenSongs();
      }

      // remove from favorites
      delete favorites[k];
      saveFavorites();

      renderFavorites(searchInput.value.trim()); // refresh view
    });

    const favBtn = div.querySelector('.fav');
    favBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      delete favorites[k];
      saveFavorites();
      renderFavorites(searchInput.value.trim()); // refresh view
    });
    
    playlistEl.appendChild(div);
  }
}

// ====== SEARCH FILTER ======
searchInput.addEventListener('input', () => {
  if (!currentMood) return;
  if (currentMood === 'favorites') renderFavorites(searchInput.value.trim());
  else renderPlaylist(currentMood, searchInput.value.trim());
});

// ====== EXPORT / SHARE / CLEAR ======
function exportFavoritesCSV() {
  const rows = [["Language", "Title", "Artist"]];
  for (const k of Object.keys(favorites)) {
    const s = favorites[k];
    rows.push([s.lang || '', s.title, s.artist || '']);
  }
  if (rows.length === 1) {
    alert("No favorites to export.");
    return;
  }
  const csv = rows.map(r => r.map(c => `"${(c + '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'moodtunes_favorites.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

exportBtn.addEventListener('click', exportFavoritesCSV);

function buildShareURL() {
  const arr = Object.values(favorites);
  if (arr.length === 0) {
    alert('No favorites to share.');
    return null;
  }
  const payload = { favorites: arr };
  const json = JSON.stringify(payload);
  const b64 = btoa(unescape(encodeURIComponent(json)));
  const u = new URL(window.location.href);
  u.searchParams.set('f', b64);
  return u.toString();
}

shareBtn.addEventListener('click', () => {
  const url = buildShareURL();
  if (!url) return;
  navigator.clipboard?.writeText(url).then(() => alert('Share link copied to clipboard!'), () => prompt('Copy this share link:', url));
});

clearFavsBtn.addEventListener('click', () => {
  if (!confirm('Clear all favorites?')) return;
  favorites = {};
  saveFavorites();
  if (currentMood === 'favorites') renderFavorites(searchInput.value.trim());
  else if (currentMood) renderPlaylist(currentMood, searchInput.value.trim());
});

// Import favorites from URL
(function importFavoritesFromURL() {
  try {
    const params = new URLSearchParams(window.location.search);
    const f = params.get('f');
    if (!f) return;
    const json = decodeURIComponent(escape(atob(f)));
    const payload = JSON.parse(json);
    if (!payload || !Array.isArray(payload.favorites)) return;
    if (confirm(`Import ${payload.favorites.length} favorites from shared link? This will merge with your current favorites.`)) {
      for (const s of payload.favorites) {
        const k = `${s.lang || 'en'}|${s.title} - ${s.artist}`;
        favorites[k] = s;
      }
      saveFavorites();
      if (currentMood) {
        if (currentMood === 'favorites') renderFavorites(searchInput.value.trim());
        else renderPlaylist(currentMood, searchInput.value.trim());
      }
      alert('Favorites imported!');
    }
  } catch (e) {
    console.warn('Failed to import shared favorites', e);
  }
})();

// ====== TEXT MOOD DETECTION ======
const MOOD_KEYWORDS = {
  happy: ['happy', 'joy', 'excited', 'good', 'great', 'fun', 'cheer', 'smile', 'glad', 'khush', 'khushi'],
  romantic: ['love', 'romantic', 'romance', 'heart', 'crush', 'date', 'pyaar', 'mohabbat'],
  chill: ['calm', 'relaxed', 'chill', 'peace', 'mellow', 'laid', 'cozy', 'shaant', 'shant'],
  focus: ['study', 'focus', 'concentrate', 'work', 'productive', 'exam', 'coding', 'read', 'padho'],
  sad: ['sad', 'lonely', 'down', 'tear', 'blue', 'melancholy', 'depressed', 'heartbroken', 'udos'],
  energetic: ['energy', 'energetic', 'pumped', 'hype', 'workout', 'dance', 'hyper', 'amazing', 'josh']
};

function detectMoodFromText(text) {
  const score = {};
  text = (text || '').toLowerCase();
  for (const m of Object.keys(MOOD_KEYWORDS)) score[m] = 0;
  for (const m of Object.keys(MOOD_KEYWORDS)) {
    for (const kw of MOOD_KEYWORDS[m]) {
      if (text.includes(kw)) score[m] += 1;
    }
  }
  let best = null, bestScore = 0;
  for (const m of Object.keys(score)) {
    if (score[m] > bestScore) {
      best = m;
      bestScore = score[m];
    }
  }
  return bestScore > 0 ? best : null;
}

moodTextInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const mood = detectMoodFromText(moodTextInput.value.trim());
    if (!mood) {
      alert('Could not detect mood from text. Try words like "happy", "romantic", "calm", "focus", "sad", or "energetic".');
      return;
    }
    if (!CONTENT[currentLang].moods[mood]) {
      alert('Detected mood not available for selected language.');
      return;
    }
    selectMood(mood);
    const btn = Array.from(moodArea.children).find(b => b.dataset.mood === mood);
    if (btn) btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});

// ====== MODAL CONTROLS ======
closeModal.addEventListener('click', () => {
  songModal.style.display = 'none';
});

songModal.addEventListener('click', (e) => {
  if (e.target === songModal) {
    songModal.style.display = 'none';
  }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && songModal.style.display === 'flex') {
    songModal.style.display = 'none';
  }
});

// ====== SPOTIFY SEARCH API (Simplified) ======
// Note: For production, you'd use Spotify Web API with proper authentication
async function searchSpotifyTracks(query) {
  // Search in existing database first
  const results = [];
  const lowerQuery = query.toLowerCase();
  
  // Search through all languages and moods for matching songs
  for (const langCode in CONTENT) {
    const lang = CONTENT[langCode];
    for (const moodName in lang.moods) {
      const songs = lang.moods[moodName];
      for (const song of songs) {
        const titleMatch = song.title.toLowerCase().includes(lowerQuery);
        const artistMatch = song.artist && song.artist.toLowerCase().includes(lowerQuery);
        
        if (titleMatch || artistMatch) {
          results.push({
            title: song.title,
            artist: song.artist || 'Unknown Artist',
            album: `${lang.label} • ${moodName}`,
            image: `https://via.placeholder.com/60/38bdf8/ffffff?text=${lang.flag}`,
            // Store additional info for potential use
            language: langCode,
            mood: moodName
          });
        }
      }
    }
  }
  
  // If we found results in the database, return them
  if (results.length > 0) {
    // Limit to max 5 results to keep modal manageable
    return results.slice(0, 5);
  }
  
  // If no results found in database, create mock variations
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockResults = [
        {
          title: query,
          artist: "Original Artist",
          album: "Studio Album",
          image: "https://via.placeholder.com/60/38bdf8/ffffff?text=1"
        },
        {
          title: query + " (Acoustic)",
          artist: "Acoustic Version",
          album: "Live Sessions",
          image: "https://via.placeholder.com/60/0ea5e9/ffffff?text=2"
        },
        {
          title: query + " (Remix)",
          artist: "DJ Remix",
          album: "Remix EP",
          image: "https://via.placeholder.com/60/7dd3fc/ffffff?text=3"
        }
      ];
      resolve(mockResults);
    }, 300);
  });
}

function showSongSelectionModal(results, callback) {
  songOptions.innerHTML = '';
  
  if (results.length === 0) {
    songOptions.innerHTML = '<p class="hint">No results found.</p>';
    return;
  }
  
  results.forEach((song, index) => {
    const option = document.createElement('div');
    option.className = 'song-option';
    option.innerHTML = `
      <img src="${song.image}" alt="${song.title}">
      <div class="song-option-info">
        <div class="song-option-title">${song.title}</div>
        <div class="song-option-artist">${song.artist}</div>
        <div class="song-option-album">${song.album}</div>
      </div>
    `;
    option.addEventListener('click', () => {
      callback(song);
      songModal.style.display = 'none';
    });
    songOptions.appendChild(option);
  });
  
  songModal.style.display = 'flex';
}

// ====== ADD CUSTOM SONG HANDLER ======
addSongBtn.addEventListener('click', async () => {
  const title = newTitle.value.trim();
  const artist = newArtist.value.trim() || 'Unknown Artist';
  const mood = currentMood;
  
  if (!title) {
    alert('Please enter a song title.');
    return;
  }
  
  if (!currentLang) {
    alert('Select a language first.');
    return;
  }
  
  if (!currentMood) {
    alert('Select a mood first (not favorites).');
    return;
  }
  
  // Search for the song including artist if provided
  const searchQuery = title + (artist !== 'Unknown Artist' ? ' ' + artist : '');
  const searchResults = await searchSpotifyTracks(searchQuery);
  
  if (searchResults.length >= 2) {
    // Show modal to select which song (2 or more results)
    showSongSelectionModal(searchResults, (selectedSong) => {
      addCustomSongToDatabase({
        title: selectedSong.title,
        artist: selectedSong.artist,
        mood: mood
      });
    });
  } else if (searchResults.length === 1) {
    // Only one result, use it directly
    addCustomSongToDatabase({
      title: searchResults[0].title,
      artist: searchResults[0].artist,
      mood: mood
    });
  } else {
    // No results, add as entered
    addCustomSongToDatabase({
      title: title,
      artist: artist,
      mood: mood
    });
  }
});

function addCustomSongToDatabase(song) {
  // Ensure structure
  if (!customSongs[currentLang]) customSongs[currentLang] = [];
  
  // Check if song already exists
  const exists = customSongs[currentLang].some(s => 
    s.title === song.title && s.artist === song.artist && s.mood === song.mood
  );
  
  if (exists) {
    alert('This song already exists in your custom list.');
    return;
  }
  
  customSongs[currentLang].push(song);
  saveCustomSongs();
  
  // Clear inputs
  newTitle.value = '';
  newArtist.value = '';
  
  // If viewing same mood, re-render
  if (currentMood === song.mood) {
    renderPlaylist(currentMood, searchInput.value.trim());
  }
  
  alert(`Song added to ${CONTENT[currentLang].label} • ${song.mood}`);
}

// ====== INIT ======
function init() {
  console.log('🚀 init() called');
  populateLanguages();

  // Setup language dropdown change listener right away so the UI is usable immediately.
  const languageSelect = document.getElementById('languageSelect');
  console.log('🚀 Setting up change listener on:', languageSelect);
  if (languageSelect) {
    languageSelect.addEventListener('change', (e) => {
      const lang = e.target.value;
      if (lang) {
        selectLanguage(lang);
      }
    });
  }

  loadUserData()
    .then(() => {
      console.log('🚀 loadUserData completed');
    })
    .catch((error) => {
      console.warn('⚠️ Firebase database error (continuing anyway):', error);
    })
    .finally(() => {
      console.log('🚀 Initializing UI...');
      // Load last language or default
      try {
        const lastLang = localStorage.getItem('moodTunesLang') || 'en';
        currentLang = CONTENT[lastLang] ? lastLang : 'en';
      } catch (e) {
        currentLang = 'en';
      }
      
      selectLanguage(currentLang);
      
      // Restore last mood if present and valid
      try {
        const last = JSON.parse(localStorage.getItem('moodTunesLastMood') || 'null');
        if (last && last.lang && last.mood && CONTENT[last.lang] && CONTENT[last.lang].moods[last.mood]) {
          currentLang = last.lang;
          selectLanguage(currentLang);
          selectMood(last.mood);
        }
      } catch (e) { }
      
      updateFavCount();
    });
}

init();
