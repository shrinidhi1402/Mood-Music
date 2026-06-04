const refreshBtn = document.getElementById('refreshBtn');
const databaseName = document.getElementById('databaseName');
const mongoUri = document.getElementById('mongoUri');
const profileCount = document.getElementById('profileCount');
const customCount = document.getElementById('customCount');
const favoritesHidden = document.getElementById('favoritesHidden');
const generatedAt = document.getElementById('generatedAt');
const profilesTable = document.getElementById('profilesTable');
const selectedProfileTitle = document.getElementById('selectedProfileTitle');
const createdAtValue = document.getElementById('createdAtValue');
const updatedAtValue = document.getElementById('updatedAtValue');
const languagesValue = document.getElementById('languagesValue');
const languageBreakdown = document.getElementById('languageBreakdown');
const customSongsTable = document.getElementById('customSongsTable');
const recentActions = document.getElementById('recentActions');
const rawJson = document.getElementById('rawJson');

function formatDate(value) {
  if (!value) {
    return '-';
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '-';
  }

  return date.toLocaleString();
}

function renderEmptyRow(target, colSpan, label) {
  target.innerHTML = `<tr><td colspan="${colSpan}" class="empty-note">${label}</td></tr>`;
}

function renderDebugState(payload) {
  databaseName.textContent = payload.database || 'Unknown';
  mongoUri.textContent = payload.mongoUri || '';
  profileCount.textContent = String(payload.profileCount || 0);
  customCount.textContent = String(payload.totals?.customSongs || 0);
  favoritesHidden.textContent = `${payload.totals?.favorites || 0} / ${payload.totals?.hiddenSongs || 0}`;
  generatedAt.textContent = `Last fetched: ${formatDate(payload.generatedAt)}`;

  if (!Array.isArray(payload.profiles) || payload.profiles.length === 0) {
    renderEmptyRow(profilesTable, 5, 'No Mongo profiles found yet.');
  } else {
    profilesTable.innerHTML = payload.profiles
      .map((profile) => `
        <tr>
          <td>${profile.profileId}</td>
          <td>${profile.counts.favorites}</td>
          <td>${profile.counts.customSongs}</td>
          <td>${profile.counts.hiddenSongs}</td>
          <td>${formatDate(profile.updatedAt)}</td>
        </tr>
      `)
      .join('');
  }

  const profile = payload.selectedProfile;

  if (!profile) {
    selectedProfileTitle.textContent = payload.requestedProfileId || 'No profile selected';
    createdAtValue.textContent = '-';
    updatedAtValue.textContent = '-';
    languagesValue.textContent = '-';
    languageBreakdown.innerHTML = '<span class="empty-note">No data for this profile yet.</span>';
    renderEmptyRow(customSongsTable, 4, 'No custom songs saved.');
    recentActions.innerHTML = '<p class="empty-note">No recent actions yet.</p>';
    rawJson.textContent = '{}';
    return;
  }

  selectedProfileTitle.textContent = profile.profileId;
  createdAtValue.textContent = formatDate(profile.createdAt);
  updatedAtValue.textContent = formatDate(profile.updatedAt);
  languagesValue.textContent = profile.customSongsByLanguage.length
    ? profile.customSongsByLanguage.map((entry) => entry.lang.toUpperCase()).join(', ')
    : '-';

  languageBreakdown.innerHTML = profile.customSongsByLanguage.length
    ? profile.customSongsByLanguage
        .map((entry) => `<span class="pill">${entry.lang.toUpperCase()} • ${entry.count} songs</span>`)
        .join('')
    : '<span class="empty-note">No language buckets yet.</span>';

  if (!profile.customSongsList.length) {
    renderEmptyRow(customSongsTable, 4, 'No custom songs saved.');
  } else {
    customSongsTable.innerHTML = profile.customSongsList
      .map((song) => `
        <tr>
          <td>${song.title}</td>
          <td>${song.artist || 'Unknown Artist'}</td>
          <td>${(song.lang || '').toUpperCase()}</td>
          <td>${song.mood || '-'}</td>
        </tr>
      `)
      .join('');
  }

  recentActions.innerHTML = profile.recentActions.length
    ? profile.recentActions
        .map((action) => `
          <article class="action-item">
            <strong>${action.message || action.type || 'Update'}</strong>
            <div class="action-meta">
              ${action.type || 'unknown'} • ${action.lang || '-'} • ${action.mood || '-'} • ${formatDate(action.createdAt)}
            </div>
          </article>
        `)
        .join('')
    : '<p class="empty-note">No recent actions yet.</p>';

  rawJson.textContent = JSON.stringify(profile, null, 2);
}

async function loadDebugState() {
  const response = await fetch('/api/debug/state?profileId=default-profile');
  if (!response.ok) {
    throw new Error(`Debug state request failed with status ${response.status}`);
  }

  const payload = await response.json();
  renderDebugState(payload);
}

refreshBtn.addEventListener('click', () => {
  loadDebugState().catch((error) => {
    console.error(error);
  });
});

loadDebugState().catch((error) => {
  console.error(error);
});
