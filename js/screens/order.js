/* Cart → Experience → Smart scheduling → Checkout → Confirmation (slides 16, 23, 33, 34) */

B.itemDesc = (it) => {
  const parts = [];
  if (it.swap && it.swap !== 'orig') parts.push('↺ ' + B.L(B.PROTEINS.find((p) => p.id === it.swap).name));
  for (const e of B.EXTRAS) if (it.extras?.[e.id]) parts.push(`+ ${B.L(e.name)}${it.extras[e.id] > 1 ? ' ×' + it.extras[e.id] : ''}`);
  for (const r of it.removed || []) parts.push('− ' + r);
  return parts.join(' · ');
};

function lineHTML(it, withStepper) {
  const p = B.prod(it.pid);
  const desc = B.itemDesc(it);
  return `
  <div class="line">
    ${B.thumb(p)}
    <div class="grow"><b>${B.L(p.name)}</b>${desc ? `<small>${desc}</small>` : ''}<small>${B.eur(B.unitPrice(it))}${withStepper ? '' : ' × ' + it.qty}</small></div>
    ${withStepper ? `<div class="stepper"><button data-cq="${it.uid}" data-d="-1">${B.icon('minus')}</button><b>${it.qty}</b><button class="plus" data-cq="${it.uid}" data-d="1">${B.icon('plus')}</button></div>`
      : `<span class="pr">${B.eur(B.unitPrice(it) * it.qty)}</span>`}
  </div>`;
}

function summaryHTML(pr, feeLabel) {
  return `
  <div class="card sum">
    <div class="r"><span>${B.t('subtotal')}</span><span>${B.eur(pr.subtotal)}</span></div>
    ${pr.deals.map((d) => `<div class="r save"><span>🎁 ${B.L(d.name)}</span><span>−${B.eur(d.f * 12.9 + d.m * 15.9 + d.w * 2 - d.price)}</span></div>`).join('')}
    ${pr.dessertSave ? `<div class="r save"><span>🍰 Add-on dessert</span><span>−${B.eur(pr.dessertSave)}</span></div>` : ''}
    ${pr.member ? `<div class="r save"><span>💳 ${B.t('memberPrice')}</span><span>−${B.eur(pr.member)}</span></div>` : ''}
    ${feeLabel != null ? `<div class="r ${pr.surcharge ? 'fee' : ''}"><span>⚡ ${B.t('expressFee')}${feeLabel ? ` <small class="muted">(${feeLabel})</small>` : ''}</span><span>${pr.surcharge ? '+' + B.eur(pr.surcharge) : B.eur(0)}</span></div>` : ''}
    <div class="r tot"><span>${B.t('total')}</span><span>${B.eur(pr.total)}</span></div>
  </div>`;
}

function loungeCheck(total) {
  if (B.flow.exp !== 'lounge') return '';
  return total >= B.LOUNGE_MIN
    ? `<div class="ok-box">${B.icon('sofa')}${B.t('loungeOk')}</div>`
    : `<div class="warn-box">${B.icon('info')}${B.t('loungeMissing', { x: B.eur(B.LOUNGE_MIN - total) })}</div>`;
}

