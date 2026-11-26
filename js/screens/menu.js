/* Menu (slides 13-14) + meal detail & customisation (slide 16 #02) */
const CATS = [
  { id: 'first', k: 'catFirst', price: 12.9 },
  { id: 'main', k: 'catMain', price: 15.9 },
  { id: 'deals', k: 'catDeals' },
  { id: 'dessert', k: 'catDessert', price: 4.9 },
  { id: 'counter', k: 'catCounter' },
  { id: 'drink', k: 'catDrink' },
];

function mealRow(p) {
  const warn = p.all.some((a) => B.state.myAllergens.includes(a));
  const tag = p.tag ? `<span class="pill ${p.tag === 'chef' ? 'gold' : 'dark'}" style="font-size:10.5px;padding:3px 8px">${p.tag === 'chef' ? '★ Chef\'s pick' : 'Best seller'}</span>` : '';
  const price = B.state.cardUnlocked && B.isMemberItem(p)
    ? `<span class="price"><span class="strike" style="font-weight:500;font-size:12px">${B.eur(p.price)}</span> ${B.eur(p.price * 0.9)}</span>`
    : `<span class="price">${B.eur(p.price)}</span>`;
  return `
  <div class="card meal-row press" data-go="meal" data-id="${p.id}" role="button">
    ${B.thumb(p)}
    <div class="info">
      ${tag ? `<div style="margin-bottom:5px">${tag}</div>` : ''}
      <h4>${B.L(p.name)}</h4>
      <div class="kc">${p.kcal ? p.kcal + ' kcal · P ' + p.p + 'g' : '0 kcal'}${warn ? ` · <span style="color:var(--red);font-weight:700">⚠︎ ${B.t('allergens')}</span>` : ''}</div>
      <div class="meta">
        ${price}
        <div class="row" style="gap:6px"><span class="algs">${B.allergenChips(p.all, true)}</span>
        <button class="add-dot" data-act="quickAdd" data-id="${p.id}" aria-label="add">${B.icon('plus')}</button></div>
      </div>
    </div>
  </div>`;
}

function dealsBlock() {
  const single = B.DEALS.filter((d) => !d.couple);
  const couple = B.DEALS.filter((d) => d.couple);
  const card = (d) => `
    <div class="card deal-card ${d.couple ? 'couple' : ''}">
      <div class="grow"><h4>${B.L(d.name)}</h4><small>${B.state.lang === 'it' ? 'Risparmi' : 'You save'} ${B.eur(d.f * 12.9 + d.m * 15.9 + d.w * 2 - d.price)}</small></div>
      <div class="p">${B.eur(d.price)}</div>
      <button class="btn sm ${d.couple ? 'cream' : ''}" data-act="buildDeal" data-id="${d.id}">${B.t('buildDeal')}</button>
    </div>`;
  return `
    <div class="note">${B.icon('info')}<span>${B.t('dealsInfo')}<br><b>${B.t('addonsT')}:</b> ${B.t('addonList')}</span></div>
    ${single.map(card).join('')}
    <div class="cat-banner" style="background:var(--cream);color:var(--forest)"><div><h3>${B.t('couple')}*</h3><small style="font-size:12px">${B.t('coupleSub')}</small></div>${B.icon('heart')}</div>
    ${couple.map(card).join('')}`;
}

B.screens.menu = {
  cartBar: true,
  render() {
    return `
    <div class="menu-head">
      <div class="row"><div class="grow"><h1>${B.t('menuTitle')}</h1><p>${B.t('menuSub')}</p></div>${B.logoMark(true, '')}</div>
    </div>
    <nav class="cats">${CATS.map((c, i) => `<button class="${i === 0 ? 'on' : ''}" data-act="cat" data-id="${c.id}">${B.t(c.k)}</button>`).join('')}</nav>
    ${CATS.map((c) => `
      <section id="cat-${c.id}" data-cat="${c.id}">
        <div class="cat-banner"><h3>${B.t(c.k)}</h3>${c.price ? `<b>${B.eur(c.price)}</b>` : B.icon(c.id === 'deals' ? 'gift' : c.id === 'drink' ? 'water' : 'leaf')}</div>
        ${c.id === 'deals' ? dealsBlock() : B.PRODUCTS.filter((p) => p.cat === c.id).map(mealRow).join('')}
      </section>`).join('')}
    <div class="note" style="margin-top:18px">${B.icon('alert')}<span>${B.t('allergens')}: ${Object.values(B.ALLERGENS).map((a) => a.emoji + ' ' + B.L(a)).join(' · ')}</span></div>`;
  },
  mount(page) {
    const sc = page.querySelector('.scroll');
    const chips = page.querySelectorAll('.cats button');
    const logo = page.querySelector('.menu-head .logo-mark');
    if (logo) logo.style.width = '54px';
    sc.addEventListener('scroll', () => {
      let cur = CATS[0].id;
      page.querySelectorAll('section[data-cat]').forEach((s) => { if (s.getBoundingClientRect().top < 170) cur = s.dataset.cat; });
      chips.forEach((b) => b.classList.toggle('on', b.dataset.id === cur));
    }, { passive: true });
    if (B.flow.menuCat) {
      const target = page.querySelector('#cat-' + B.flow.menuCat);
      B.flow.menuCat = null;
      if (target) setTimeout(() => sc.scrollTo({ top: target.offsetTop - 64 }), 30);
    }
  },
};

