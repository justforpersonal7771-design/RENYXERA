/* Colour lab: nine palettes (light and dark) for the Swiss Poster base and the Notebook reading areas. Keys: bg paper ink acc accInk hall hallInk desk sticky. */
(function () {
  const P = [
    { n: 'Signal Red', t: 'The current prototype. Poster red on warm paper; urgent and unmistakable.', L: ['#f2f0ea', '#fbfaf6', '#0b0b0b', '#e5301f', '#ffffff', '#0b0b0b', '#f2f0ea', '#e8dcc4', '#fff3a6'], D: ['#0d0d0c', '#1a1917', '#f2f0ea', '#ff5442', '#0b0b0b', '#f2f0ea', '#0b0b0b', '#25222b', '#5a4d12'] },
    { n: 'Cobalt', t: 'Klein-style electric blue on cool paper. Trusted and precise; reads like a textbook cover.', L: ['#f3f3ee', '#fcfcf9', '#0a0a14', '#1f3bff', '#ffffff', '#0a0a14', '#f3f3ee', '#dfe3f2', '#fff3a6'], D: ['#0a0b12', '#14162a', '#eef0ff', '#6f86ff', '#0a0b12', '#eef0ff', '#0a0b12', '#161a33', '#3a3a12'] },
    { n: 'Forest', t: 'Deep green on bone. Calm for long reading; growth and focus.', L: ['#f0eee3', '#fbfaf2', '#0e1a14', '#0f6b4a', '#ffffff', '#0e1a14', '#f0eee3', '#d9e3d0', '#f3f0b0'], D: ['#08110d', '#101c16', '#e8f1ea', '#3fcf95', '#08110d', '#e8f1ea', '#08110d', '#14241c', '#3d4414'] },
    { n: 'Saffron', t: 'India-rooted orange on warm cream. Energetic and friendly; black text on the accent.', L: ['#faf6ea', '#fffdf6', '#14110a', '#ff8a00', '#14110a', '#14110a', '#faf6ea', '#eadfc0', '#ffe08a'], D: ['#110e07', '#1e1a10', '#f7f1e0', '#ffa629', '#110e07', '#f7f1e0', '#110e07', '#2a2314', '#5a4412'] },
    { n: 'Violet', t: 'Vivid violet on lilac-grey. Modern and creative; the most "app-like".', L: ['#f4f2f8', '#fcfbff', '#12101c', '#6a2cff', '#ffffff', '#12101c', '#f4f2f8', '#e2dcf0', '#fff3a6'], D: ['#0c0a14', '#171329', '#f1eeff', '#9a78ff', '#0c0a14', '#f1eeff', '#0c0a14', '#1c1733', '#3d3414'] },
    { n: 'Teal', t: 'Clean teal on mist. Fresh and clinical; good for data screens and analytics.', L: ['#eef3f1', '#fbfdfc', '#0b1c1a', '#0b8f82', '#ffffff', '#0b1c1a', '#eef3f1', '#d4e4e0', '#fff1a8'], D: ['#071311', '#0f1f1d', '#e6f4f1', '#2fd6c4', '#071311', '#e6f4f1', '#071311', '#12282a', '#3b4112'] },
    { n: 'Acid Lime', t: 'Lime on graphite. The loudest and most 2026; use sparingly, text stays dark.', L: ['#eceee9', '#f8f9f5', '#0d0f0c', '#5f8f00', '#ffffff', '#0d0f0c', '#eceee9', '#dfe3d8', '#fff3a6'], D: ['#0a0c09', '#141711', '#eef2e6', '#c8ff00', '#0d0f0c', '#eef2e6', '#0d0f0c', '#181c12', '#3d4a0a'] },
    { n: 'Oxblood', t: 'Burgundy on blush. Serious and premium; feels like a journal.', L: ['#f7efec', '#fffaf8', '#1d0f10', '#b3123f', '#ffffff', '#1d0f10', '#f7efec', '#ead8d2', '#ffe1b3'], D: ['#130809', '#211012', '#f8ece9', '#ff5a7e', '#130809', '#f8ece9', '#130809', '#2a1416', '#4a2e14'] },
    { n: 'Navy & Sky', t: 'Navy with a bright blue accent on sand. Exam-hall seriousness with a friendly spark.', L: ['#f3efe4', '#fffdf6', '#0b2239', '#0a6cff', '#ffffff', '#0b2239', '#f3efe4', '#e2dcc8', '#fff3a6'], D: ['#06121f', '#0d2036', '#e8f1fb', '#4da3ff', '#06121f', '#e8f1fb', '#06121f', '#102a46', '#3b3a12'] },
  ];
  const K = ['bg', 'paper', 'ink', 'acc', 'accInk', 'hall', 'hallInk', 'desk', 'sticky'];
  const mix = (a, p, b) => `color-mix(in srgb, ${a} ${p}%, ${b})`;
  const skin = document.body.dataset.skin;
  let cur = +(localStorage.getItem('rx-pal') || 0);
  function vars(c) {
    const o = Object.fromEntries(K.map((k, i) => [k, c[i]]));
    if (skin === 'notebook') return { '--bg': o.desk, '--surf': o.paper, '--surf2': mix(o.paper, 55, o.desk), '--ink': o.ink, '--ink2': mix(o.ink, 82, o.paper), '--ink3': mix(o.ink, 58, o.paper), '--line': mix(o.acc, 24, o.paper), '--acc': o.acc, '--accInk': o.accInk, '--hall': o.sticky, '--hallInk': o.ink, '--hallMute': mix(o.ink, 60, o.sticky), '--navink': o.ink, '--nbk': o.acc, '--nsticky': o.sticky };
    return { '--bg': o.bg, '--surf': 'transparent', '--surf2': mix(o.ink, 8, o.bg), '--ink': o.ink, '--ink2': mix(o.ink, 86, o.bg), '--ink3': mix(o.ink, 58, o.bg), '--line': o.ink, '--acc': o.acc, '--accInk': o.accInk, '--hall': o.hall, '--hallInk': o.hallInk, '--hallMute': mix(o.hallInk, 62, o.hall), '--navbg': o.hall, '--navink': mix(o.hallInk, 62, o.hall), '--navon': o.acc, '--navonink': o.accInk, '--ok': '#12803f', '--err': '#d12f2f' };
  }
  function apply() {
    const dark = document.body.classList.contains('dark'), c = P[cur][dark ? 'D' : 'L'], v = vars(c);
    Object.entries(v).forEach(([k, x]) => document.body.style.setProperty(k, x));
    document.querySelectorAll('#pal button').forEach((b, i) => b.classList.toggle('on', i === cur));
    document.getElementById('palname').textContent = `${cur + 1}/${P.length} · ${P[cur].n}`; document.getElementById('paltip').textContent = P[cur].t;
    localStorage.setItem('rx-pal', cur);
  }
  const bar = document.createElement('div'); bar.id = 'palbar';
  bar.innerHTML = `<div id="pal">${P.map((p, i) => `<button title="${p.n}" data-i="${i}" style="--sw:${p.L[3]};--sw2:${p.D[3]}"><i></i></button>`).join('')}</div><b id="palname"></b><span id="paltip"></span>`;
  document.body.appendChild(bar);
  const st = document.createElement('style');
  st.textContent = `#palbar{position:fixed;bottom:78px;right:70px;z-index:97;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;max-width:min(560px,calc(100vw - 28px));padding:10px 12px;background:#fff;color:#111;border:2px solid #111;border-radius:12px;box-shadow:4px 4px 0 #111;font:600 12.5px Manrope,sans-serif}#pal{display:flex;gap:6px}#pal button{width:26px;height:26px;border-radius:50%;border:2px solid #111;padding:0;background:var(--sw);position:relative;cursor:pointer}#pal button.on{outline:3px solid #111;outline-offset:2px}body.dark #pal button{background:var(--sw2)}#palname{font-size:13px}#paltip{flex-basis:100%;font-weight:500;color:#444;line-height:1.4}
body[data-skin=notebook] #main:before{border-left-color:color-mix(in srgb,var(--acc) 60%,var(--surf))!important}body[data-skin=notebook] #main:after{background:radial-gradient(circle,var(--ink) 4px,transparent 5px) 0 0/12px 40px!important}body[data-skin=notebook] .callout{background:var(--hall)!important;color:var(--ink)!important}body[data-skin=notebook] .callout b{color:var(--acc)!important}body[data-skin=notebook] .bk0{background:color-mix(in srgb,var(--acc) 38%,var(--surf))}body[data-skin=notebook] .bk1{background:color-mix(in srgb,var(--acc) 28%,var(--surf))}body[data-skin=notebook] .bk2{background:color-mix(in srgb,var(--acc) 20%,var(--surf))}body[data-skin=notebook] .bk3{background:color-mix(in srgb,var(--acc) 48%,var(--surf))}body[data-skin=notebook] .bk4{background:color-mix(in srgb,var(--acc) 14%,var(--surf))}body[data-skin=notebook] .bookmarks .pl{color:var(--ink)}`;
  document.head.appendChild(st);
  bar.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { cur = +b.dataset.i; apply(); } });
  new MutationObserver(apply).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('keydown', (e) => { if (e.target.matches('input,textarea')) return; if (e.key === ']') { cur = (cur + 1) % P.length; apply(); } if (e.key === '[') { cur = (cur + P.length - 1) % P.length; apply(); } });
  apply();
  window.RXPAL = P;
})();
