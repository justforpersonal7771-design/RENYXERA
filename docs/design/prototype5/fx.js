/* Design-specific effects, switched on per design through window.RX.fx = ['countup','tilt','confetti','tick','typewriter','xp','canvas']. */
(function () {
  const RX = window.RX || {}, fx = RX.fx || [], has = (k) => fx.includes(k);
  const state = { seen: {}, plan: 0, ok: false, res: false, dragInit: false };
  /* confetti */
  let cv, cx, parts = [], raf;
  function confetti(n = 70) {
    if (!cv) { cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:200;width:100%;height:100%'; document.body.appendChild(cv); cx = cv.getContext('2d'); }
    cv.width = innerWidth; cv.height = innerHeight;
    const cols = RX.confetti || ['#ff8fb8', '#ffd23f', '#59e0b0', '#4f6bff'];
    for (let i = 0; i < n; i++) parts.push({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .6, vx: (Math.random() - .5) * 12, vy: -Math.random() * 14 - 4, g: .45, s: RX.px ? 8 : 5 + Math.random() * 6, c: cols[i % cols.length], r: Math.random() * 6, vr: (Math.random() - .5) * .3, life: 90 + Math.random() * 40 });
    cancelAnimationFrame(raf); const step = () => { cx.clearRect(0, 0, cv.width, cv.height); parts = parts.filter((p) => p.life-- > 0 && p.y < innerHeight + 30); parts.forEach((p) => { p.vy += p.g; p.x += p.vx; p.y += p.vy; p.r += p.vr; cx.save(); cx.translate(p.x, p.y); cx.rotate(RX.px ? 0 : p.r); cx.fillStyle = p.c; cx.globalAlpha = Math.min(1, p.life / 30); cx.fillRect(-p.s / 2, -p.s / 2, p.s, RX.px ? p.s : p.s * .6); cx.restore(); }); if (parts.length) raf = requestAnimationFrame(step); else cx.clearRect(0, 0, cv.width, cv.height); }; step();
  }
  window.rxConfetti = confetti;
  /* count-up */
  function countup() {
    document.querySelectorAll('.numd.big,.numd.huge,.kpi .numd,.bigscore,.gv .numd').forEach((el) => {
      const raw = el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild.nodeValue : el.textContent; const m = String(raw).match(/^([^\d]*)(\d[\d,]*\.?\d*)(.*)$/s); if (!m) return;
      const to = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, t0 = performance.now(), dur = 700;
      const tick = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); const v = (to * e).toFixed(dec); const node = el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild : null; const txt = m[1] + v + m[3]; if (node) node.nodeValue = txt; else el.textContent = txt; if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }
  /* typewriter */
  function typewriter() {
    const h = document.querySelector('.hall h2,.slide h2'); if (!h) return; const t = h.textContent; h.textContent = ''; let i = 0; const id = setInterval(() => { h.textContent = t.slice(0, ++i) + (i < t.length ? '▌' : ''); if (i >= t.length) clearInterval(id); }, 28);
  }
  /* tilt */
  if (has('tilt')) document.addEventListener('mousemove', (e) => {
    const c = e.target.closest && e.target.closest('.card,.hall,.subj'); document.querySelectorAll('.tilting').forEach((x) => { if (x !== c) { x.classList.remove('tilting'); x.style.transform = ''; } });
    if (!c || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    c.classList.add('tilting'); c.style.transform = `perspective(900px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-2px)`;
  });
  /* live ticker (cockpit) */
  if (has('tick')) setInterval(() => { const t = document.getElementById('tick'); if (t) t.textContent = 'IST ' + new Date().toLocaleTimeString('en-IN', { hour12: false, timeZone: 'Asia/Kolkata' }); document.querySelectorAll('.up').forEach((u) => { if (Math.random() < .25) { u.classList.add('flash'); setTimeout(() => u.classList.remove('flash'), 500); } }); }, 1000);
  /* canvas: drag cards, pan background */
  function canvas() {
    const wrap = document.getElementById('cv'), inner = document.getElementById('cvin'); if (!wrap || !inner) return;
    S0.px = S0.px || 0; S0.py = S0.py || 0; const apply = () => { inner.style.transform = `translate(${S0.px}px,${S0.py}px) scale(${S0.zoom || 1})`; };
    apply();
    let drag = null;
    wrap.onpointerdown = (e) => {
      if (e.target.closest('button,textarea,input,a,.zoomctl')) return; const n = e.target.closest('.node');
      drag = n ? { n, x: e.clientX, y: e.clientY, l: parseFloat(n.style.left), t: parseFloat(n.style.top), z: n } : { pan: 1, x: e.clientX, y: e.clientY, px: S0.px, py: S0.py };
      if (n) { n.style.zIndex = ++z; n.classList.add('lift'); } wrap.setPointerCapture(e.pointerId);
    };
    wrap.onpointermove = (e) => { if (!drag) return; const k = S0.zoom || 1; if (drag.pan) { S0.px = drag.px + e.clientX - drag.x; S0.py = drag.py + e.clientY - drag.y; apply(); } else { drag.n.style.left = drag.l + (e.clientX - drag.x) / k + 'px'; drag.n.style.top = drag.t + (e.clientY - drag.y) / k + 'px'; } };
    wrap.onpointerup = () => { if (drag && drag.n) drag.n.classList.remove('lift'); drag = null; };
    wrap.onwheel = (e) => { if (!e.ctrlKey) return; e.preventDefault(); S0.zoom = Math.max(.5, Math.min(1.6, (S0.zoom || 1) - e.deltaY * .002)); apply(); const l = document.getElementById('zl'); if (l) l.textContent = Math.round(S0.zoom * 100) + '%'; };
  }
  let z = 10, S0 = {};
  window.RXH = {
    after(S) {
      S0 = S; const key = S.route + '|' + S.sub;
      if (has('countup') && !state.seen[key]) { state.seen[key] = 1; countup(); }
      if (has('typewriter') && !state.seen['t' + key]) { state.seen['t' + key] = 1; typewriter(); }
      if (has('canvas')) canvas();
      if (has('confetti')) {
        const right = !!document.querySelector('.opt.right'); if (right && !state.ok) confetti(); state.ok = right;
        if (S.res && !state.res) { state.res = true; if (S.res.right >= 2) confetti(90); } if (!S.res) state.res = false;
        if (S.mock && S.mock.sc && !state.mock) { state.mock = 1; confetti(50); } if (!S.mock.sc) state.mock = 0;
      }
      if (has('xp')) { const n = S.plan.filter(Boolean).length; if (n > state.plan) { const f = document.createElement('div'); f.className = 'xpfloat'; f.textContent = '+10 XP'; document.body.appendChild(f); setTimeout(() => f.remove(), 1200); } state.plan = n; }
    }
  };
})();
