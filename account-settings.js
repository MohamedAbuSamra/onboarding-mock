const CANCEL_KEY = 'pulseSubscriptionCanceled';
const DELETE_KEY = 'pulseAccountDeleted';

function $(sel) { return document.querySelector(sel); }
function $all(sel) { return document.querySelectorAll(sel); }

function showToast(message) {
  const el = $('#settingsToast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 3500);
}

/* ── Tab switching (single page — fixes CSS on tab change) ── */
function switchTab(tabId) {
  const isDelete = tabId === 'delete';

  document.body.dataset.activeTab = tabId;
  document.documentElement.dataset.activeTab = tabId;

  $all('[data-account-tab]').forEach(btn => {
    const match = btn.dataset.accountTab === tabId;
    btn.classList.toggle('active', match);
    btn.setAttribute('aria-current', match ? 'page' : 'false');
  });

  $all('.account-tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.dataset.panel === tabId);
  });

  const barLabel = $('#appBarLabel');
  if (barLabel) {
    barLabel.innerHTML = isDelete
      ? '<span class="material-symbols-outlined text-base">delete_forever</span> Permanent deletion'
      : '<span class="material-symbols-outlined text-base">warning</span> Account closure';
  }

  const url = new URL(location.href);
  url.searchParams.set('tab', tabId);
  history.replaceState(null, '', url);
}

$all('[data-account-tab]').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    switchTab(btn.dataset.accountTab);
  });
});

/* ── Cancel subscription ── */
function openCancelDialog() {
  $('#cancelDialog')?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCancelDialog() {
  $('#cancelDialog')?.classList.add('hidden');
  document.body.style.overflow = '';
}

function applyCanceledState() {
  const badge = $('#planBadge');
  if (badge) {
    badge.textContent = 'Canceling';
    badge.className = 'sub-badge';
    badge.style.background = '#dc2626';
    badge.style.color = '#fff';
  }
  $('#cancelRenewalWrap')?.classList.add('hidden');
  $('#canceledNote')?.classList.remove('hidden');
  sessionStorage.setItem(CANCEL_KEY, 'true');
  showToast('Subscription renewal canceled — access continues until next billing date.');
}

/* ── Delete account ── */
function canDelete() {
  return (
    $('#checkExport')?.checked &&
    $('#checkSubscription')?.checked &&
    $('#checkUnderstand')?.checked
  );
}

function updateDeleteButton() {
  const btn = $('#deleteAccountBtn');
  if (!btn) return;
  btn.disabled = !canDelete();
}

function openDeleteDialog() {
  if (!canDelete()) return;
  $('#deleteDialog')?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeDeleteDialog() {
  $('#deleteDialog')?.classList.add('hidden');
  document.body.style.overflow = '';
}

function applyDeletedState() {
  $('#deleteChecklist')?.classList.add('hidden');
  $('#deleteActions')?.classList.add('hidden');
  document.querySelector('.delete-impact-list')?.classList.add('hidden');
  $('#deleteSuccess')?.classList.remove('hidden');
  sessionStorage.setItem(DELETE_KEY, 'true');
  showToast('Account deletion scheduled (demo).');
}

function init() {
  if (sessionStorage.getItem(CANCEL_KEY) === 'true') applyCanceledState();
  if (sessionStorage.getItem(DELETE_KEY) === 'true') applyDeletedState();

  const tab = new URLSearchParams(location.search).get('tab');
  switchTab(tab === 'delete' ? 'delete' : 'cancel');
}

$('#cancelRenewalBtn')?.addEventListener('click', openCancelDialog);
$('#confirmCancelBtn')?.addEventListener('click', () => {
  closeCancelDialog();
  applyCanceledState();
});

$('#deleteAccountBtn')?.addEventListener('click', openDeleteDialog);
$('#confirmDeleteBtn')?.addEventListener('click', () => {
  closeDeleteDialog();
  applyDeletedState();
});

document.querySelectorAll('[data-close-dialog]').forEach(el => {
  el.addEventListener('click', e => { if (e.target === el) closeCancelDialog(); });
});

document.querySelectorAll('[data-close-delete]').forEach(el => {
  el.addEventListener('click', e => { if (e.target === el) closeDeleteDialog(); });
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!$('#cancelDialog')?.classList.contains('hidden')) closeCancelDialog();
  if (!$('#deleteDialog')?.classList.contains('hidden')) closeDeleteDialog();
});

['checkExport', 'checkSubscription', 'checkUnderstand'].forEach(id => {
  document.getElementById(id)?.addEventListener('change', updateDeleteButton);
});

init();
updateDeleteButton();
