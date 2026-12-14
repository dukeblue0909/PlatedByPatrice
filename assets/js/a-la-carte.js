// Separately priced December containers never count toward a four-entree bundle.
(async () => {
  await window.PatriceAvailability.ready;
  const menu = window.PATRICE_A_LA_CARTE;
  const form = document.getElementById('aLaCarteForm');
  if (!menu || !form) return;
  const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
  const items = document.getElementById('aLaCarteItems');
  const quantities = new Map();
  let fingerprint = '', requestId = '', submitting = false;
  for (const item of menu.items) {
    const wrapper = document.createElement('div'); wrapper.className = 'request-field';
    const label = document.createElement('label'); label.htmlFor = `ala-${item.id}`;
    label.textContent = `${item.label} · ${item.size} · ${money(item.priceCents)} each`;
    const control = document.createElement('select'); control.id = label.htmlFor;
    for (let n = 0; n <= 10; n++) control.add(new Option(String(n), String(n)));
    quantities.set(item.id, control); wrapper.append(label, control); items.append(wrapper);
  }
  const read = () => menu.items.map(item => ({ ...item, quantity: Number(quantities.get(item.id).value) })).filter(item => item.quantity > 0);
  function estimate() { document.getElementById('aLaCarteEstimate').textContent = `Separate request estimate: ${money(read().reduce((total, item) => total + item.quantity * item.priceCents, 0))}`; }
  form.addEventListener('change', estimate); estimate();
  form.addEventListener('submit', async event => {
    event.preventDefault(); if (submitting || !form.reportValidity()) return;
    const selected = read(); const status = document.getElementById('aLaCarteStatus');
    const customer = document.getElementById('alaName').value.trim();
    const contact = document.getElementById('alaContact').value.trim();
    const digits = contact.replace(/\D/g, '');
    if (!customer) { status.textContent = 'Enter your name.'; return; }
    if (!/^\+?[\d\s().-]+$/.test(contact) || digits.length < 7 || digits.length > 15) { status.textContent = 'Enter a valid reply phone number.'; return; }
    if (!selected.length) { status.textContent = 'Choose at least one soup or chili container.'; return; }
    const pickup = document.getElementById('alaPickup').value.trim();
    const payload = { customer, contact, type: 'Bundle', menuWeeks: [menu.week], quantity: selected.reduce((n, item) => n + item.quantity, 0), guests: 0,
      total: selected.reduce((n, item) => n + item.quantity * item.priceCents, 0),
      details: ['A LA CARTE ONLY — no four-entree meal bundle', menu.label, ...selected.map(item => `${item.quantity} × ${item.label} (${item.size}), ${money(item.priceCents)} each`), `Pickup preference: ${pickup || 'Please confirm with Patrice'}`].join('\n'),
      notes: ['Separate a la carte request. Confirm availability, final total and pickup before payment.', document.getElementById('alaNotes').value.trim()].filter(Boolean).join('\n'), website: document.getElementById('alaWebsite').value };
    const next = JSON.stringify(payload); if (next !== fingerprint) { requestId = crypto.randomUUID(); fingerprint = next; }
    const button = form.querySelector('button[type="submit"]');
    submitting = true;
    try {
      const accepted = await submitWebsiteRequest({ ...payload, id: requestId }, button, status);
      if (accepted) { for (const control of form.querySelectorAll('input, textarea, select')) control.disabled = true; button.disabled = true; }
    } finally { submitting = false; }
  });
})();
