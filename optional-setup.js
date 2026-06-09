function $(sel) { return document.querySelector(sel); }
function $all(sel) { return document.querySelectorAll(sel); }

function showToast(message) {
  const el = $('#setupToast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 4000);
}

function switchTab(tabId) {
  document.body.dataset.activeTab = tabId;
  document.documentElement.dataset.activeTab = tabId;

  $all('[data-setup-tab]').forEach(btn => {
    const match = btn.dataset.setupTab === tabId;
    btn.classList.toggle('active', match);
    btn.setAttribute('aria-current', match ? 'page' : 'false');
  });

  $all('.setup-tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.dataset.panel === tabId);
  });

  const url = new URL(location.href);
  url.searchParams.set('tab', tabId);
  history.replaceState(null, '', url);
}

$all('[data-setup-tab]').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    switchTab(btn.dataset.setupTab);
  });
});

document.addEventListener('click', e => {
  const action = e.target.closest('[data-action]');
  if (!action) return;
  const type = action.dataset.action;
  if (type === 'save-profile') showToast('Pharmacy profile saved (demo).');
  if (type === 'save-pos') showToast('POS settings saved (demo).');
  if (type === 'open-pos') showToast('Demo: would open /pos with open shift dialog.');
});

document.querySelectorAll('.pos-segment-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.parentElement?.querySelectorAll('.pos-segment-btn').forEach(b => b.classList.remove('pos-segment-btn--active'));
    btn.classList.add('pos-segment-btn--active');
  });
});

const tab = new URLSearchParams(location.search).get('tab');
switchTab(tab === 'pos' ? 'pos' : 'profile');
