const ONBOARDING_URL = 'onboarding.html';
const SETTINGS_URL = 'offboarding.html';
const DEMO_URL = 'demo/index.html';

const startOnboardingBtn = () => document.getElementById('startOnboardingBtn');
const skipOnboardingBtn = () => document.getElementById('skipOnboardingBtn');
const enterDemoBtn = () => document.getElementById('enterDemoBtn');
const skipPopup = () => document.getElementById('skipPopup');
const skipPopupDemoBtn = () => document.getElementById('skipPopupDemoBtn');
const skipPopupCloseBtn = () => document.getElementById('skipPopupCloseBtn');
const skipPopupXBtn = () => document.getElementById('skipPopupXBtn');

const startOnboardingHtml = '<span class="material-symbols-outlined text-lg">rocket_launch</span> Start Onboarding';
const enterDemoHtml = '<span class="material-symbols-outlined text-lg">open_in_new</span> Explore Demo Pulse Now';
const skipPopupDemoHtml = '<span class="material-symbols-outlined text-lg">open_in_new</span> Explore Demo Pulse Now';

function runLoadingAnimation(btn, loadingText, originalHtml, callback) {
  btn.disabled = true;
  btn.innerHTML = `<span class="flex items-center justify-center gap-2">${loadingText} <span class="material-symbols-outlined animate-spin text-lg">progress_activity</span></span>`;
  setTimeout(() => {
    btn.innerHTML = originalHtml;
    btn.disabled = false;
    callback();
  }, 700);
}

function openDemo() {
  window.open(DEMO_URL, '_blank', 'noopener,noreferrer');
}

function showSkipPopup() {
  skipPopup()?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function hideSkipPopup() {
  skipPopup()?.classList.add('hidden');
  document.body.style.overflow = '';
}

startOnboardingBtn()?.addEventListener('click', function () {
  sessionStorage.removeItem('pulseInventoryOnboardingComplete');
  runLoadingAnimation(this, 'Starting setup', startOnboardingHtml, () => {
    window.location.href = ONBOARDING_URL;
  });
});

enterDemoBtn()?.addEventListener('click', function () {
  runLoadingAnimation(this, 'Opening demo', enterDemoHtml, () => {
    openDemo();
  });
});

skipOnboardingBtn()?.addEventListener('click', showSkipPopup);

skipPopupDemoBtn()?.addEventListener('click', function () {
  hideSkipPopup();
  runLoadingAnimation(this, 'Opening demo', skipPopupDemoHtml, openDemo);
});

skipPopupCloseBtn()?.addEventListener('click', () => {
  hideSkipPopup();
  window.location.href = SETTINGS_URL;
});
skipPopupXBtn()?.addEventListener('click', hideSkipPopup);

document.querySelectorAll('[data-close-skip]').forEach(el => {
  el.addEventListener('click', e => {
    if (e.target === el) hideSkipPopup();
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !skipPopup()?.classList.contains('hidden')) {
    hideSkipPopup();
  }
});
