const STORAGE_KEY = 'pulseInventoryOnboardingComplete';
const COMPLETE_URL = 'onboarding-complete.html';
const SETTINGS_URL = 'offboarding.html';

function runUploadTransition(btn) {
  const originalHtml = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML =
    '<span class="flex items-center justify-center gap-2">Going live <span class="material-symbols-outlined animate-spin text-lg">progress_activity</span></span>';

  document.querySelectorAll('[data-action="upload-inventory"]').forEach(other => {
    if (other !== btn) other.disabled = true;
  });

  setTimeout(() => {
    sessionStorage.setItem(STORAGE_KEY, 'true');
    window.location.href = `${COMPLETE_URL}?uploaded=1`;
  }, 900);
}

document.addEventListener('click', e => {
  const action = e.target.closest('[data-action]');
  if (!action) return;

  if (action.dataset.action === 'upload-inventory') {
    runUploadTransition(action);
  }

  if (action.dataset.action === 'skip') {
    window.location.href = SETTINGS_URL;
  }
});
