// =============================================
//  ClipBoard — script.js
//  Handles: render, search, filter, play, download
// =============================================

const grid        = document.getElementById('sound-grid');
const searchInput = document.getElementById('search-input');
const clearBtn    = document.getElementById('clear-btn');
const pills       = document.querySelectorAll('.pill');
const emptyState  = document.getElementById('empty-state');
const soundCount  = document.getElementById('sound-count');
const npBar       = document.getElementById('now-playing-bar');
const npLabel     = document.getElementById('np-label');
const npStop      = document.getElementById('np-stop');

let currentAudio  = null;
let currentCard   = null;
let activeFilter  = 'all';

// ── Render ────────────────────────────────────
function renderSounds(list) {
  grid.innerHTML = '';

  soundCount.textContent = list.length;

  if (list.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  list.forEach((sound, i) => {
    const card = document.createElement('div');
    card.className = 'sound-card';
    card.style.animationDelay = `${i * 0.04}s`;
    card.dataset.id = sound.id;

    const tagsHTML = (sound.tags || [])
      .map(t => `<span class="card-tag">${t}</span>`)
      .join('');

    card.innerHTML = `
      <div class="playing-indicator">
        <span></span><span></span><span></span><span></span>
      </div>
      <div class="card-cat-tag">${sound.cat}</div>
      <div class="card-name">${sound.name}</div>
      <div class="card-tags">${tagsHTML}</div>
      <div class="card-actions">
        <button class="btn-play" data-file="${sound.file}" data-name="${sound.name}">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
          Play
        </button>
        <a class="btn-download" href="${sound.file}" download title="Download ${sound.name}" aria-label="Download ${sound.name}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        </a>
      </div>
    `;

    grid.appendChild(card);
  });

  // Attach play listeners
  grid.querySelectorAll('.btn-play').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      playSound(btn.dataset.file, btn.dataset.name, btn.closest('.sound-card'));
    });
  });

  // Card click also plays
  grid.querySelectorAll('.sound-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.btn-download')) return; // let download link work
      const btn = card.querySelector('.btn-play');
      playSound(btn.dataset.file, btn.dataset.name, card);
    });
  });
}

// ── Play ──────────────────────────────────────
function playSound(file, name, card) {
  // Stop current
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
    if (currentCard) currentCard.classList.remove('playing');
    currentCard = null;
  }

  const audio = new Audio(file);
  currentAudio = audio;
  currentCard  = card;
  card.classList.add('playing');

  // Update now playing bar
  npLabel.textContent = name;
  npBar.classList.remove('hidden');

  audio.play().catch(err => {
    console.warn('Playback failed:', err);
    stopPlayback();
  });

  audio.addEventListener('ended', stopPlayback);
}

function stopPlayback() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (currentCard) {
    currentCard.classList.remove('playing');
    currentCard = null;
  }
  npBar.classList.add('hidden');
}

npStop.addEventListener('click', stopPlayback);

// ── Filter & Search ───────────────────────────
function getFiltered() {
  const query = searchInput.value.trim().toLowerCase();
  return SOUNDS.filter(s => {
    const matchesCat  = activeFilter === 'all' || s.cat === activeFilter;
    const matchesText = !query ||
      s.name.toLowerCase().includes(query) ||
      (s.tags || []).some(t => t.toLowerCase().includes(query)) ||
      s.cat.toLowerCase().includes(query);
    return matchesCat && matchesText;
  });
}

pills.forEach(pill => {
  pill.addEventListener('click', () => {
    pills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeFilter = pill.dataset.cat;
    renderSounds(getFiltered());
  });
});

searchInput.addEventListener('input', () => {
  clearBtn.classList.toggle('visible', searchInput.value.length > 0);
  renderSounds(getFiltered());
});

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  clearBtn.classList.remove('visible');
  renderSounds(getFiltered());
  searchInput.focus();
});

// ── Init ──────────────────────────────────────
renderSounds(SOUNDS);
