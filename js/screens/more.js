/* Profile, Store (slides 2-3, 22), Stack & Go packaging (slide 15) */

B.screens.profile = {
  cartBar: true,
  render() {
    const s = B.state;
    const it = s.lang === 'it';
    return `
    <div class="prof-head">
      <div class="avatar">${s.user.name[0]}${s.user.surname[0]}</div>
      <div class="grow"><h1>${s.user.name} ${s.user.surname}</h1>
        <div class="row" style="gap:6px;margin-top:6px">${s.cardUnlocked ? `<span class="pill gold">${B.icon('crown')} ${B.t('member')}</span>` : ''}<span class="pill" style="background:rgba(255,255,255,.12);color:var(--cream)">${B.icon('coins')} ${s.points} pt</span></div>
      </div>
    </div>
    <div class="sec rise">
      <div class="card list">
        <div class="li"><span class="l-ic">${B.icon('globe')}</span>${B.t('language')}
          <div class="toggle"><button class="${it ? 'on' : ''}" data-act="lang" data-l="it">IT</button><button class="${!it ? 'on' : ''}" data-act="lang" data-l="en">EN</button></div></div>
        <button class="li" data-go="bcard"><span class="l-ic">${B.icon('card')}</span>${B.t('cardTitle')}<span class="val">${s.cardUnlocked ? '✓' : B.eur(s.spend) + ' / €500'}</span></button>
        <button class="li" data-tab="orders"><span class="l-ic">${B.icon('bag')}</span>${B.t('ordersTitle')}${B.icon('right', 'chev')}</button>
        <button class="li" data-go="quiz"><span class="l-ic">${B.icon('chat')}</span>${B.t('quizT')}${B.icon('right', 'chev')}</button>
      </div>

      <div class="opt-h" style="margin-top:22px">${B.t('myAllergens')}</div>
      <div class="card">
        <p class="muted" style="font-size:13px;padding:14px 16px 10px">${B.t('myAllergensSub')}</p>
        <div class="alg-grid">${Object.entries(B.ALLERGENS).map(([k, a]) => `<button class="${s.myAllergens.includes(k) ? 'on' : ''}" data-act="alg" data-k="${k}">${a.emoji} ${B.L(a)}</button>`).join('')}</div>
      </div>

      <div class="opt-h" style="margin-top:22px">${B.t('payment')}</div>
      <div class="card list">
        <div class="li"><span class="l-ic" style="background:#000;color:#fff;font-weight:700"></span>Apple Pay<span class="val">${B.icon('check')}</span></div>
        <div class="li"><span class="l-ic">${B.icon('card')}</span>VISA •••• 4242<span class="val">12/28</span></div>
      </div>

      <div class="opt-h" style="margin-top:22px">BINARIO</div>
      <div class="card list">
        <button class="li" data-go="store"><span class="l-ic">${B.icon('pin')}</span>${B.t('storeInfo')}${B.icon('right', 'chev')}</button>
        <button class="li" data-go="packaging"><span class="l-ic">${B.icon('box')}</span>${B.t('packaging')}${B.icon('right', 'chev')}</button>
      </div>

      <div class="opt-h" style="margin-top:22px">${B.t('demo')} <span>${it ? 'per la presentazione' : 'for the pitch'}</span></div>
      <div class="card list">
        <button class="li" data-act="demoCard"><span class="l-ic">${B.icon('crown')}</span>${B.t('demoCard')}</button>
        <button class="li" data-act="demoPts"><span class="l-ic">${B.icon('coins')}</span>${B.t('demoPoints')}</button>
        <button class="li" data-act="demoReset" style="color:var(--red)"><span class="l-ic" style="background:var(--red-bg);color:var(--red)">${B.icon('refresh')}</span>${B.t('demoReset')}</button>
      </div>
      <div class="center" style="margin-top:28px">${B.logo(false, '')}</div>
      <p class="center muted" style="font-size:11px;margin-top:8px">Demo · Bocconi group project · v1.0</p>
    </div>`;
  },
  mount(page) { const l = page.querySelector('.logo'); if (l) { l.style.width = '150px'; l.style.margin = '0 auto'; l.style.opacity = '.85'; } },
};
B.act.lang = (el) => { B.state.lang = el.dataset.l; B.save(); document.documentElement.lang = B.state.lang; B.refresh(); };
B.act.alg = (el) => {
  const k = el.dataset.k;
  B.state.myAllergens = B.state.myAllergens.includes(k) ? B.state.myAllergens.filter((x) => x !== k) : [...B.state.myAllergens, k];
  B.save(); B.refresh();
};
B.act.demoCard = () => {
  B.state.spend = 495; B.state.points = 490; B.state.cardUnlocked = false; B.state.loungeFreeUsed = 0;
  B.save(); B.refresh(); B.toast('€495 · 490 pt', 'crown');
};
B.act.demoPts = () => { B.state.points += 100; B.save(); B.refresh(); B.toast('+100 pt', 'coins'); };
B.act.demoReset = () => { B.resetDemo(); B.flow = { exp: 'locker' }; B.toast(B.t('resetDone'), 'refresh'); B.home(); };

