const STORAGE_KEY = 'pulseSubscriptionCanceled';

function $(sel) { return document.querySelector(sel); }

function showToast(message) {
  const el = $('#settingsToast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 3500);
}

function openDialog() {
  $('#cancelDialog')?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeDialog() {
  $('#cancelDialog')?.classList.add('hidden');
  document.body.style.overflow = '';
}

function applyCanceledState() {
  const badge = $('#planBadge');
  const wrap = $('#cancelRenewalWrap');
  const note = $('#canceledNote');
  const changeBtn = $('#changePlanBtn');

  if (badge) {
    badge.textContent = 'Canceling';
    badge.className = 'sub-badge';
    badge.style.background = '#dc2626';
    badge.style.color = '#fff';
  }
  wrap?.classList.add('hidden');
  note?.classList.remove('hidden');
  changeBtn?.setAttribute('disabled', 'disabled');
  changeBtn?.classList.add('opacity-50', 'cursor-not-allowed');

  sessionStorage.setItem(STORAGE_KEY, 'true');
  showToast('Subscription renewal canceled — access continues until next billing date.');
}

function init() {
  if (sessionStorage.getItem(STORAGE_KEY) === 'true') {
    applyCanceledState();
  }
}

$('#cancelRenewalBtn')?.addEventListener('click', openDialog);

$('#confirmCancelBtn')?.addEventListener('click', () => {
  closeDialog();
  applyCanceledState();
});

document.querySelectorAll('[data-close-dialog]').forEach(el => {
  el.addEventListener('click', e => {
    if (e.target === el) closeDialog();
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#cancelDialog')?.classList.contains('hidden')) {
    closeDialog();
  }
});

$('#changePlanBtn')?.addEventListener('click', () => {
  showToast('Demo: would open Change Plan dialog (live: ChangePlanDialog).');
});

init();
