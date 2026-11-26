/* BINARIO – boot, onboarding, global event delegation */
(function () {
  document.documentElement.lang = B.state.lang;

  // Global taps: closest actionable element wins
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-back],[data-tab],[data-go],[data-act]');
    if (!el) return;
    if (el.hasAttribute('data-back')) return B.back();
    if (el.dataset.act) { const f = B.act[el.dataset.act]; if (f) f(el, e); return; }
    if (el.dataset.tab) { B.closeSheet(); return B.tab(el.dataset.tab); }
    if (el.dataset.go) { B.closeSheet(); const { go, ...params } = el.dataset; return B.go(go, params); }
  });

  // Edge-swipe back (iOS feel in standalone mode)
  let sx = null, sy = 0;
  document.addEventListener('touchstart', (e) => { const t = e.touches[0]; sx = t.clientX < 24 ? t.clientX : null; sy = t.clientY; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (sx == null) return;
    const t = e.changedTouches[0];
    if (t.clientX - sx > 80 && Math.abs(t.clientY - sy) < 60 && B.nav.stack.length > 1 && !document.querySelector('.sheet-ov')) B.back();
    sx = null;
  });

  // Tab bar
  const tabs = [['home', 'home'], ['menu', 'menu'], ['orders', 'bag'], ['club', 'leaf'], ['profile', 'user']];
  document.getElementById('tabbar').innerHTML = tabs
    .map(([id, ic]) => `<button data-tab="${id}">${B.icon(ic)}<span></span>${id === 'orders' ? '<i class="dot"></i>' : ''}</button>`).join('');

  // Deep link from the meal-box QR: ?quiz
  const qs = new URLSearchParams(location.search);
  B.nav.stack = [{ name: 'home', params: {} }];
  B.go('home', {}, 'none');
  B.nav.stack = [{ name: 'home', params: {} }];
  if (qs.has('quiz')) B.go('quiz', {}, 'none');

  // Splash → onboarding (first run only)
  const splash = document.getElementById('splash');
  setTimeout(() => {
    splash.classList.add('hide');
    setTimeout(() => splash.remove(), 700);
    if (!B.state.onboarded) onboarding();
  }, 1100);

  function onboarding() {
    const slides = [
      { img: 'logo-light', t: 'onb1t', s: 'onb1s', logo: true },
      { img: 'lockers', t: 'onb2t', s: 'onb2s' },
      { img: 'lounge', t: 'onb3t', s: 'onb3s' },
    ];
    const ov = document.createElement('div');
    ov.className = 'onb';
    const draw = () => {
      ov.innerHTML = `
        <button class="skip" data-onb="done">${B.t('skip')}</button>
        <div class="slides">${slides.map((s) => `
          <div class="sl">
            <div class="ph ${s.logo ? 'logo-ph' : ''}"><img src="img/${s.img}.${s.logo ? 'png' : 'webp'}" alt=""></div>
            <h1>${B.t(s.t)}</h1><p>${B.t(s.s)}</p>
          </div>`).join('')}</div>
        <div class="dots">${slides.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
        <div class="row" style="gap:10px">
          <div class="toggle" style="margin:0;background:rgba(255,255,255,.12)"><button class="${B.state.lang === 'it' ? 'on' : ''}" data-l="it" style="color:var(--cream)">IT</button><button class="${B.state.lang === 'en' ? 'on' : ''}" data-l="en" style="color:var(--cream)">EN</button></div>
          <button class="btn cream" data-onb="next" style="flex:1">${B.t('continue')}</button>
        </div>`;
      const sl = ov.querySelector('.slides');
      sl.addEventListener('scroll', () => {
        const i = Math.round(sl.scrollLeft / sl.clientWidth);
        ov.querySelectorAll('.dots i').forEach((d, k) => d.classList.toggle('on', k === i));
        ov.querySelector('[data-onb="next"]').textContent = i === slides.length - 1 ? B.t('start') : B.t('continue');
      }, { passive: true });
    };
    draw();
    ov.addEventListener('click', (e) => {
      const l = e.target.closest('[data-l]');
      if (l) { B.state.lang = l.dataset.l; B.save(); document.documentElement.lang = B.state.lang; draw(); B.refresh(); return; }
      const b = e.target.closest('[data-onb]');
      if (!b) return;
      const sl = ov.querySelector('.slides');
      const i = Math.round(sl.scrollLeft / sl.clientWidth);
      if (b.dataset.onb === 'next' && i < slides.length - 1) return sl.scrollTo({ left: (i + 1) * sl.clientWidth, behavior: 'smooth' });
      B.state.onboarded = true; B.save();
      ov.style.opacity = '0';
      setTimeout(() => ov.remove(), 400);
    });
    document.getElementById('app').appendChild(ov);
  }

  // Keep order statuses fresh while the app is open
  setInterval(() => {
    const top = B.nav.stack[B.nav.stack.length - 1];
    if (['orders', 'home'].includes(top.name) && !document.querySelector('.sheet-ov')) B.renderTabLabels();
  }, 30000);

  // Offline support
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
