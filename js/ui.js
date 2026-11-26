/* BINARIO – UI kit: icons, router, sheets, toasts, QR */
B.screens = {};

/* ---------- icons (stroke, 24 grid) ---------- */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  menu: '<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h12"/><path d="M9 8h6"/>',
  bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  locker: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M12 3v18"/><path d="M8 6h1M15 6h1M8 12h1M15 12h1"/>',
  sofa: '<path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z"/><path d="M5 18v2M19 18v2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 17l-2 4M15 17l2 4M9 14h.01M15 14h.01"/>',
  gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13"/><path d="M12 8C10 4 6 4 7 7c.5 1 5 1 5 1s4.5 0 5-1c1-3-3-3-5 1"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  back: '<path d="M15 5 8 12l7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.5L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.6 4.5L20 16"/><path d="M20 21v-5h-5"/>',
  heart: '<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  crown: '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
  share: '<path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v7h14v-7"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.7-2.7-3-6-3"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M10 9a2 2 0 1 1 2.5 2c-.5.2-.5.6-.5 1M12 14h.01"/>',
  snow: '<path d="M12 2v20M4 7l16 10M20 7 4 17"/>',
  flame: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-4 5-4 7-1-1-2-2-2-4-2 2-3 5-3 9 0 4 3 7 7 7z"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  box: '<path d="M3 7 12 3l9 4v10l-9 4-9-4z"/><path d="m3 7 9 4 9-4M12 11v10"/>',
  water: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
};
B.icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ''}</svg>`;
B.img = (name) => (name ? `img/${name}.webp` : '');

/* ---------- pseudo QR (deterministic, looks real; demo only) ---------- */
B.qr = (text, size = 180, fg = '#1f3328') => {
  const N = 29;
  let h = 2166136261;
  for (const ch of text) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1000) / 1000; };
  const finder = (x, y) => (x < 7 && y < 7) || (x >= N - 7 && y < 7) || (x < 7 && y >= N - 7);
  let cells = '';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (finder(x, y) || (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8)) continue;
    const on = (y === 6 || x === 6) ? (x + y) % 2 === 0 : rnd() > 0.52;
    if (on) cells += `M${x} ${y}h1v1h-1z`;
  }
  const f = (x, y) => `<path d="M${x} ${y}h7v7h-7z M${x + 1} ${y + 1}v5h5v-5z" fill-rule="evenodd"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<svg class="qr" width="${size}" height="${size}" viewBox="-2 -2 ${N + 4} ${N + 4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${N + 4}" height="${N + 4}" fill="#fff"/><g fill="${fg}">${f(0, 0)}${f(N - 7, 0)}${f(0, N - 7)}<path d="${cells}"/></g></svg>`;
};

/* ---------- router ---------- */
B.nav = { stack: [] };
const $ = (s, el = document) => el.querySelector(s);
B.$ = $;

function buildPage(entry) {
  const sc = B.screens[entry.name];
  const page = document.createElement('section');
  page.className = 'page' + (sc.dark ? ' dark' : '');
  page.innerHTML = `<div class="scroll">${sc.render(entry.params || {})}</div>`;
  page._entry = entry;
  return page;
}
function chrome() {
  const top = B.nav.stack[B.nav.stack.length - 1];
  const sc = B.screens[top.name];
  document.body.classList.toggle('no-tabs', !!sc.hideTabs);
  document.querySelectorAll('.tabbar [data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === (sc.tabOf || B.nav.stack[0].name)));
  B.renderCartBar(sc);
  B.renderTabLabels();
}
function mount(page) {
  const sc = B.screens[page._entry.name];
  sc.mount && sc.mount(page, page._entry.params || {});
}
function transition(newPage, mode) {
  const host = $('#pages');
  const old = host.querySelector('.page.current');
  newPage.classList.add('current');
  if (!old || mode === 'none') {
    if (old) old.remove();
    host.appendChild(newPage);
    mount(newPage); chrome();
    return;
  }
  const cls = { push: ['in-right', 'out-left'], pop: ['in-left', 'out-right'], fade: ['in-fade', 'out-fade'], up: ['in-up', 'out-stay'] }[mode];
  newPage.classList.add(cls[0]);
  old.classList.remove('current');
  old.classList.add(cls[1]);
  host.appendChild(newPage);
  mount(newPage); chrome();
  const done = () => { old.remove(); newPage.classList.remove(cls[0]); };
  setTimeout(done, 380);
}

B.go = (name, params = {}, mode = 'push') => {
  const entry = { name, params };
  B.nav.stack.push(entry);
  transition(buildPage(entry), mode);
};
B.replace = (name, params = {}, mode = 'fade') => {
  B.nav.stack[B.nav.stack.length - 1] = { name, params };
  transition(buildPage(B.nav.stack[B.nav.stack.length - 1]), mode);
};
B.back = () => {
  if (B.nav.stack.length <= 1) return;
  B.nav.stack.pop();
  transition(buildPage(B.nav.stack[B.nav.stack.length - 1]), 'pop');
};
B.tab = (name) => {
  if (B.nav.stack.length === 1 && B.nav.stack[0].name === name) {
    const s = $('#pages .page.current .scroll'); if (s) s.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  B.nav.stack = [{ name, params: {} }];
  transition(buildPage(B.nav.stack[0]), 'fade');
};
B.home = () => { B.nav.stack = [{ name: 'home', params: {} }]; transition(buildPage(B.nav.stack[0]), 'fade'); };
B.refresh = () => {
  const host = $('#pages');
  const old = host.querySelector('.page.current');
  const st = old ? old.querySelector('.scroll').scrollTop : 0;
  const page = buildPage(B.nav.stack[B.nav.stack.length - 1]);
  page.classList.add('current');
  if (old) old.replaceWith(page); else host.appendChild(page);
  page.querySelector('.scroll').scrollTop = st;
  mount(page); chrome();
};

/* ---------- cart bar + tab labels ---------- */
B.renderCartBar = (sc) => {
  const bar = $('#cartbar');
  const n = B.state.cart.reduce((a, b) => a + b.qty, 0);
  const show = n > 0 && sc.cartBar;
  bar.classList.toggle('show', !!show);
  if (show) {
    const pr = B.priceCart(B.state.cart);
    bar.innerHTML = `<button class="cartbar-btn" data-go="cart"><span class="cb-n">${n}</span><span>${B.t('viewCart')}</span><b>${B.eur(pr.total)}</b></button>`;
  }
};
B.renderTabLabels = () => {
  document.querySelectorAll('.tabbar [data-tab]').forEach((b) => {
    const k = { home: 'tabHome', menu: 'tabMenu', orders: 'tabOrders', club: 'tabClub', profile: 'tabProfile' }[b.dataset.tab];
    b.querySelector('span').textContent = B.t(k);
  });
  const active = B.state.orders.some((o) => !o.collected && o.pickupAt > Date.now() - 3600000);
  const dot = document.querySelector('.tabbar [data-tab="orders"] .dot');
  if (dot) dot.style.display = active ? 'block' : 'none';
};

/* ---------- sheet ---------- */
B.sheet = (html, onMount, opts = {}) => {
  B.closeSheet(true);
  const ov = document.createElement('div');
  ov.className = 'sheet-ov';
  ov.innerHTML = `<div class="sheet ${opts.cls || ''}"><div class="grab"></div>${html}</div>`;
  document.getElementById('app').appendChild(ov);
  requestAnimationFrame(() => ov.classList.add('open'));
  ov.addEventListener('click', (e) => { if (e.target === ov && !opts.locked) B.closeSheet(); });
  const sh = ov.querySelector('.sheet');
  let y0 = null, dy = 0;
  sh.addEventListener('touchstart', (e) => { if (sh.scrollTop <= 0 && !opts.locked) { y0 = e.touches[0].clientY; dy = 0; } }, { passive: true });
  sh.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transform = `translateY(${dy}px)`; }, { passive: true });
  sh.addEventListener('touchend', () => { if (y0 == null) return; sh.style.transform = ''; if (dy > 110) B.closeSheet(); y0 = null; });
  onMount && onMount(sh);
  return sh;
};
B.closeSheet = (instant) => {
  document.querySelectorAll('.sheet-ov').forEach((ov) => {
    if (instant) return ov.remove();
    ov.classList.remove('open');
    setTimeout(() => ov.remove(), 320);
  });
};

/* ---------- toast & iOS-style notification ---------- */
B.toast = (msg, icon = 'check') => {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `${B.icon(icon)}<span>${msg}</span>`;
  document.getElementById('app').appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }, 1900);
};
B.notify = (title, body) => {
  const el = document.createElement('div');
  el.className = 'notif';
  el.innerHTML = `<img src="icons/icon-180.png" alt=""><div><div class="nt"><b>BINARIO</b><span>${B.state.lang === 'it' ? 'ora' : 'now'}</span></div><div class="nb"><b>${title}</b><br>${body}</div></div>`;
  document.getElementById('app').appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  el.addEventListener('click', () => el.classList.remove('show'));
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 500); }, 4200);
};

/* ---------- confetti (CSS) ---------- */
B.confetti = () => {
  const host = document.createElement('div');
  host.className = 'confetti';
  const colors = ['#2f4a3a', '#a3b18a', '#c9a96e', '#7f9a5b', '#e9e1cc'];
  for (let i = 0; i < 46; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%';
    s.style.background = colors[i % colors.length];
    s.style.animationDelay = Math.random() * 0.5 + 's';
    s.style.transform = `rotate(${Math.random() * 360}deg)`;
    host.appendChild(s);
  }
  document.getElementById('app').appendChild(host);
  setTimeout(() => host.remove(), 2600);
};

/* ---------- shared fragments ---------- */
B.header = (title, opts = {}) => `
  <header class="nav ${opts.cls || ''}">
    ${opts.noBack ? '<span class="nav-sp"></span>' : `<button class="nav-btn" data-back aria-label="${B.t('back')}">${B.icon('back')}</button>`}
    <h1>${title}</h1>
    ${opts.right || '<span class="nav-sp"></span>'}
  </header>`;
B.allergenChips = (list, small) => list.length
  ? list.map((a) => `<span class="alg ${small ? 'sm' : ''} ${B.state.myAllergens.includes(a) ? 'warn' : ''}" title="${B.L(B.ALLERGENS[a])}">${B.ALLERGENS[a].emoji}${small ? '' : ' ' + B.L(B.ALLERGENS[a])}</span>`).join('')
  : (small ? '' : `<span class="muted">${B.t('noAllergens')}</span>`);
B.thumb = (p, cls = '') => p.img
  ? `<img class="${cls}" src="${B.img(p.img)}" alt="" loading="lazy">`
  : `<div class="${cls} water-thumb">${B.icon('water')}</div>`;
B.logoMark = (light = true, cls = "") => `<img class="logo-mark ${cls}" src="img/${light ? "mark-light" : "mark-dark"}.png" alt="BINARIO">`;
B.logo = (light = true, cls = "") => `<img class="logo ${cls}" src="img/${light ? "logo-light" : "logo-dark"}.png" alt="BINARIO · Eat well. Right on time.">`;