B.act.cat = (el) => {
  const page = el.closest('.page');
  const sc = page.querySelector('.scroll');
  const target = page.querySelector('#cat-' + el.dataset.id);
  sc.scrollTo({ top: target.offsetTop - 64, behavior: 'smooth' });
  const bar = el.parentElement;
  bar.scrollTo({ left: el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
};
B.act.buildDeal = (el) => {
  const d = B.DEALS.find((x) => x.id === el.dataset.id);
  for (let i = 0; i < d.w; i++) B.addToCart('w1');
  B.toast(`${B.L(d.name)} · ${B.state.lang === 'it' ? 'scegli i piatti' : 'pick your meals'}`, 'gift');
  const page = el.closest('.page');
  const t = page.querySelector('#cat-' + (d.f ? 'first' : 'main'));
  page.querySelector('.scroll').scrollTo({ top: t.offsetTop - 64, behavior: 'smooth' });
  B.renderCartBar(B.screens.menu);
};

/* ---------- detail ---------- */
B.screens.meal = {
  hideTabs: true,
  render({ id }) {
    const p = B.prod(id);
    const isMeal = p.cat === 'first' || p.cat === 'main';
    const fav = B.state.favs.includes(id);
    return `
    <div class="detail-hero">
      ${p.img ? `<img src="${B.img(p.img)}" alt="">` : `<div class="water-thumb" style="height:100%">${B.icon('water')}</div>`}
      <div class="float">
        <button class="nav-btn" data-back aria-label="${B.t('back')}">${B.icon('back')}</button>
        <button class="nav-btn ${fav ? 'on' : ''}" data-act="fav" data-id="${id}" aria-label="fav">${B.icon('heart')}</button>
      </div>
    </div>
    <div class="detail-body">
      ${isMeal ? `<span class="pill" style="margin-bottom:10px">${B.icon('leaf')} Signature ${p.cat === 'first' ? B.t('catFirst') : B.t('catMain')}</span>` : ''}
      <div class="row" style="align-items:flex-start;margin-top:8px"><h1 class="grow">${B.L(p.name)}</h1><div class="detail-price">${B.eur(p.price)}</div></div>
      <div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap">${B.allergenChips(p.all)}</div>
      ${p.all.some((a) => B.state.myAllergens.includes(a)) ? `<div class="warn-box" style="background:var(--red-bg);color:var(--red)">${B.icon('alert')}${B.t('containsYours')}</div>` : ''}
      <div class="macro">
        <div><b id="kc">${p.kcal}</b><small>${B.t('kcal')}</small></div>
        <div><b id="pp">${p.p}g</b><small>${B.t('prot')}</small></div>
        <div><b>${p.c}g</b><small>${B.t('carb')}</small></div>
        <div><b>${p.f}g</b><small>${B.t('fat')}</small></div>
      </div>
      <p class="muted" style="font-size:11px;margin-top:6px">${B.t('indicative')} ${p.temp === 'hot' ? '🔥 ' + B.t('hotSec') : '❄︎ ' + B.t('coldSec')}</p>
      <div id="opts"></div>
      <div class="sticky-cta">
        <div class="qty-row">
          <div class="stepper"><button data-q="-1">${B.icon('minus')}</button><b id="qty">1</b><button class="plus" data-q="1">${B.icon('plus')}</button></div>
          <button class="btn" id="addBtn">${B.t('addToCart')}</button>
        </div>
      </div>
    </div>`;
  },
  mount(page, { id }) {
    const p = B.prod(id);
    const isMeal = p.cat === 'first' || p.cat === 'main';
    const cfg = { qty: 1, extras: {}, removed: [], swap: 'orig', dessert: null, drink: null };
    const opts = page.querySelector('#opts');
    const ing = p.ing ? B.L(p.ing) : [];

    const draw = () => {
      if (!isMeal) { opts.innerHTML = ''; return; }
      opts.innerHTML = `
        <div class="opt-h">${B.t('changeProtein')}<span>${B.state.lang === 'it' ? 'incluso' : 'included'}</span></div>
        <div class="seg">${B.PROTEINS.map((pr) => `<button class="${cfg.swap === pr.id ? 'on' : ''}" data-swap="${pr.id}">${B.L(pr.name)}</button>`).join('')}</div>
        <div class="opt-h">${B.t('adjust')}<span>+${B.eur(0.5)} / +${B.eur(1)}</span></div>
        <div class="card">${B.EXTRAS.map((e) => `
          <div class="opt">
            <div class="grow"><b>${B.L(e.name)}</b><small>+${e.grams}g · +${B.eur(e.price)}</small></div>
            <div class="stepper"><button data-ex="${e.id}" data-d="-1">${B.icon('minus')}</button><b>${cfg.extras[e.id] || 0}</b><button class="plus" data-ex="${e.id}" data-d="1">${B.icon('plus')}</button></div>
          </div>`).join('')}</div>
        <div class="opt-h">${B.t('remove')}<span>${B.state.lang === 'it' ? 'gratis' : 'free'}</span></div>
        <div class="card">${ing.map((x, i) => `
          <div class="opt" data-rm="${i}" role="button">
            <div class="grow"><b class="${cfg.removed.includes(i) ? 'strike' : ''}">${x}</b></div>
            <span class="chk ${cfg.removed.includes(i) ? 'on' : ''}">${B.icon('x')}</span>
          </div>`).join('')}</div>
        <div class="opt-h">${B.t('addDessert')}<span>+${B.eur(3.9)}</span></div>
        <div class="hscroll">${B.PRODUCTS.filter((d) => d.cat === 'dessert').map((d) => `
          <button class="card meal-mini" data-dessert="${d.id}" style="width:124px;${cfg.dessert === d.id ? 'box-shadow:inset 0 0 0 2.5px var(--forest)' : ''}">
            <img src="${B.img(d.img)}" alt="" style="height:80px"><b style="height:auto;font-size:12.5px">${B.L(d.name)}</b><span>+${B.eur(3.9)} ${cfg.dessert === d.id ? '✓' : ''}</span>
          </button>`).join('')}</div>
        <div class="opt-h">${B.t('addWater')}<span>Meal deal</span></div>
        <div class="seg">
          ${[['', B.state.lang === 'it' ? 'Nessuna' : 'None'], ['w1', B.state.lang === 'it' ? 'Naturale' : 'Still'], ['w2', B.state.lang === 'it' ? 'Frizzante' : 'Sparkling'], ['k1', 'Kombucha +€1']]
            .map(([v, l]) => `<button class="${(cfg.drink || '') === v ? 'on' : ''}" data-drink="${v}">${l}</button>`).join('')}
        </div>`;
    };

    const updatePrice = () => {
      const items = [{ pid: id, qty: cfg.qty, extras: cfg.extras }];
      if (cfg.dessert) items.push({ pid: cfg.dessert, qty: cfg.qty, extras: {} });
      if (cfg.drink) items.push({ pid: cfg.drink, qty: cfg.qty, extras: {} });
      const pr = B.priceCart(items);
      page.querySelector('#qty').textContent = cfg.qty;
      page.querySelector('#addBtn').innerHTML = `${B.t('addToCart')} · ${B.eur(pr.total)}`;
      const extraP = (cfg.extras.protein || 0) * 30;
      page.querySelector('#pp').textContent = p.p + extraP + 'g';
      const extraK = Object.entries(cfg.extras).reduce((a, [k, v]) => a + v * ({ protein: 50, avocado: 80, quinoa: 60, veggies: 15 }[k] || 0), 0);
      page.querySelector('#kc').textContent = p.kcal + extraK;
    };

    page.addEventListener('click', (e) => {
      const t = e.target.closest('[data-swap],[data-ex],[data-rm],[data-dessert],[data-drink],[data-q]');
      if (!t) return;
      if (t.dataset.swap) cfg.swap = t.dataset.swap;
      if (t.dataset.ex) cfg.extras[t.dataset.ex] = Math.max(0, Math.min(3, (cfg.extras[t.dataset.ex] || 0) + +t.dataset.d));
      if (t.dataset.rm != null) { const i = +t.dataset.rm; cfg.removed = cfg.removed.includes(i) ? cfg.removed.filter((x) => x !== i) : [...cfg.removed, i]; }
      if (t.dataset.dessert) cfg.dessert = cfg.dessert === t.dataset.dessert ? null : t.dataset.dessert;
      if (t.dataset.drink != null) cfg.drink = t.dataset.drink || null;
      if (t.dataset.q) cfg.qty = Math.max(1, Math.min(9, cfg.qty + +t.dataset.q));
      if (!t.dataset.q) { const st = page.querySelector('.scroll').scrollTop; draw(); page.querySelector('.scroll').scrollTop = st; }
      updatePrice();
    });
    page.querySelector('#addBtn').addEventListener('click', () => {
      const extras = Object.fromEntries(Object.entries(cfg.extras).filter(([, v]) => v > 0));
      B.addToCart(id, { qty: cfg.qty, extras, removed: cfg.removed.map((i) => ing[i]), swap: cfg.swap });
      if (cfg.dessert) B.addToCart(cfg.dessert, { qty: cfg.qty });
      if (cfg.drink) B.addToCart(cfg.drink, { qty: cfg.qty });
      B.toast(B.t('added'));
      B.back();
    });
    draw();
    updatePrice();
  },
};

B.act.fav = (el) => {
  const id = el.dataset.id;
  B.state.favs = B.state.favs.includes(id) ? B.state.favs.filter((x) => x !== id) : [id, ...B.state.favs];
  B.save();
  el.classList.toggle('on');
};
