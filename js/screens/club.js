/* Journey Club (slides 17-18), BINARIO Card (19, 37), Quiz (21, 32) */

function ring(pct, size = 64, stroke = 6, color = '#c6d0b0', track = 'rgba(255,255,255,.15)') {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return `<svg viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}" style="transition:stroke-dashoffset 1s"/></svg>`;
}

B.screens.club = {
  cartBar: false,
  render() {
    const s = B.state;
    const nr = B.nextReward();
    const pct = Math.min(100, (s.points / nr.pts) * 100);
    const cardPct = Math.min(100, (s.spend / B.CARD_THRESHOLD) * 100);
    return `
    ${B.header(B.t('journeyClub').toUpperCase(), { noBack: true, cls: 'light' })}
    <div class="club-hero rise">
      <h1>${B.t('clubTitle')}</h1>
      <p>${B.t('clubSub')}</p>
      <div class="pts-card">
        <div class="row">
          <div class="ring">${ring(pct)}<div class="lf">${B.logoMark(true)}</div></div>
          <div class="grow"><div class="pts-big" id="ptsBig">${s.points}</div><small>${B.t('points')} · 1 pt = €1</small></div>
          <div style="text-align:right"><div style="font-size:22px;font-weight:800;font-family:var(--display)">${nr.pts}</div><small>${B.t('nextReward')}</small></div>
        </div>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <div class="bar-l" style="color:var(--sage-2)"><span>${B.L(nr.name)}</span><span>${s.points >= nr.pts ? B.t('allUnlocked') + ' ✓' : B.t('missing', { x: nr.pts - s.points })}</span></div>
      </div>
    </div>

    <div class="sec" style="padding-top:4px">
      <button class="card card-promo press" data-go="bcard">
        <img src="${B.img('binario-card')}" alt="">
        <div class="grow">
          <b>${B.t('cardTitle')} ${s.cardUnlocked ? '✓' : ''}</b>
          <small>${s.cardUnlocked ? B.t('member') + ' · ' + B.t('explore') : `${B.eur(s.spend)} / ${B.eur(B.CARD_THRESHOLD)} · ${Math.round(cardPct)}% ${B.t('reached')}`}</small>
          ${s.cardUnlocked ? '' : `<div class="bar gold"><i style="width:${cardPct}%"></i></div>`}
        </div>
        ${B.icon('right')}
      </button>
    </div>

    <div class="sec">
      <div class="sec-h"><h2>${B.t('howWorks')}</h2></div>
      <div class="card" style="padding:8px 16px">
        <div class="steps">
          <div class="step"><span class="n">1</span><div><b>${B.t('hw1')}</b><small>${B.t('hw1s')}</small></div></div>
          <div class="step"><span class="n">2</span><div><b>${B.t('hw2')}</b><small>${B.t('hw2s')}</small></div></div>
          <div class="step"><span class="n">3</span><div><b>${B.t('hw3')}</b><small>${B.t('hw3s')}</small></div></div>
        </div>
      </div>
    </div>

    <div class="sec">
      <div class="sec-h"><h2>${B.t('rewards')}</h2><span class="pill">${B.icon('coins')} ${s.points}</span></div>
      <div class="hscroll">
        ${B.REWARDS.map((r) => {
          const ok = s.points >= r.pts;
          return `<button class="card reward press ${ok ? '' : 'locked'}" data-act="redeem" data-id="${r.id}">
            <img src="${B.img(r.img)}" alt="" loading="lazy">
            <div class="rb"><span class="pts">${r.pts} ${B.t('points').toUpperCase()}</span><b>${B.L(r.name)}</b>
            <small>${ok ? `<span style="color:var(--forest);font-weight:800">${B.t('redeem')} →</span>` : B.t('missing', { x: r.pts - s.points })}</small></div>
          </button>`;
        }).join('')}
      </div>
    </div>

    ${s.vouchers.length ? `
    <div class="sec">
      <div class="sec-h"><h2>${B.t('myRewards')}</h2></div>
      ${s.vouchers.map((v) => { const r = B.REWARDS.find((x) => x.id === v.rid); return `
        <button class="card voucher press" data-act="showVoucher" data-id="${v.id}">
          <img src="${B.img(r.img)}" alt=""><div class="grow"><b>${B.L(r.name)}</b><small class="muted" style="display:block;font-size:12px">${v.used ? B.t('stDone') : B.t('showCounter')}</small></div>${B.icon('qr')}
        </button>`; }).join('')}
    </div>` : ''}

    <div class="sec">
      <button class="card quiz-promo press" data-go="quiz">
        <img src="${B.img('quiz-box')}" alt="">
        <div class="grow"><h4>${B.t('quizT')}</h4><small>${B.t('quizS')}</small><span class="pill" style="margin-top:8px">${B.icon('play')} ${B.t('play')} · +50</span></div>
      </button>
    </div>

    <div class="sec">
      <div class="card" style="padding:16px">
        <div class="row"><span class="ic-btn dark">${B.icon('share')}</span><div class="grow"><b>${B.t('invite')}</b><small class="muted" style="display:block;font-size:12.5px">${B.t('inviteSub')}</small></div></div>
        <button class="btn sage" style="margin-top:12px" data-act="share">${B.t('share')}</button>
      </div>
    </div>`;
  },
};