/* ---------- CART ---------- */
B.screens.cart = {
  hideTabs: true,
  render() {
    const cart = B.state.cart;
    if (!cart.length) {
      return `${B.header(B.t('cart'))}
      <div class="empty"><div class="e-ic">${B.icon('bag')}</div><h3>${B.t('emptyCart')}</h3><p>${B.t('emptyCartSub')}</p>
      <button class="btn" data-act="toMenu">${B.t('goMenu')}</button></div>`;
    }
    const pr = B.priceCart(cart);
    const ex = B.flow.exp;
    return `${B.header(B.t('cart'))}
    <div class="sec rise">
      <div class="card">${cart.map((i) => lineHTML(i, true)).join('')}</div>
      <button class="link" data-act="toMenu" style="margin:12px 4px 0;display:flex;gap:6px;align-items:center">${B.icon('plus')} ${B.state.lang === 'it' ? 'Aggiungi altro' : 'Add more'}</button>
      <div style="margin-top:16px">${summaryHTML(pr)}</div>
      <div class="opt-h" style="margin-top:26px">${B.t('howCollect')}</div>
      <button class="card choice ${ex === 'locker' ? 'on' : ''}" data-act="setExp" data-exp="locker">
        <span class="c-ic">${B.icon('locker')}</span><span class="grow"><b>${B.t('locker')} – ${B.t('lockerSub')}</b><small>${B.t('lockerDesc')}</small></span><span class="radio"></span>
      </button>
      <button class="card choice ${ex === 'lounge' ? 'on' : ''}" data-act="setExp" data-exp="lounge">
        <span class="c-ic">${B.icon('sofa')}</span><span class="grow"><b>${B.t('lounge')} – ${B.t('loungeSub')}</b><small>${B.t('loungeDesc')}</small></span><span class="radio"></span>
      </button>
      ${loungeCheck(pr.total)}
      <div class="sticky-cta" style="margin:10px -18px 0"><button class="btn" data-go="schedule">${B.t('continue')} · ${B.eur(pr.total)}</button></div>
    </div>`;
  },
  mount(page) {
    page.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cq]');
      if (!b) return;
      B.setQty(b.dataset.cq, +b.dataset.d);
      B.refresh();
    });
  },
};
B.act.toMenu = () => B.tab('menu');
B.act.setExp = (el) => { B.flow.exp = el.dataset.exp; B.refresh(); };

