const STORAGE_KEY = 'pulseInventoryOnboardingComplete';
const PENDING_URL = 'onboarding.html';
const DASHBOARD_URL = 'app.html?panel=dashboard&from=onboarding';
const POS_URL = 'app.html?panel=pos&from=onboarding';

function $(sel) { return document.querySelector(sel); }

function showToast(message) {
  const el = $('#onboardingToast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 4500);
}

if (sessionStorage.getItem(STORAGE_KEY) !== 'true') {
  window.location.replace(PENDING_URL);
}

if (new URLSearchParams(location.search).get('uploaded') === '1') {
  showToast("You're live! 100 SAR reward added to your wallet.");
}

document.addEventListener('click', e => {
  const action = e.target.closest('[data-action]');
  if (!action) return;

  if (action.dataset.action === 'go-dashboard') {
    window.location.href = DASHBOARD_URL;
  }

  if (action.dataset.action === 'go-pos') {
    window.location.href = POS_URL;
  }

  if (action.dataset.action === 'reset-demo') {
    sessionStorage.removeItem(STORAGE_KEY);
  }
});

document.querySelectorAll('[data-optional]').forEach(btn => {
  btn.addEventListener('click', () => {
    window.location.href = `optional-setup.html?tab=${btn.dataset.optional}`;
  });
});
