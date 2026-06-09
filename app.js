const STORAGE_KEY = 'pulseSetupState';

const DEFAULT_STATE = {
  skippedOnboarding: true,
  inventory: false,
  profile: false,
  pos: false,
  posTransactions: 0
};

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'inventory', label: 'Inventory', icon: 'inventory_2' },
  { id: 'profile', label: 'Profile', icon: 'local_pharmacy' },
  { id: 'pos', label: 'Point of Sale', icon: 'point_of_sale' },
  { id: 'settings', label: 'Settings', icon: 'settings' }
];

function loadState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState(state) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

function $(sel) { return document.querySelector(sel); }
function $all(sel) { return document.querySelectorAll(sel); }

function showToast(message) {
  const el = $('#appToast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 3200);
}

function completedCount() {
  let n = 0;
  if (state.inventory) n++;
  if (state.profile) n++;
  if (state.pos) n++;
  return n;
}

function renderNav() {
  const nav = $('#appNav');
  if (!nav) return;
  const active = document.querySelector('.app-panel.active')?.dataset.panel || 'dashboard';
  nav.innerHTML = NAV_ITEMS.map(item => {
    const needsSetup =
      (item.id === 'inventory' && !state.inventory) ||
      (item.id === 'profile' && !state.profile) ||
      (item.id === 'pos' && state.inventory && !state.pos);
    const badge = needsSetup ? '<span class="app-nav-badge">!</span>' : '';
    return `<button type="button" class="app-nav-item${active === item.id ? ' active' : ''}" data-nav="${item.id}">
      <span class="material-symbols-outlined text-lg">${item.icon}</span>
      <span>${item.label}</span>${badge}
    </button>`;
  }).join('');
  nav.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => goToPanel(btn.dataset.nav));
  });
}

function goToPanel(id) {
  $all('.app-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === id));
  renderNav();
  renderPanels();
}

function renderProgress() {
  const count = completedCount();
  const pct = Math.round((count / 3) * 100);
  const label = $('#setupProgressLabel');
  const bar = $('#setupProgressBar');
  if (label) label.textContent = `${count} / 3`;
  if (bar) bar.style.width = `${pct}%`;

  const inv = $('#dashInventoryStatus');
  const prof = $('#dashProfileStatus');
  const pos = $('#dashPosStatus');
  if (inv) inv.textContent = state.inventory ? 'Configured' : 'Not configured — tap to start';
  if (prof) prof.textContent = state.profile ? 'Complete' : 'Incomplete — required for P2P';
  if (pos) {
    if (!state.inventory) pos.textContent = 'Waiting on inventory';
    else if (!state.pos) pos.textContent = 'Ready to configure';
    else pos.textContent = 'Active';
  }
}

function renderPanels() {
  const invTrigger = $('#inventoryTrigger');
  const invReady = $('#inventoryReady');
  if (invTrigger && invReady) {
    invTrigger.classList.toggle('hidden', state.inventory);
    invReady.classList.toggle('hidden', !state.inventory);
  }

  const profTrigger = $('#profileTrigger');
  const profReady = $('#profileReady');
  if (profTrigger && profReady) {
    profTrigger.classList.toggle('hidden', state.profile);
    profReady.classList.toggle('hidden', !state.profile);
  }

  const posBlocked = $('#posBlocked');
  const posTrigger = $('#posTrigger');
  const posReady = $('#posReady');
  if (posBlocked) posBlocked.classList.toggle('hidden', state.inventory);
  if (posTrigger) posTrigger.classList.toggle('hidden', !state.inventory || state.pos);
  if (posReady) posReady.classList.toggle('hidden', !state.pos);

  const posLabel = $('#appPosProgress');
  const posBar = $('#appPosBar');
  const tx = state.posTransactions;
  if (posLabel) posLabel.textContent = `${tx} / 5 transactions`;
  if (posBar) posBar.style.width = `${Math.min(100, (tx / 5) * 100)}%`;

  renderProgress();
}

function markComplete(key, toast) {
  state[key] = true;
  saveState(state);
  renderNav();
  renderPanels();
  if (toast) showToast(toast);
}

$all('[data-goto]').forEach(el => {
  el.addEventListener('click', () => goToPanel(el.dataset.goto));
});

document.querySelector('[data-action="complete-inventory"]')?.addEventListener('click', () => {
  markComplete('inventory', 'Inventory setup marked complete — P2P & POS unlocked in this demo.');
});

document.querySelector('[data-action="complete-profile"]')?.addEventListener('click', () => {
  markComplete('profile', 'Pharmacy profile complete — marketplace listings enabled.');
});

document.querySelector('[data-action="complete-pos"]')?.addEventListener('click', () => {
  state.pos = true;
  state.posTransactions = 5;
  saveState(state);
  renderNav();
  renderPanels();
  showToast('POS activated — 5/5 transactions reward unlocked (demo).');
});

const urlParams = new URLSearchParams(location.search);

if (sessionStorage.getItem('pulseInventoryOnboardingComplete') === 'true') {
  state.inventory = true;
  state.skippedOnboarding = false;
  saveState(state);
}

if (urlParams.get('from') === 'skip') {
  showToast('Setup deferred — contextual onboarding will appear per module.');
}

if (urlParams.get('from') === 'onboarding') {
  showToast('Inventory is live — welcome to your Pulse workspace.');
}

const conceptBanner = document.querySelector('.concept-banner--deferred');
if (conceptBanner && (urlParams.get('from') === 'onboarding' || sessionStorage.getItem('pulseInventoryOnboardingComplete') === 'true')) {
  conceptBanner.classList.add('hidden');
}

const panel = urlParams.get('panel');
if (panel && NAV_ITEMS.some(item => item.id === panel)) {
  goToPanel(panel);
} else {
  renderNav();
  renderPanels();
}