/* ---------- SMART SCHEDULING ---------- */
B.screens.schedule = {
  hideTabs: true,
  render() {
    const lk = B.flow.exp === 'locker';
    return `${B.header(lk ? B.t('locker') : B.t('lounge'))}
    <div class="sched-wrap">
      <div class="sched-card">
        <h2>${lk ? B.t('pickTime') : B.t('diningTime')}</h2>
        <p>${lk ? B.t('pickSub') : B.t('diningSub')}</p>
        <button class="train-sel press" data-act="pickTrain" id="trainBtn"></button>
        <div class="day-sel">
          <button class="on" data-day="0">${B.icon('cal')} ${B.t('today')}, ${new Date().toLocaleDateString(B.state.lang, { day: 'numeric', month: 'short' })}</button>
          <button data-day="1">${B.t('tomorrow')}</button>
        </div>
        <div class="live"><i></i>${B.t('slotsEvery')}</div>
        <div class="slots" id="slots"></div>
        ${B.state.cardUnlocked ? `<div class="ok-box">${B.icon('zap')}${B.t('cardNoFee')}</div>` : `
        <div class="fee-legend">
          <div style="background:var(--sage-3);color:#4f7a3a"><i style="background:#4f7a3a"></i>${B.t('s30')}</div>
          <div style="background:#fdf6e8;color:var(--amber)"><i style="background:var(--amber)"></i>${B.t('s20')}</div>
          <div style="background:#fbece6;color:var(--red)"><i style="background:var(--red)"></i>${B.t('s15')}</div>
          <div style="background:#f1efe9;color:#9aa096"><i style="background:#c3c7bd"></i>${B.t('s0')}</div>
        </div>`}
        <button class="link" data-act="feeInfo" style="margin-top:12px;display:flex;gap:6px;align-items:center;font-size:13px">${B.icon('info')} ${B.t('surchargeTitle')}</button>
      </div>
      <div style="margin-top:16px"><button class="btn cream" id="schedGo" disabled>${B.t('continue')}</button></div>
    </div>`;
  },
  mount(page) {
    let day = 0;
    const sel = B.flow.slot && B.flow.slot.t > Date.now() + 15 * 60000 ? B.flow.slot : null;
    let chosen = sel ? sel.t : null;
    const lk = B.flow.exp === 'locker';
    const go = page.querySelector('#schedGo');
    const drawTrain = () => {
      const tr = B.flow.train;
      page.querySelector('#trainBtn').innerHTML = `<span class="t-ic">${B.icon('train')}</span>
        <span class="grow"><b>${tr ? tr.label + ' · ' + tr.no + ' → ' + tr.dest : B.t('yourTrain')}</b>
        <small>${tr ? B.t('platform') + ' ' + tr.plat + ' · Gate E' : B.t('trainOpt') + ' · ' + B.t('trainsFrom')}</small></span>${B.icon('right')}`;
    };
    const suggested = () => {
      const tr = B.flow.train;
      return tr ? tr.t - (lk ? 15 : 40) * 60000 : null;
    };
    const draw = () => {
      const list = B.slots(day);
      const sug = suggested();
      page.querySelector('#slots').innerHTML = list.map((s) => {
        const na = s.fee === null, full = !na && s.full;
        const cls = na ? 'na' : full ? 'full' : 'f' + s.fee;
        const lab = na ? B.t('unavailable') : full ? B.t('full') : s.fee ? '+€' + s.fee : '€0';
        return `<button class="slot ${cls} ${chosen === s.t ? 'on' : ''} ${sug === s.t ? 'sugg' : ''}" data-t="${s.t}" data-fee="${s.fee}">${s.label}<small>${lab}</small></button>`;
      }).join('');
      const firstOk = page.querySelector('.slot.on') || page.querySelector('.slot.f0, .slot.f1, .slot.f2');
      if (firstOk && !chosen) {
        const box = page.querySelector('#slots');
        box.scrollTop = Math.max(0, firstOk.offsetTop - box.offsetTop - 70);
      }
      if (page.querySelector('.slot.on')) {
        const box = page.querySelector('#slots'); const on = page.querySelector('.slot.on');
        box.scrollTop = Math.max(0, on.offsetTop - box.offsetTop - 70);
      }
      updGo();
    };
    const updGo = () => {
      if (!chosen) { go.disabled = true; go.textContent = B.t('continue'); return; }
      const fee = B.surchargeFor(Math.round((chosen - Date.now()) / 60000));
      go.disabled = fee === null;
      go.innerHTML = `${B.t('continue')} · ${B.hhmm(chosen)}${fee ? ' · +' + B.eur(fee) : ''}`;
    };
    page.addEventListener('click', (e) => {
      const s = e.target.closest('.slot');
      if (s) { chosen = +s.dataset.t; draw(); return; }
      const d = e.target.closest('[data-day]');
      if (d) {
        day = +d.dataset.day;
        page.querySelectorAll('[data-day]').forEach((b) => b.classList.toggle('on', b === d));
        draw();
      }
    });
    go.addEventListener('click', () => {
      const fee = B.surchargeFor(Math.round((chosen - Date.now()) / 60000));
      if (fee === null) return;
      B.flow.slot = { t: chosen, fee };
      B.go('checkout');
    });
    B.flow._onTrain = () => {
      drawTrain();
      const sug = suggested();
      if (sug) {
        const s = B.slots(0).find((x) => x.t === sug && x.fee !== null && !x.full);
        if (s) { chosen = s.t; day = 0; page.querySelectorAll('[data-day]').forEach((b) => b.classList.toggle('on', b.dataset.day === '0')); }
      }
      draw();
      if (sug) B.toast(B.t('suggested') + ' · ' + B.hhmm(sug), 'train');
    };
    drawTrain(); draw();
  },
};
B.act.pickTrain = () => {
  const trains = B.trains();
  B.sheet(`<h2>${B.t('yourTrain')}</h2><p>${B.t('trainsFrom')} · ${B.t('platform')} 13–24</p>
    <div style="margin-top:10px">
      ${trains.map((t, i) => `<button class="train-opt" data-i="${i}"><span class="time">${t.label}</span><span class="grow"><b>${t.dest}</b><small>${t.no}</small></span><span class="plat">${t.plat}</span></button>`).join('')}
      <button class="train-opt" data-i="-1"><span class="time">—</span><span class="grow"><b>${B.t('noTrain')}</b></span></button>
    </div>`, (sh) => {
    sh.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i]');
      if (!b) return;
      B.flow.train = +b.dataset.i >= 0 ? trains[+b.dataset.i] : null;
      B.closeSheet();
      B.flow._onTrain && B.flow._onTrain();
    });
  });
};
B.act.feeInfo = () => {
  B.sheet(`<h2>${B.t('surchargeTitle')}</h2><p>${B.t('surchargeInfo')}</p>
    <div class="card" style="margin-top:16px">
      ${[['cal', B.t('s30'), '#4f7a3a'], ['clock', B.t('s20'), 'var(--amber)'], ['zap', B.t('s15'), 'var(--red)'], ['alert', B.t('s0'), '#9aa096']]
        .map(([i, l, c]) => `<div class="opt"><span class="ic-btn" style="color:${c}">${B.icon(i)}</span><b class="grow">${l}</b></div>`).join('')}
    </div>
    <div class="ok-box">${B.icon('crown')}${B.t('cardNoFee')}</div>
    <button class="btn" style="margin-top:16px" data-act="closeSheet">OK</button>`);
};
B.act.closeSheet = () => B.closeSheet();

