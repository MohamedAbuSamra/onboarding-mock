const STORAGE_KEY = 'pulseAccountDeleted';

function $(sel) { return document.querySelector(sel); }

function showToast(message) {
  const el = $('#settingsToast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 3500);
}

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
  btn.classList.toggle('opacity-50', btn.disabled);
  btn.classList.toggle('cursor-not-allowed', btn.disabled);
}

function openDialog() {
  if (!canDelete()) return;
  $('#deleteDialog')?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeDialog() {
  $('#deleteDialog')?.classList.add('hidden');
  document.body.style.overflow = '';
}

function applyDeletedState() {
  $('#deleteChecklist')?.classList.add('hidden');
  $('#deleteActions')?.classList.add('hidden');
  document.querySelector('.delete-impact-list')?.classList.add('hidden');
  $('#deleteSuccess')?.classList.remove('hidden');

  sessionStorage.setItem(STORAGE_KEY, 'true');
  showToast('Account deletion scheduled (demo).');
}

function init() {
  if (sessionStorage.getItem(STORAGE_KEY) === 'true') {
    applyDeletedState();
  }
}

['checkExport', 'checkSubscription', 'checkUnderstand'].forEach(id => {
  document.getElementById(id)?.addEventListener('change', updateDeleteButton);
});

$('#deleteAccountBtn')?.addEventListener('click', openDialog);

$('#confirmDeleteBtn')?.addEventListener('click', () => {
  closeDialog();
  applyDeletedState();
});

document.querySelectorAll('[data-close-delete]').forEach(el => {
  el.addEventListener('click', e => {
    if (e.target === el) closeDialog();
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#deleteDialog')?.classList.contains('hidden')) {
    closeDialog();
  }
});

updateDeleteButton();
init();
