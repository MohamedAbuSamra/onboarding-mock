const MOCK = {
  inventory: [
    { drug: 'Amoxicillin 500mg', sku: 'DEMO-AMX-500', qty: 1240, status: 'In Stock' },
    { drug: 'Lisinopril 10mg', sku: 'DEMO-LST-010', qty: 842, status: 'In Stock' },
    { drug: 'Metformin 850mg', sku: 'DEMO-MTF-850', qty: 2105, status: 'In Stock' },
    { drug: 'Atorvastatin 20mg', sku: 'DEMO-ATV-020', qty: 48, status: 'Low Stock' },
    { drug: 'Omeprazole 20mg', sku: 'DEMO-OMP-020', qty: 620, status: 'In Stock' }
  ],
  patients: [
    { id: 'MOCK-0042', name: 'Jane Doe' },
    { id: 'MOCK-0118', name: 'John Smith' },
    { id: 'MOCK-0203', name: 'Maria Garcia' }
  ],
  transactions: [
    { patient: 'Jane Doe', rx: 'Lisinopril 10mg', copay: '$4.00', id: 'MOCK-RX-8841' },
    { patient: 'John Smith', rx: 'Amoxicillin 500mg', copay: '$8.50', id: 'MOCK-RX-8839' },
    { patient: 'Maria Garcia', rx: 'Metformin 850mg', copay: '$2.00', id: 'MOCK-RX-8835' }
  ],
  marketplace: [
    { pharmacy: 'Northside Demo Rx', item: 'Atorvastatin 40mg', qty: 200, price: '$12/unit' },
    { pharmacy: 'East Valley Demo', item: 'Insulin Glargine', qty: 15, price: '$89/unit' },
    { pharmacy: 'Harbor Demo Pharmacy', item: 'Albuterol Inhaler', qty: 40, price: '$22/unit' },
    { pharmacy: 'Summit Demo Health', item: 'Gabapentin 300mg', qty: 500, price: '$6/unit' }
  ]
};

const NAV = [
  { id: 'onboarding', icon: 'rocket_launch', label: 'Setup Guide' },
  { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
  { id: 'inventory', icon: 'inventory_2', label: 'Inventory' },
  { id: 'pos', icon: 'point_of_sale', label: 'POS' },
  { id: 'marketplace', icon: 'hub', label: 'Marketplace' }
];

const OB_STEPS = ['Inventory', 'POS', 'Marketplace', 'Complete'];
let activeModule = 'onboarding';
let obIndex = 0;
let onboardingDone = false;

function $(id) { return document.getElementById(id); }

function showToast(msg) {
  const t = $('demoToast');
  t.textContent = msg;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 3000);
}

function renderNav() {
  $('demoNav').innerHTML = NAV.map(n => {
    const active = n.id === activeModule;
    const cls = active
      ? 'flex items-center gap-3 px-4 py-3 rounded-lg bg-pulse-gradient text-white font-bold cursor-pointer'
      : 'flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:bg-layout cursor-pointer';
    const fill = active ? "style=\"font-variation-settings:'FILL' 1\"" : '';
    return `<div class="${cls}" data-nav="${n.id}"><span class="material-symbols-outlined" ${fill}>${n.icon}</span><span>${n.label}</span></div>`;
  }).join('');
}

function showModule(id) {
  activeModule = id;
  document.querySelectorAll('.module-panel').forEach(p => {
    p.classList.toggle('active', p.dataset.module === id);
  });
  renderNav();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderInventory() {
  const list = $('demoInventoryList');
  const table = $('inventoryTable');
  if (list) {
    list.innerHTML = MOCK.inventory.slice(0, 3).map(i =>
      `<div class="flex justify-between p-2 bg-surface-container-low rounded"><span>${i.drug}</span><span class="text-primary font-bold">${i.qty}</span></div>`
    ).join('');
  }
  if (table) {
    table.innerHTML = MOCK.inventory.map(i =>
      `<tr class="border-t border-outline-variant/30"><td class="p-4">${i.drug}</td><td class="p-4 text-on-surface-variant">${i.sku}</td><td class="p-4 font-bold">${i.qty}</td><td class="p-4"><span class="text-xs px-2 py-1 rounded ${i.status === 'Low Stock' ? 'bg-error/10 text-error' : 'bg-primary/10 text-primary'}">${i.status}</span></td></tr>`
    ).join('');
  }
}

function renderPOS() {
  const sel = $('demoPatient');
  if (sel) {
    sel.innerHTML = MOCK.patients.map(p => `<option value="${p.id}">${p.name} (${p.id})</option>`).join('');
  }
  const tx = $('posTransactions');
  if (tx) {
    tx.innerHTML = MOCK.transactions.map(t =>
      `<div class="p-3 bg-white rounded-lg border border-outline-variant/20"><p class="font-bold">${t.patient}</p><p class="text-on-surface-variant">${t.rx} — ${t.copay}</p><p class="text-xs text-primary mt-1">${t.id}</p></div>`
    ).join('');
  }
}

function renderMarketplace(targetId) {
  const el = $(targetId);
  if (!el) return;
  el.innerHTML = MOCK.marketplace.map(m =>
    `<div class="bg-white p-5 rounded-xl border border-outline-variant/30"><p class="text-xs text-primary font-bold mb-1">${m.pharmacy}</p><p class="font-bold">${m.item}</p><p class="text-sm text-on-surface-variant mt-1">${m.qty} units · ${m.price}</p><button class="mt-3 text-sm text-primary font-semibold demo-action" data-toast="Demo request sent to ${m.pharmacy}">Request (Demo)</button></div>`
  ).join('');
}

function updateOnboardingUI() {
  document.querySelectorAll('.ob-step').forEach((s, i) => {
    s.classList.toggle('hidden', i !== obIndex);
  });
  const pct = [25, 50, 75, 100][obIndex];
  $('obBar').style.width = pct + '%';
  $('obPercent').textContent = pct + '%';
  $('obStepLabel').textContent = `Step ${obIndex + 1} of 4 — ${OB_STEPS[obIndex]}`;
  $('obNav').classList.toggle('hidden', obIndex === 3);
}

function finishOnboarding() {
  onboardingDone = true;
  showModule('dashboard');
}

document.addEventListener('click', e => {
  const nav = e.target.closest('[data-nav]');
  if (nav) { showModule(nav.dataset.nav); return; }

  const goto = e.target.closest('[data-goto]');
  if (goto) { showModule(goto.dataset.goto); return; }

  const action = e.target.closest('[data-action]');
  if (action) {
    if (action.dataset.action === 'ob-next') {
      if (obIndex < 3) { obIndex++; updateOnboardingUI(); }
    }
    if (action.dataset.action === 'ob-back') {
      if (obIndex > 0) { obIndex--; updateOnboardingUI(); }
    }
    if (action.dataset.action === 'finish-onboarding') finishOnboarding();
    return;
  }

  const demo = e.target.closest('.demo-action');
  if (demo?.dataset.toast) showToast(demo.dataset.toast);
});

renderNav();
renderInventory();
renderPOS();
renderMarketplace('demoMarketplaceList');
renderMarketplace('marketplaceGrid');
updateOnboardingUI();

// Start at onboarding unless URL says otherwise
const params = new URLSearchParams(location.search);
if (params.get('view') === 'dashboard') {
  obIndex = 3;
  onboardingDone = true;
  showModule('dashboard');
}