B.act.redeem = (el) => {
  const r = B.REWARDS.find((x) => x.id === el.dataset.id);
  const ok = B.state.points >= r.pts;
  B.sheet(`
    <img src="${B.img(r.img)}" alt="" style="width:100%;height:190px;object-fit:cover;border-radius:18px">
    <div class="row" style="margin-top:16px"><h2 class="grow">${B.L(r.name)}</h2><span class="pill dark">${r.pts} pt</span></div>
    <p>${B.L(r.desc)}</p>
    ${ok ? `<p style="margin-top:14px;font-weight:600;color:var(--ink)">${B.t('confirmRedeem', { r: B.L(r.name), p: r.pts })}</p>
      <div class="row" style="margin-top:14px"><button class="btn sage" data-act="closeSheet">${B.t('cancel')}</button><button class="btn" data-act="doRedeem" data-id="${r.id}">${B.t('redeem')}</button></div>`
      : `<div class="warn-box">${B.icon('coins')}${B.t('missing', { x: r.pts - B.state.points })}</div>`}`);
};
B.act.doRedeem = (el) => {
  const r = B.REWARDS.find((x) => x.id === el.dataset.id);
  if (B.state.points < r.pts) return;
  B.state.points -= r.pts;
  const v = { id: B.uid(), rid: r.id, at: Date.now(), used: false };
  B.state.vouchers.unshift(v);
  B.save();
  B.closeSheet(true);
  B.confetti();
  B.refresh();
  setTimeout(() => B.act.showVoucher({ dataset: { id: v.id } }, true), 300);
};
B.act.showVoucher = (el, fresh) => {
  const v = B.state.vouchers.find((x) => x.id === el.dataset.id);
  const r = B.REWARDS.find((x) => x.id === v.rid);
  B.sheet(`
    ${fresh ? `<h2 class="center">${B.t('redeemed')} 🎉</h2>` : `<h2 class="center">${B.L(r.name)}</h2>`}
    <p class="center">${r.id === 'lounge' ? B.t('loungeScan') : B.t('showCounter')}</p>
    <div style="display:grid;place-items:center;margin-top:16px"><div class="qr-box" style="margin:0">${B.qr(v.id, 190)}</div></div>
    <p class="center muted" style="margin-top:12px;font-size:12px">${B.L(r.name)} · ${r.pts} pt · #${v.id.toUpperCase()}</p>
    <button class="btn" style="margin-top:16px" data-act="closeSheet">${B.t('close')}</button>`);
};
B.act.share = async () => {
  const url = location.origin + location.pathname + '?ref=ELENA50';
  const text = B.state.lang === 'it' ? 'Mangia bene in stazione con BINARIO! Usa il mio invito:' : 'Eat well at the station with BINARIO! Use my invite:';
  try {
    if (navigator.share) await navigator.share({ title: 'BINARIO', text, url });
    else { await navigator.clipboard.writeText(text + ' ' + url); B.toast(B.t('copied')); }
  } catch (e) { /* user cancelled */ }
};

/* ---------- BINARIO CARD ---------- */
B.cardVisual = (locked) => `
  <div class="bcard ${locked ? 'locked' : ''}">
    ${B.logoMark(true, 'mk')}
    <img class="tracks" src="img/mark-light.png" alt="">
    <div class="t1">BINARIO CARD</div>
    <div class="t2">PREMIUM MEMBER</div>
    <div class="t3">${(B.state.user.name + ' ' + B.state.user.surname).toUpperCase()}</div>
  </div>`;