/* ---------- CHECKOUT ---------- */
B.screens.checkout = {
  hideTabs: true,
  render() {
    const slot = B.flow.slot;
    const mins = Math.round((slot.t - Date.now()) / 60000);
    const fee = B.surchargeFor(mins) ?? slot.fee;
    const pr = B.priceCart(B.state.cart, { surcharge: fee });
    const lk = B.flow.exp === 'locker';
    const feeLbl = B.state.cardUnlocked ? 'BINARIO Card' : `${mins} min`;
    const pay = B.flow.pay || 'apple';
    return `${B.header(B.t('checkout'))}
    <div class="sec rise">
      <div class="card">${B.state.cart.map((i) => lineHTML(i, false)).join('')}</div>
      <div class="card" style="margin-top:12px">
        <div class="opt"><span class="ic-btn dark">${B.icon(lk ? 'locker' : 'sofa')}</span><div class="grow"><b>${lk ? B.t('locker') + ' – ' + B.t('lockerSub') : B.t('lounge') + ' – ' + B.t('loungeSub')}</b><small>Milano Centrale · Gate E</small></div></div>
        <div class="opt"><span class="ic-btn">${B.icon('clock')}</span><div class="grow"><b>${lk ? B.t('pickupAt') : B.t('diningAt')} ${B.hhmm(slot.t)}</b><small>${new Date(slot.t).toLocaleDateString(B.state.lang, { weekday: 'long', day: 'numeric', month: 'long' })}</small></div><button class="link" data-back>${B.state.lang === 'it' ? 'Modifica' : 'Edit'}</button></div>
        ${B.flow.train ? `<div class="opt"><span class="ic-btn">${B.icon('train')}</span><div class="grow"><b>${B.flow.train.no} → ${B.flow.train.dest}</b><small>${B.t('trainDep')} ${B.flow.train.label} · ${B.t('platform')} ${B.flow.train.plat}</small></div></div>` : ''}
      </div>
      <div class="opt-h">${B.t('payWith')}</div>
      <div class="seg">
        <button class="${pay === 'apple' ? 'on' : ''}" data-pay="apple"> Pay</button>
        <button class="${pay === 'visa' ? 'on' : ''}" data-pay="visa">VISA •• 4242</button>
        <button class="${pay === 'satispay' ? 'on' : ''}" data-pay="satispay">Satispay</button>
      </div>
      <div style="margin-top:16px">${summaryHTML(pr, feeLbl)}</div>
      ${loungeCheck(pr.total)}
      <div class="ok-box" style="background:#f3e8cf;color:#8a6a2c">${B.icon('coins')}${B.t('earn')} <b>+${Math.floor(pr.total)} ${B.t('points')}</b> · Journey Club</div>
      <div class="sticky-cta" style="margin:10px -18px 0">
        <button class="btn ${pay === 'apple' ? 'apple' : ''}" id="payBtn" ${B.flow.exp === 'lounge' && pr.total < B.LOUNGE_MIN ? 'disabled' : ''}>${pay === 'apple' ? B.t('payApple').replace('Apple Pay', ' Pay') : B.t('confirmOrder') + ' · ' + B.eur(pr.total)}</button>
      </div>
    </div>`;
  },
  mount(page) {
    page.addEventListener('click', (e) => {
      const p = e.target.closest('[data-pay]');
      if (p) { B.flow.pay = p.dataset.pay; B.refresh(); }
    });
    page.querySelector('#payBtn').addEventListener('click', () => {
      const slot = B.flow.slot;
      const fee = B.surchargeFor(Math.round((slot.t - Date.now()) / 60000));
      if (fee === null) { B.toast(B.t('unavailable'), 'alert'); return B.back(); }
      const pr = B.priceCart(B.state.cart, { surcharge: fee });
      const apple = (B.flow.pay || 'apple') === 'apple';
      const sh = B.sheet(`
        <div class="row" style="justify-content:space-between"><b style="font-size:20px">${apple ? ' Pay' : B.flow.pay === 'visa' ? 'VISA •• 4242' : 'Satispay'}</b><button class="link" data-act="closeSheet">${B.t('cancel')}</button></div>
        <div style="margin-top:10px">
          <div class="ap-row"><span>${B.state.lang === 'it' ? 'Carta' : 'Card'}</span><span>VISA •••• 4242</span></div>
          <div class="ap-row"><span>${B.state.lang === 'it' ? 'Esercente' : 'Merchant'}</span><span>BINARIO Milano Centrale</span></div>
          <div class="ap-row"><span>${B.t('total')}</span><b>${B.eur(pr.total)}</b></div>
        </div>
        <div class="ap-done" id="apState"><div class="ap-spin"></div><span>${B.t('paying')}</span></div>`, null, { cls: 'apple-sheet', locked: true });
      setTimeout(() => {
        const st = sh.querySelector('#apState');
        if (st) st.innerHTML = `<div class="ap-ok">${B.icon('check')}</div><span>${B.t('paid')}</span>`;
      }, 1300);
      setTimeout(() => {
        const { order, justUnlocked } = B.placeOrder({ type: B.flow.exp, pickupAt: slot.t, train: B.flow.train, surcharge: fee });
        B.flow.slot = null;
        B.flow.justUnlocked = justUnlocked;
        B.closeSheet(true);
        B.nav.stack = [{ name: 'home', params: {} }];
        B.go('confirm', { id: order.id, fresh: true }, 'up');
      }, 2100);
    });
  },
};