B.screens.store = {
  hideTabs: true,
  render() {
    return `
    <div class="store-hero">
      <img src="${B.img('store')}" alt="">
      <div class="float" style="position:absolute;top:10px;left:14px;z-index:2"><button class="nav-btn" data-back style="background:rgba(0,0,0,.35);color:#fff">${B.icon('back')}</button></div>
      <div class="txt"><h1>${B.t('storeT')}</h1><p style="opacity:.85;font-size:14px;margin-top:4px">${B.t('storeS')}</p></div>
    </div>
    <div class="sec rise">
      <div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill">${B.icon('clock')} ${B.t('hours')}</span><span class="pill">${B.icon('pin')} Gate E</span></div>
      <div style="margin-top:16px">
        <div class="card feat"><img src="${B.img('lockers')}" alt=""><div class="grow"><b>${B.t('lockersT')}</b><small>${B.t('lockersS')}</small><small style="margin-top:6px">🔥 ${B.t('hotSec')} · ❄︎ ${B.t('coldSec')}</small></div></div>
        <div class="card feat"><img src="${B.img('lounge')}" alt=""><div class="grow"><b>${B.t('lounge')}</b><small>${B.t('loungeS')}</small></div></div>
        <div class="card feat"><img src="${B.img('c-avocado-salmon')}" alt=""><div class="grow"><b>${B.t('counterBar')}</b><small>${B.t('counterBarS')}</small></div></div>
      </div>
      <div class="opt-h" style="margin-top:24px">${B.t('findUs')}</div>
      ${B.miniMap()}
      <p class="muted" style="font-size:13px;margin-top:8px">${B.t('findUsSub')}</p>
      <img src="${B.img('poster')}" alt="" style="width:100%;border-radius:20px;margin-top:18px;height:220px;object-fit:cover">
      <div class="row" style="margin-top:16px;gap:10px">
        <button class="btn" data-act="startExp" data-exp="locker">${B.icon('locker')} ${B.t('lockerSub')}</button>
        <button class="btn sage" data-act="startExp" data-exp="lounge">${B.icon('sofa')} ${B.t('qLounge')}</button>
      </div>
    </div>`;
  },
};

B.screens.packaging = {
  hideTabs: true,
  render() {
    return `${B.header(B.t('packaging'), { cls: 'light' })}
    <div class="sec rise">
      <h2 style="font-size:24px;font-weight:800;color:var(--forest)">${B.t('packT')}</h2>
      <img src="${B.img('pack-open')}" alt="" style="width:100%;max-height:300px;object-fit:contain;margin-top:10px">
      <div class="card" style="margin-top:14px">
        ${[['sliders', 'pk1', 'pk1s'], ['train', 'pk2', 'pk2s'], ['leaf', 'pk3', 'pk3s']].map(([i, t, d]) => `<div class="benefit"><span class="b-ic">${B.icon(i)}</span><div><b>${B.t(t)}</b><small>${B.t(d)}</small></div></div>`).join('')}
      </div>
      <div class="opt-h" style="margin-top:24px">${B.state.lang === 'it' ? 'Come funziona' : 'How it works'}</div>
      <div class="pack-steps">
        <div><img src="${B.img('pack-step1')}" alt="">1. ${B.t('step1')}</div>
        <div><img src="${B.img('pack-step2')}" alt="">2. ${B.t('step2')}</div>
        <div><img src="${B.img('pack-step3')}" alt="">3. ${B.t('step3')}</div>
      </div>
      <div class="opt-h" style="margin-top:24px">${B.state.lang === 'it' ? 'I nostri formati' : 'Our formats'}</div>
      <div class="formats">
        <div><img src="${B.img('pack-single')}" alt="">Single meal</div>
        <div><img src="${B.img('pack-stack')}" alt="">Full stack</div>
        <div><img src="${B.img('pack-dessert')}" alt="">Dessert box</div>
      </div>
    </div>`;
  },
};