B.screens.bcard = {
  hideTabs: true,
  render() {
    const s = B.state;
    const pct = Math.min(1, s.spend / B.CARD_THRESHOLD);
    const arcLen = Math.PI * 100;
    const benefits = [['card', 'b1', 'b1s'], ['star', 'b2', 'b2s'], ['sofa', 'b3', 'b3s'], ['zap', 'b4', 'b4s']];
    const freeLeft = 2 - s.loungeFreeUsed;
    return `${B.header(B.t('cardTitle'), { cls: 'light' })}
    <div class="sec rise" style="text-align:center">
      <h2 style="font-size:19px">${B.t('cardProg')}</h2>
      <div class="gauge-wrap">
        <svg viewBox="0 0 240 140">
          <path d="M20 125 A100 100 0 0 1 220 125" fill="none" stroke="var(--sage-3)" stroke-width="16" stroke-linecap="round"/>
          <path d="M20 125 A100 100 0 0 1 220 125" fill="none" stroke="url(#gg)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${arcLen}" stroke-dashoffset="${arcLen * (1 - pct)}" style="transition:stroke-dashoffset 1.2s"/>
          <defs><linearGradient id="gg"><stop offset="0" stop-color="#7f9a5b"/><stop offset="1" stop-color="#4f7a3a"/></linearGradient></defs>
        </svg>
        <div class="gauge-val"><b>${B.eur(Math.min(s.spend, 9999))}</b><small>/ ${B.eur(B.CARD_THRESHOLD)}</small></div>
      </div>
      <span class="pill" style="margin-top:6px">${Math.round(pct * 100)}% ${B.t('reached')}</span>
      ${B.cardVisual(!s.cardUnlocked)}
      ${s.cardUnlocked
        ? `<h2 style="margin-top:26px;font-size:24px;font-weight:900;color:var(--forest)">${B.t('unlocked').toUpperCase()}</h2><p class="muted" style="margin-top:4px">${B.t('welcomePremium')}</p>`
        : `<p class="muted" style="margin-top:26px;font-size:13.5px;line-height:1.45">${B.t('cardHow')}</p>`}
    </div>
    ${s.cardUnlocked ? `
    <div class="sec">
      <div class="card" style="padding:16px">
        <div class="row"><span class="ic-btn dark">${B.icon('sofa')}</span><div class="grow"><b>${B.t('freeEntries')}</b><small class="muted" style="display:block">${freeLeft} / 2</small></div>
        <button class="btn sm" data-act="useEntry" ${freeLeft <= 0 ? 'disabled' : ''}>${B.t('useEntry')}</button></div>
      </div>
    </div>` : ''}
    <div class="sec">
      <div class="sec-h"><h2>${B.state.lang === 'it' ? 'Vantaggi esclusivi' : 'Exclusive member benefits'}</h2></div>
      <div class="card">${benefits.map(([i, t, d]) => `<div class="benefit"><span class="b-ic">${B.icon(i)}</span><div><b>${B.t(t)}</b><small>${B.t(d)}</small></div></div>`).join('')}</div>
    </div>`;
  },
};
B.act.useEntry = () => {
  if (B.state.loungeFreeUsed >= 2) return;
  B.state.loungeFreeUsed += 1; B.save();
  B.refresh();
  B.sheet(`<h2 class="center">${B.t('loungeEntryQR')}</h2><p class="center">${B.t('loungeScan')}</p>
    <div style="display:grid;place-items:center;margin-top:16px"><div class="qr-box" style="margin:0">${B.qr('free' + Date.now(), 190)}</div></div>
    <button class="btn" style="margin-top:18px" data-act="closeSheet">${B.t('close')}</button>`);
};

B.showCardUnlock = () => {
  const ov = document.createElement('div');
  ov.className = 'unlock-ov';
  ov.innerHTML = `<div class="unlock-box">
    <span class="pill">€${B.CARD_THRESHOLD} / €${B.CARD_THRESHOLD} · 100% ${B.t('reached')}</span>
    ${B.cardVisual(false)}
    <h2>${B.t('unlocked')}</h2>
    <p>${B.t('welcomePremium')}</p>
    <button class="btn" data-act="unlockGo">${B.t('explore')} →</button>
  </div>`;
  document.getElementById('app').appendChild(ov);
  B.confetti();
};
B.act.unlockGo = () => {
  document.querySelectorAll('.unlock-ov').forEach((o) => o.remove());
  B.nav.stack = [{ name: 'club', params: {} }];
  B.go('bcard');
};