/* ---------- mini map (location slide 3) ---------- */
B.miniMap = () => `
  <div class="mini-map">
    <svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice">
      <rect width="360" height="170" fill="#e4e9ef"/>
      <rect x="20" y="8" width="320" height="62" rx="8" fill="#fff" stroke="#9cc28a" stroke-width="2"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${34 + i * 25.5}" y="16" width="6" height="44" rx="2" fill="#c3cbd6"/><text x="${37 + i * 25.5}" y="66" font-size="6.5" text-anchor="middle" fill="#2e4636" font-weight="700">${13 + i}</text>`).join('')}
      <text x="300" y="86" font-size="9" fill="#2e4636" font-weight="800">13–24</text>
      <rect x="20" y="92" width="320" height="22" rx="4" fill="#b8c4d2"/>
      <text x="150" y="107" font-size="10" fill="#2e4636" font-weight="800">GATE E ↑</text>
      <rect x="60" y="122" width="60" height="40" rx="4" fill="#b8c4d2"/><rect x="250" y="122" width="80" height="40" rx="4" fill="#b8c4d2"/>
      <rect x="182" y="118" width="54" height="40" rx="8" fill="#2e4636"/>
      <text x="209" y="142" font-size="8.5" fill="#f1ebdc" text-anchor="middle" font-weight="800">BINARIO</text>
      <circle cx="209" cy="118" r="9" fill="#7fbf4a" stroke="#fff" stroke-width="2.5"><animate attributeName="r" values="8;10;8" dur="1.6s" repeatCount="indefinite"/></circle>
    </svg>
  </div>`;

/* ---------- CONFIRMATION ---------- */
B.screens.confirm = {
  hideTabs: true, dark: true, tabOf: 'orders',
  render({ id }) {
    const o = B.state.orders.find((x) => x.id === id);
    if (!o) return B.header('—');
    const st = B.orderStatus(o);
    const lk = o.type === 'locker';
    const steps = lk ? ['stPrep', 'stReady', 'stDone'] : ['stPrep', 'stLoungeReady', 'stDone'];
    const idx = st === 'prep' ? 0 : st === 'ready' ? 1 : 2;
    return `
    <div class="conf">
      <div class="row" style="width:100%;justify-content:space-between">
        <button class="nav-btn" data-act="confClose" aria-label="close">${B.icon('x')}</button>
        <span class="pill" style="background:rgba(255,255,255,.1);color:var(--cream)">${B.t('orderNo')} ${o.id}</span>
      </div>
      <div class="tick">${B.icon('check')}</div>
      <h1>${lk ? B.t('confirmed') : B.t('loungeConfirmed')}</h1>
      <p>${lk ? B.t('readyFor') : B.t('loungeScan')}</p>
      <div class="qr-box">${B.qr(o.id + o.pickupAt, 176)}</div>
      ${lk ? o.lockers.map((l) => `
        <div class="locker-pill ${l.temp}">${B.icon(l.temp === 'hot' ? 'locker' : 'snow')}<div><small>${B.t('yourLocker')} · ${l.temp === 'hot' ? B.t('hotSec') : B.t('coldSec')}</small><b>#${l.code}</b></div></div>`).join('')
        : `<div class="locker-pill">${B.icon('sofa')}<div><small>BINARIO Lounge · Gate E</small><b style="font-size:18px">${B.t('loungeEntryQR')}</b></div></div>`}
      <div class="conf-meta">
        <div>${B.icon('clock')}${lk ? B.t('pickupAt') : B.t('diningAt')} <b>${B.hhmm(o.pickupAt)}</b></div>
        ${o.train ? `<div>${B.icon('train')}${B.t('trainDep')} <b>${o.train.label || ''}</b> · ${o.train.no} → ${o.train.dest}</div>` : ''}
        ${!lk ? `<div style="font-size:13px;color:var(--sage-2)">${B.icon('info')}${B.t('collectWindow')}</div>` : ''}
      </div>
      <div class="status-track">
        ${steps.map((k, i) => `<div class="st ${i <= idx ? 'on' : ''} ${i === idx ? 'now' : ''}"><i>${i < idx || idx === 2 ? B.icon('check') : ''}</i>${B.t(k)}</div>`).join('')}
      </div>
      ${st !== 'done' ? `<div class="countdown" id="cd"></div>` : `<div class="countdown"><b>${B.t('enjoy')}</b></div>`}
      <div class="actions">
        ${st !== 'done' ? `<button class="btn cream" data-act="${lk ? 'simScan' : 'simEntry'}" data-id="${o.id}">${B.icon('qr')} ${lk ? B.t('simulateScan') : B.t('simulateEntry')}</button>` : ''}
        <button class="btn ghost" data-act="orderDetail" data-id="${o.id}">${B.t('viewDetails')}</button>
      </div>
      <div style="width:100%;margin-top:22px;text-align:left">
        <p style="font-weight:700;margin-bottom:8px">${B.icon('pin')} ${B.t('findUs')}</p>
        ${B.miniMap()}
        <p style="font-size:12px;color:var(--sage-2);margin-top:8px">${B.t('findUsSub')}</p>
      </div>
    </div>`;
  },
  mount(page, { id, fresh }) {
    const o = B.state.orders.find((x) => x.id === id);
    if (!o) return;
    const cd = page.querySelector('#cd');
    const tick = () => {
      if (!page.isConnected) return clearInterval(iv);
      if (!cd) return;
      const m = Math.max(0, Math.round((o.pickupAt - Date.now()) / 60000));
      cd.innerHTML = m > 0 ? `${B.t('countdown')} <b>${m} ${B.t('min')}</b>` : `<b>${o.type === 'locker' ? B.t('stReady') : B.t('stLoungeReady')}</b>`;
    };
    const iv = setInterval(tick, 15000); tick();
    if (fresh) {
      page._entry.params.fresh = false;
      setTimeout(() => B.notify(B.state.lang === 'it' ? 'Ordine ricevuto 👩‍🍳' : 'Order received 👩‍🍳',
        B.state.lang === 'it' ? `La cucina sta preparando il tuo pasto per le ${B.hhmm(o.pickupAt)}.` : `The kitchen is preparing your meal for ${B.hhmm(o.pickupAt)}.`), 1400);
      if (B.flow.justUnlocked) { B.flow.justUnlocked = false; setTimeout(B.showCardUnlock, 5200); }
    }
  },
};
B.act.confClose = () => B.home();

B.act.simScan = (el) => {
  const o = B.state.orders.find((x) => x.id === el.dataset.id);
  const mine = o.lockers[0];
  const food = B.prod(o.items.find((i) => B.prod(i.pid).img)?.pid || 'm08');
  const cells = ['B09', 'B10', 'B11', 'B12', 'B13', 'B14'].map((c, i) => (i === 3 ? mine.code : c));
  const sh = B.sheet(`
    <h2 class="center">${B.t('yourLocker')} #${mine.code}</h2><p class="center">${B.t('scanToOpen')}</p>
    <div class="locker-anim" id="la">
      ${cells.map((c, i) => `<div class="cell ${i === 3 ? 'me' : ''}">${i === 3 ? `<img src="${B.img(food.img)}" alt="">` : ''}<span class="led"></span><div class="door">${c}</div></div>`).join('')}
    </div>
    <div class="ap-done" id="lst"><div class="ap-spin" style="border-top-color:var(--forest)"></div><span>${B.state.lang === 'it' ? 'Verifica QR…' : 'Verifying QR…'}</span></div>`, null, { locked: true });
  setTimeout(() => sh.querySelector('#la').classList.add('open'), 1100);
  setTimeout(() => {
    sh.querySelector('#lst').innerHTML = `<div class="ap-ok" style="border-color:var(--forest);color:var(--forest)">${B.icon('check')}</div><b style="font-size:18px">${B.t('lockerOpen')}</b><span class="muted">${B.t('enjoy')}</span>
      <button class="btn" style="margin-top:8px" data-act="scanDone">${B.t('close')}</button>`;
    o.collected = true; B.save();
  }, 2200);
};
B.act.scanDone = () => { B.closeSheet(); B.refresh(); };
B.act.simEntry = (el) => {
  const o = B.state.orders.find((x) => x.id === el.dataset.id);
  B.sheet(`
    <img src="${B.img('lounge')}" alt="" style="width:100%;height:170px;object-fit:cover;border-radius:18px">
    <h2 style="margin-top:16px">${B.t('welcomeLounge')}</h2>
    <p>${B.t('collectWindow')}</p>
    <div class="card" style="margin-top:14px">
      <div class="opt"><span class="ic-btn">${B.icon('clock')}</span><b class="grow">${B.t('diningAt')} ${B.hhmm(o.pickupAt)}</b></div>
      <div class="opt"><span class="ic-btn">${B.icon('wifi')}</span><small class="grow" style="font-size:13px">${B.t('wifi')}</small></div>
    </div>
    <button class="btn" style="margin-top:16px" data-act="entryDone" data-id="${o.id}">${B.t('close')}</button>`);
};
B.act.entryDone = (el) => {
  const o = B.state.orders.find((x) => x.id === el.dataset.id);
  if (o) { o.collected = true; B.save(); }
  B.closeSheet(); B.refresh();
};

B.act.orderDetail = (el) => {
  const o = B.state.orders.find((x) => x.id === el.dataset.id);
  B.sheet(`<h2>${B.t('orderNo')} ${o.id}</h2>
    <p>${B.t('placedAt')} ${new Date(o.createdAt).toLocaleString(B.state.lang, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${o.type === 'locker' ? B.t('locker') : B.t('lounge')}</p>
    <div class="card" style="margin-top:14px">${o.items.map((i) => lineHTML(i, false)).join('')}</div>
    <div class="card sum" style="margin-top:12px">
      ${o.surcharge ? `<div class="r fee"><span>⚡ ${B.t('expressFee')}</span><span>+${B.eur(o.surcharge)}</span></div>` : ''}
      <div class="r tot"><span>${B.t('total')}</span><span>${B.eur(o.total)}</span></div>
      <div class="r" style="color:#8a6a2c;font-weight:700"><span>Journey Club</span><span>+${o.points} ${B.t('points')}</span></div>
    </div>
    <button class="btn" style="margin-top:16px" data-act="reorder" data-id="${o.id}">${B.icon('refresh')} ${B.t('reorderBtn')}</button>`);
};
B.act.reorder = (el) => {
  const o = B.state.orders.find((x) => x.id === el.dataset.id);
  for (const i of o.items) B.addToCart(i.pid, { qty: i.qty, extras: i.extras, removed: i.removed, swap: i.swap });
  B.flow.exp = o.type;
  B.closeSheet();
  B.toast(B.t('added'), 'refresh');
  B.go('cart');
};

/* ---------- ORDERS TAB ---------- */
B.screens.orders = {
  cartBar: true,
  render() {
    const os = B.state.orders;
    const active = os.filter((o) => !o.collected);
    const hist = os.filter((o) => o.collected);
    const card = (o) => {
      const st = B.orderStatus(o);
      const thumbs = o.items.slice(0, 4).map((i) => B.thumb(B.prod(i.pid))).join('');
      return `
      <button class="card order-card press" data-${st === 'done' ? 'act="orderDetail"' : 'go="confirm"'} data-id="${o.id}">
        <div class="row">
          <div class="imgs">${thumbs}</div>
          <div class="grow">
            <b style="font-size:14.5px">${o.type === 'locker' ? B.icon('locker', 'sm') : ''} ${o.type === 'locker' ? (o.lockers[0] ? 'Locker #' + o.lockers[0].code : B.t('locker')) : B.t('lounge')}</b>
            <small class="muted" style="display:block">${new Date(o.pickupAt).toLocaleDateString(B.state.lang, { day: 'numeric', month: 'short' })} · ${B.hhmm(o.pickupAt)} · ${B.eur(o.total)}</small>
          </div>
          <span class="pill ${st === 'done' ? '' : st === 'ready' ? 'gold' : 'dark'}">${B.t(st === 'done' ? 'stDone' : st === 'ready' ? (o.type === 'locker' ? 'stReady' : 'stLoungeReady') : 'stPrep')}</span>
        </div>
        ${st === 'done' ? `<div class="row" style="margin-top:10px;justify-content:flex-end"><span class="link" data-act="reorder" data-id="${o.id}">${B.t('reorderBtn')} →</span></div>` : ''}
      </button>`;
    };
    return `
    <div class="page-title"><h1>${B.t('ordersTitle')}</h1><p>Milano Centrale · Gate E</p></div>
    ${!os.length ? `<div class="empty"><div class="e-ic">${B.icon('bag')}</div><h3>${B.t('noOrders')}</h3><p>${B.t('noOrdersSub')}</p><button class="btn" data-tab="menu">${B.t('goMenu')}</button></div>` : ''}
    ${active.length ? `<div class="sec"><div class="sec-h"><h2>${B.t('active')}</h2></div>${active.map(card).join('')}</div>` : ''}
    ${hist.length ? `<div class="sec"><div class="sec-h"><h2>${B.t('history')}</h2></div>${hist.map(card).join('')}</div>` : ''}`;
  },
};
