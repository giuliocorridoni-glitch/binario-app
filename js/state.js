/* BINARIO – app state, persistence and business rules */
const STORE_KEY = 'binario-demo-v1';
const CARD_THRESHOLD = 500;
const LOUNGE_MIN = 14;

function seedState() {
  const day = 86400000, now = Date.now();
  return {
    lang: 'it', onboarded: false,
    user: { name: 'Elena', surname: 'Rossi' },
    points: 320, spend: 342.5, cardUnlocked: false, cardCelebrated: false, loungeFreeUsed: 0,
    cart: [], favs: ['m08', 'm04'], vouchers: [], myAllergens: [],
    orders: [
      { id: 'BN-2193', type: 'locker', createdAt: now - 3 * day, pickupAt: now - 3 * day + 40 * 60000, collected: true,
        items: [{ uid: 'a', pid: 'm08', qty: 1, extras: {}, removed: [], swap: 'orig' }, { uid: 'b', pid: 'w1', qty: 1, extras: {}, removed: [], swap: 'orig' }],
        total: 16.9, surcharge: 0, lockers: [{ code: 'B07', temp: 'hot' }], train: { no: 'FR 9541', dest: 'Roma Termini' }, points: 16 },
      { id: 'BN-2088', type: 'lounge', createdAt: now - 8 * day, pickupAt: now - 8 * day + 50 * 60000, collected: true,
        items: [{ uid: 'c', pid: 'm04', qty: 1, extras: { avocado: 1 }, removed: [], swap: 'orig' }, { uid: 'd', pid: 'd1', qty: 1, extras: {}, removed: [], swap: 'orig' }],
        total: 17.3, surcharge: 0, lockers: [], train: null, points: 17 },
    ],
  };
}

B.state = seedState();
try {
  const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
  if (saved) B.state = Object.assign(seedState(), saved);
} catch (e) { /* private mode / blocked storage: run with defaults */ }

B.save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(B.state)); } catch (e) {} };
B.resetDemo = () => { const lang = B.state.lang; B.state = seedState(); B.state.lang = lang; B.state.onboarded = true; B.save(); };

B.prod = (id) => B.PRODUCTS.find((p) => p.id === id);
B.eur = (n) => '€' + (Math.round(n * 100) / 100).toFixed(2).replace('.', B.state.lang === 'it' ? ',' : '.');
B.uid = () => Math.random().toString(36).slice(2, 9);

/* ---------- pricing ---------- */
B.unitPrice = (it) => {
  const p = B.prod(it.pid);
  let u = p.price;
  for (const e of B.EXTRAS) u += (it.extras?.[e.id] || 0) * e.price;
  return u;
};
B.isMemberItem = (p) => (p.cat === 'counter' || p.kind === 'soft');

// Best combination of meal deals for given counts (small DP)
function bestDeals(f, m, w, memo = {}) {
  const key = f + ',' + m + ',' + w;
  if (memo[key]) return memo[key];
  let best = { save: 0, list: [] };
  for (const d of B.DEALS) {
    if (d.f <= f && d.m <= m && d.w <= w) {
      const save = d.f * 12.9 + d.m * 15.9 + d.w * 2 - d.price;
      const rest = bestDeals(f - d.f, m - d.m, w - d.w, memo);
      if (save + rest.save > best.save + 1e-9) best = { save: save + rest.save, list: [d, ...rest.list] };
    }
  }
  return (memo[key] = best);
}

B.priceCart = (items, opts = {}) => {
  let subtotal = 0, f = 0, m = 0, w = 0, desserts = 0, member = 0;
  for (const it of items) {
    const p = B.prod(it.pid);
    subtotal += B.unitPrice(it) * it.qty;
    if (p.cat === 'first') f += it.qty;
    if (p.cat === 'main') m += it.qty;
    if (p.cat === 'drink') w += it.qty;
    if (p.cat === 'dessert') desserts += it.qty;
    if (B.state.cardUnlocked && B.isMemberItem(p)) member += p.price * 0.1 * it.qty;
  }
  const deals = bestDeals(f, m, w);
  // Dessert add-on: +€3.90 instead of €4.90 when paired with a meal
  const dessertSave = Math.min(desserts, f + m) * 1.0;
  const discount = deals.save + dessertSave;
  const surcharge = opts.surcharge || 0;
  const total = Math.max(0, subtotal - discount - member + surcharge);
  return { subtotal, deals: deals.list, dealSave: deals.save, dessertSave, member, surcharge, total, count: items.reduce((a, b) => a + b.qty, 0) };
};