/* ---------- QUIZ ---------- */
B.screens.quiz = {
  hideTabs: true,
  render() {
    return `${B.header(B.t('quizT'), { cls: 'light' })}<div class="quiz-wrap" id="qz"></div>`;
  },
  mount(page) {
    const host = page.querySelector('#qz');
    let i = -1, score = 0, answered = false;
    const intro = () => {
      host.innerHTML = `
        <img src="${B.img('quiz-box')}" alt="" style="width:100%;height:220px;object-fit:cover;border-radius:22px">
        <h2 style="margin-top:18px;font-size:26px;font-family:Georgia,serif;font-weight:400;font-style:italic;color:var(--forest)">“${B.t('quizT')} Scan me.”</h2>
        <p class="muted" style="margin-top:8px;line-height:1.45">${B.t('quizS')}</p>
        <div class="row" style="margin-top:14px;gap:8px"><span class="pill">${B.icon('chat')} ${B.QUIZ.length} ${B.state.lang === 'it' ? 'domande' : 'questions'}</span><span class="pill gold">${B.icon('coins')} +50 ${B.t('points')}</span></div>
        <button class="btn" style="margin-top:22px" id="qStart">${B.t('play')}</button>`;
      host.querySelector('#qStart').onclick = () => { i = 0; q(); };
    };
    const q = () => {
      answered = false;
      const item = B.QUIZ[i];
      host.innerHTML = `
        <div class="quiz-prog">${B.QUIZ.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>
        <small class="muted" style="font-weight:700;letter-spacing:.06em">${B.t('question').toUpperCase()} ${i + 1}/${B.QUIZ.length}</small>
        <h2 class="quiz-q" style="margin-top:6px">${B.L(item.q)}</h2>
        <div style="margin-top:14px">${item.a.map((a, k) => `<button class="ans" data-k="${k}"><span>${B.L(a)}</span></button>`).join('')}</div>
        <div id="fb"></div>`;
      host.querySelectorAll('.ans').forEach((b) => b.onclick = () => {
        if (answered) return;
        answered = true;
        const k = +b.dataset.k, ok = k === item.ok;
        if (ok) score++;
        host.querySelectorAll('.ans').forEach((x) => {
          const kk = +x.dataset.k;
          if (kk === item.ok) { x.classList.add('ok'); x.insertAdjacentHTML('beforeend', B.icon('check')); }
          else if (kk === k) { x.classList.add('no'); x.insertAdjacentHTML('beforeend', B.icon('x')); }
        });
        host.querySelector('#fb').innerHTML = `
          <div class="quiz-fb">${B.icon(ok ? 'leaf' : 'info')}<div><b>${ok ? B.t('correct') : B.t('wrong')}</b><small>${B.L(item.why)}</small></div></div>
          <button class="btn" style="margin-top:16px" id="qNext">${i < B.QUIZ.length - 1 ? B.t('next') + ' →' : B.t('finish')}</button>`;
        host.querySelector('#qNext').onclick = () => { i++; i < B.QUIZ.length ? q() : end(); };
      });
    };
    const end = () => {
      const pts = score >= 3 ? 50 : score * 10;
      B.state.points += pts; B.save();
      host.innerHTML = `
        <div class="center" style="padding-top:10px">
          <h2 style="font-size:26px;font-weight:800">${B.t('quizDone')}</h2>
          <div class="score-ring" style="--p:${(score / B.QUIZ.length) * 100}%"><div>${score}/${B.QUIZ.length}</div></div>
          <p class="muted">${B.t('score')}</p>
          <div class="ok-box" style="justify-content:center;background:#f3e8cf;color:#8a6a2c;font-size:16px">${B.icon('coins')} +${pts} ${B.t('earned')}</div>
        </div>
        <div class="card" style="padding:16px;margin-top:18px">
          <div class="row"><span class="ic-btn dark">${B.icon('share')}</span><div class="grow"><b>${B.t('invite')}</b><small class="muted" style="display:block;font-size:12.5px">${B.t('inviteSub')}</small></div></div>
          <button class="btn sage" style="margin-top:12px" data-act="share">${B.t('share')}</button>
        </div>
        <button class="btn" style="margin-top:14px" data-act="quizBack">${B.t('journeyClub')}</button>`;
      if (pts) B.confetti();
    };
    intro();
  },
};
B.act.quizBack = () => B.tab('club');
