/* Home (slide 16 #01 + Journey Club home render, slide 17) */
B.act = B.act || {};
B.flow = B.flow || { exp: 'locker' };

B.screens.home = {
  cartBar: true,
  render() {
    const s = B.state;
    const nr = B.nextReward();
    const pct = Math.min(100, (s.points / nr.pts) * 100);
    const active = s.orders.find((o) => !o.collected && o.pickupAt > Date.now() - 3600000);
    const meals = B.PRODUCTS.filter((p) => p.cat === 'first' || p.cat === 'main');
    const picks = ['m08', 'm07', 'm04', 'm02', 'm10', 'm01', 'm12', 'm06'].map(B.prod);
    const fav = s.favs.map(B.prod).filter(Boolean).slice(0, 3);
    return `
    <div class="home-hero">
      <div class="home-top">
        ${B.logo(true)}
        <div class="row" style="gap:8px">
          <button class="nav-btn" data-tab="orders" aria-label="orders">${B.icon('bell')}${active ? '<i class="badge"></i>' : ''}</button>
          <button class="nav-btn" data-tab="profile" aria-label="profile">${B.icon('user')}</button>
        </div>
      </div>
      <div style="margin-top:14px">
        <h2 style="font-family:Georgia,serif;font-weight:400;font-size:26px">${B.t('hello')} ${s.user.name},</h2>
        <p style="color:var(--sage-2);font-size:14px;margin-top:2px">${B.t('heroSub')}</p>
      </div>
      <div class="hero-card">
        <img src="${B.img('station-platforms')}" alt="">
        <div class="txt"><h3>${B.t('goodFood')}</h3><p>Milano Centrale · Gate E</p></div>
      </div>
      <div class="exp-grid">
        <button class="exp-btn" data-act="startExp" data-exp="locker">${B.icon('locker')}<b>${B.t('locker')}</b><small>${B.t('lockerSub')}</small></button>
        <button class="exp-btn" data-act="startExp" data-exp="lounge">${B.icon('sofa')}<b>${B.t('lounge')}</b><small>${B.t('loungeSub')}</small></button>
      </div>
    </div>

    <div class="rise" style="padding-top:18px">
      ${active ? `
      <div class="sec">
        <button class="card order-card press" data-go="confirm" data-id="${active.id}" style="background:var(--sage-3)">
          <div class="row">
            <div class="ic-btn dark">${B.icon(active.type === 'locker' ? 'locker' : 'sofa')}</div>
            <div class="grow">
              <b style="font-size:15px">${active.type === 'locker' ? B.t('yourLocker') + ' #' + (active.lockers[0]?.code || '') : B.t('lounge')}</b>
              <small class="muted" style="display:block">${(active.type === 'locker' ? B.t('pickupAt') : B.t('diningAt'))} ${B.hhmm(active.pickupAt)} · ${B.t(B.orderStatus(active) === 'prep' ? 'stPrep' : active.type === 'locker' ? 'stReady' : 'stLoungeReady')}</small>
            </div>
            ${B.icon('qr')}
          </div>
        </button>
      </div>` : ''}

      <div class="sec">
        <button class="card club-card press" data-tab="club">
          <div class="row">
            <div class="club-ic">${B.icon('leaf')}</div>
            <div class="grow"><h4>${B.t('journeyClub')}</h4><small>${B.t('jcSub')}</small></div>
            ${s.cardUnlocked ? `<span class="pill gold">${B.icon('crown')} Card</span>` : B.icon('right')}
          </div>
          <div class="bar"><i style="width:${pct}%"></i></div>
          <div class="bar-l"><span><b>${s.points}</b>${s.points >= nr.pts ? '' : ' / ' + nr.pts} ${B.t('points')}</span><span>${s.points >= nr.pts ? B.t('allUnlocked') + ' 🎁' : B.t('nextReward') + ' →'}</span></div>
        </button>
      </div>

      <div class="sec">
        <div class="quick">
          <button data-tab="menu"><span class="q-ic">${B.icon('menu')}</span>${B.t('qOrder')}</button>
          <button data-act="startExp" data-exp="locker"><span class="q-ic">${B.icon('bag')}</span>${B.t('qCollect')}</button>
          <button data-go="store"><span class="q-ic">${B.icon('locker')}</span>${B.t('qLocker')}</button>
          <button data-act="startExp" data-exp="lounge"><span class="q-ic">${B.icon('sofa')}</span>${B.t('qLounge')}</button>
        </div>
      </div>

      <div class="sec">
        <div class="sec-h"><h2>${B.t('chooseMeal')}</h2><button class="link" data-tab="menu">${B.t('seeAll')}</button></div>
        <div class="hscroll">
          ${picks.map((p) => `
            <button class="card meal-mini press" data-go="meal" data-id="${p.id}">
              <img src="${B.img(p.img)}" alt="" loading="lazy">
              <b>${B.L(p.name)}</b><span>${B.eur(p.price)}</span>
            </button>`).join('')}
        </div>
      </div>

      <div class="sec">
        <button class="banner press" data-tab="menu">
          <img src="${B.img('bowl-hero')}" alt="">
          <div class="txt"><small>${B.t('bannerK')}</small><h3>${B.t('bannerT')}</h3></div>
          <span class="go">${B.icon('right')}</span>
        </button>
      </div>

      ${fav.length ? `
      <div class="sec">
        <div class="sec-h"><h2>${B.t('reorder')}</h2><span class="muted" style="font-size:12px">${B.t('reorderSub')}</span></div>
        <div class="card">
          ${fav.map((p) => `
          <div class="reorder-row">
            <img src="${B.img(p.img)}" alt="">
            <div class="grow" data-go="meal" data-id="${p.id}"><b>${B.L(p.name)}</b><small>${B.eur(p.price)} · ${p.kcal} kcal</small></div>
            <button class="ic-btn dark" data-act="quickAdd" data-id="${p.id}" aria-label="add">${B.icon('plus')}</button>
          </div>`).join('<div class="divider" style="margin:0 10px"></div>')}
        </div>
      </div>` : ''}

      <div class="sec">
        <button class="card feat press" data-go="store" style="width:100%;text-align:left">
          <img src="${B.img('store')}" alt="">
          <div class="grow"><b>${B.t('findUs')}</b><small>${B.t('findUsSub')}</small></div>
          ${B.icon('right')}
        </button>
      </div>
      <p class="center muted" style="font-size:11px;margin-top:22px;letter-spacing:.14em">EAT WELL. RIGHT ON TIME.</p>
    </div>`;
  },
};

B.act.startExp = (el) => {
  B.flow.exp = el.dataset.exp;
  if (B.state.cart.length) return B.go('cart');
  B.tab('menu');
  setTimeout(() => B.toast(el.dataset.exp === 'locker' ? B.t('locker') + ' · ' + B.t('lockerSub') : B.t('lounge') + ' · ' + B.t('loungeSub'), el.dataset.exp === 'locker' ? 'locker' : 'sofa'), 250);
};
B.act.quickAdd = (el) => {
  B.addToCart(el.dataset.id);
  B.toast(B.t('added'));
  const top = B.nav.stack[B.nav.stack.length - 1];
  B.renderCartBar(B.screens[top.name]);
};