/* ---------- cart ---------- */
B.addToCart = (pid, cfg = {}) => {
  const item = { uid: B.uid(), pid, qty: cfg.qty || 1, extras: cfg.extras || {}, removed: cfg.removed || [], swap: cfg.swap || 'orig' };
  const same = B.state.cart.find((c) => c.pid === pid && JSON.stringify([c.extras, c.removed, c.swap]) === JSON.stringify([item.extras, item.removed, item.swap]));
  if (same) same.qty += item.qty; else B.state.cart.push(item);
  B.save();
};
B.setQty = (uid, d) => {
  const it = B.state.cart.find((c) => c.uid === uid);
  if (!it) return;
  it.qty += d;
  if (it.qty <= 0) B.state.cart = B.state.cart.filter((c) => c.uid !== uid);
  B.save();
};

/* ---------- time-based surcharge & slots (slide 16) ---------- */
B.surchargeFor = (minutesAhead) => {
  if (minutesAhead < 15) return null; // ordering unavailable
  if (B.state.cardUnlocked) return 0; // Priority Pick-Up
  if (minutesAhead < 20) return 2;
  if (minutesAhead < 30) return 1;
  return 0;
};

B.slots = (dayOffset) => {
  const now = new Date();
  const start = new Date(now);
  start.setSeconds(0, 0);
  if (dayOffset === 0) {
    start.setMinutes(Math.ceil((start.getMinutes() + 1) / 5) * 5);
  } else {
    start.setDate(start.getDate() + dayOffset);
    start.setHours(7, 0);
  }
  const close = new Date(start); close.setHours(23, 0, 0, 0);
  const out = [];
  for (let t = start.getTime(); t <= close.getTime() && out.length < 48; t += 5 * 60000) {
    const mins = Math.round((t - now.getTime()) / 60000);
    const d = new Date(t);
    const hash = (d.getHours() * 60 + d.getMinutes()) % 11;
    out.push({ t, mins, label: B.hhmm(t), fee: B.surchargeFor(mins), full: mins > 35 && (hash === 4 || hash === 9) });
  }
  return out;
};
B.hhmm = (t) => { const d = new Date(t); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
B.trains = () => {
  const now = Date.now();
  return B.TRAINS.map((tr) => {
    const t = Math.ceil((now + tr.in * 60000) / 300000) * 300000;
    return { ...tr, t, label: B.hhmm(t) };
  });
};

/* ---------- orders ---------- */
B.placeOrder = ({ type, pickupAt, train, surcharge }) => {
  const pr = B.priceCart(B.state.cart, { surcharge });
  const hasHot = B.state.cart.some((i) => B.prod(i.pid).temp === 'hot');
  const hasCold = B.state.cart.some((i) => B.prod(i.pid).temp === 'cold');
  const n = () => String(2 + Math.floor(Math.random() * 22)).padStart(2, '0');
  const lockers = [];
  if (type === 'locker') {
    const first = !B.state.orders.some((o) => o.type === 'locker' && !o.seed && o.id !== 'BN-2193');
    if (hasHot) lockers.push({ code: first ? 'B12' : 'B' + n(), temp: 'hot' });
    if (hasCold) lockers.push({ code: 'A' + n(), temp: 'cold' });
  }
  const order = {
    id: 'BN-' + (2200 + B.state.orders.length * 7 + Math.floor(Math.random() * 6)),
    type, createdAt: Date.now(), pickupAt, collected: false, entered: false,
    items: JSON.parse(JSON.stringify(B.state.cart)), total: pr.total, surcharge: pr.surcharge,
    lockers, train: train || null, points: Math.floor(pr.total),
  };
  const before = B.state.spend;
  B.state.orders.unshift(order);
  B.state.points += order.points;
  B.state.spend += pr.total;
  B.state.cart = [];
  const justUnlocked = !B.state.cardUnlocked && before < CARD_THRESHOLD && B.state.spend >= CARD_THRESHOLD;
  if (justUnlocked) B.state.cardUnlocked = true;
  B.save();
  return { order, justUnlocked };
};

B.orderStatus = (o) => {
  if (o.collected) return 'done';
  if (Date.now() >= o.pickupAt - 5 * 60000) return 'ready';
  return 'prep';
};

B.nextReward = () => B.REWARDS.find((r) => r.pts > B.state.points) || B.REWARDS[B.REWARDS.length - 1];

B.CARD_THRESHOLD = CARD_THRESHOLD;
B.LOUNGE_MIN = LOUNGE_MIN;
