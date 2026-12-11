/* RENYXERA design prototype engine. One app (Today, Analytics, Planner, Library, Reader, Flashcards, Mistakes, Tests, Exam, Results, Profile, Interview mock, Clash, Mentor, Ctrl+K),
   re-skinned by prototype3/skins.css and laid out by data-nav (dock | keys | strip | bar | cmd). Each design page only sets data-skin and data-nav. */
(function () {
  const B = document.body, $ = (s) => document.querySelector(s);
  const ic = (n, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', book: '<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>', test: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m9 12 2 2 4-4"/>', brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>', sword: '<path d="M14 4h6v6L9 21l-6-6zM4 20l3-3"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>', check: '<path d="m5 12 5 5 9-10"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', flag: '<path d="M5 21V4h11l-2 4 2 4H5"/>', flame: '<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-3 5-3 8a6 6 0 0 0 6 6z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 11 7.6-4M8.2 13l7.6 4"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>'
  }[n]}</svg>`;
  const toast = (t) => { const e = $('#toast'); e.textContent = t; e.className = 'toast show'; clearTimeout(toast.t); toast.t = setTimeout(() => e.className = 'toast', 1800); };
  const fmt = (t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  const RX = window.RX || {};
  const PLACES = RX.places || [['today', 'Today', 'home'], ['study', 'Study', 'book'], ['tests', 'Tests', 'test'], ['interview', 'Interview', 'brief'], ['clash', 'Clash', 'sword']];
  const SUBS0 = { today: [['overview', 'Overview'], ['planner', 'Planner'], ['analytics', 'Analytics']], study: [['library', 'Library'], ['review', 'Flashcards'], ['mistakes', 'Mistakes']], tests: [['overview', 'Overview'], ['build', 'Build a test'], ['history', 'History']], interview: [['today', 'Today'], ['mock', 'Mock Room']], clash: [], profile: [['me', 'Profile'], ['plan', 'Plan'], ['settings', 'Settings']] };
  const SUBS = Object.assign({}, SUBS0, RX.subs || {});
  const SUBJ = [['Operating Systems', 74, 31, 'os'], ['Algorithms', 52, 44, 'al'], ['Databases', 48, 12, 'db'], ['Computer Networks', 36, 0, 'cn'], ['Theory of Computation', 50, 58, 'toc'], ['Compiler Design', 95, 8, 'cd']];
  const EXQ = [['A page table entry holds…', ['Frame number', 'Disk address only', 'Process id', 'Page size'], 0], ['Which policy can show Belady’s anomaly?', ['LRU', 'FIFO', 'Optimal', 'None'], 1], ['A TLB miss is the same as a page fault.', ['True', 'False'], 1], ['Page faults for 1 2 3 4 1 2 5 with 3 frames FIFO?', ['7', '9', '8', '10'], 1], ['Thrashing means…', ['High CPU use', 'Too many page faults', 'Slow disk', 'Cache miss'], 1]];
  const CARDS = [['Belady’s anomaly', 'With FIFO, more frames can cause more page faults. LRU and Optimal never do.'], ['Working set', 'The set of pages a process has used in its last Δ references.'], ['TLB', 'A small, fast cache of page-table entries.'], ['Thrashing', 'So many page faults that the system spends its time swapping.'], ['Dirty bit', 'Marks a page changed since it was loaded, so it must be written back.']];
  const S = { route: 'today', sub: 'overview', plan: [1, 0, 0, 0], range: 30, subject: null, sec: 0, frame: 0, quiz: null, filter: 'All', q: '', ex: null, res: null, cards: { i: 0, flip: false, known: 0, again: 0 }, mistakes: [], bm: [], mock: { round: 'tech', q: 0, text: '', sc: null }, battle: null, profile: { name: 'Adil', year: '2027', hours: 6, notify: true, rank: 'Top 500' }, note: '', chat: [{ ai: 1, t: 'Hi. Ask about the topic you are on. I can explain, hint or quiz you.' }], cmdSel: 0, nav: B.dataset.nav || 'dock' };
  let exT = null, mT = null, bT = null;

  /* ---------- shell ---------- */
  function shell() {
    const nav = S.nav; B.dataset.nav = nav;
    const places = PLACES.map(([id, l, i]) => `<a class="pl ${S.route === id ? 'on' : ''}" data-go="${id}">${ic(i)}<span>${l}</span></a>`).join('');
    let navH = '';
    if (nav === 'menubar') navH = `<nav class="navbox menubar">${PLACES.map(([id, l, i]) => `<div class="mnu ${S.route === id ? 'on' : ''} ${S.menu === id ? 'open' : ''}"><button class="mnb" data-menu="${id}">${l}</button><div class="mdrop">${(SUBS[id] && SUBS[id].length ? SUBS[id] : [['', l]]).map(([k, t]) => `<a data-goto="${id}|${k}">${t}</a>`).join('')}</div></div>`).join('')}<span class="sp"></span><span class="mono live" id="tick">IST --:--:--</span></nav>`;
    else if (nav === 'bookmarks') navH = `<nav class="navbox bookmarks">${PLACES.map(([id, l, i], k) => `<a class="pl bk${k % 5} ${S.route === id ? 'on' : ''}" data-go="${id}"><span>${l}</span></a>`).join('')}</nav>`;
    else if (nav === 'sheets') navH = `<nav class="navbox sheets">${PLACES.map(([id, l], k) => `<a class="pl ${S.route === id ? 'on' : ''}" data-go="${id}"><b>S-0${k + 1}</b><span>${l}</span></a>`).join('')}</nav><div class="titleblock"><div><small>PROJECT</small><b>RENYXERA · GATE CS 2027</b></div><div><small>SHEET</small><b>${(PLACES.find((p) => p[0] === S.route) || PLACES[0])[1].toUpperCase()}</b></div><div><small>SCALE</small><b>1:1</b></div><div><small>DATE</small><b>12 DEC 2026</b></div></div>`;
    else if (nav === 'inventory') navH = `<nav class="navbox inventory">${PLACES.map(([id, l, i]) => `<a class="pl ${S.route === id ? 'on' : ''}" data-go="${id}"><span class="slot">${ic(i, 22)}</span><span class="nm">${l}</span></a>`).join('')}</nav>`;
    else if (nav === 'tools') navH = `<nav class="navbox tools">${PLACES.map(([id, l, i]) => `<a class="pl ${S.route === id ? 'on' : ''}" data-go="${id}" title="${l}">${ic(i, 20)}<em>${l}</em></a>`).join('')}<span class="sep"></span><a class="pl" data-mentor title="Mentor">${ic('chat', 20)}<em>Mentor</em></a><a class="pl" data-cmd title="Search">${ic('search', 20)}<em>Search</em></a></nav>`;
    else if (nav === 'cmd') navH = `<div class="navbox cmdnav"><div class="cmdbar" data-cmd>${ic('search', 16)}<span>Ask, search or jump</span><kbd>Ctrl K</kbd></div><div class="chips">${places}</div></div>`;
    else navH = `<nav class="navbox ${nav}nav">${places}${nav === 'dock' ? `<span class="sep"></span><a class="pl" data-mentor>${ic('chat')}<span>Mentor</span></a>` : ''}</nav>`;
    $('#top').innerHTML = `<div class="brand" data-go="today"><span class="mark">R</span><span class="word">RENYX<b>ERA</b></span></div><span class="sp"></span><button class="ico" data-cmd title="Search (Ctrl K)">${ic('search')}</button><button class="ico" data-mentor title="Mentor">${ic('chat')}</button><button class="ico" data-theme title="Light or dark">${ic(B.classList.contains('dark') ? 'sun' : 'moon')}</button><button class="avatar" data-go="profile" title="Profile"></button>`;
    $('#nav').innerHTML = navH;
    const subs = SUBS[S.route] || [];
    $('#subs').style.display = subs.length ? 'flex' : 'none';
    $('#subs').innerHTML = subs.map(([id, l]) => `<a class="${S.sub === id ? 'on' : ''}" data-sub="${id}">${l}</a>`).join('');
  }

  /* ---------- screens ---------- */
  const hm = () => { let s = '', x = 7; for (let i = 0; i < 126; i++) { x = (x * 9301 + 49297) % 233280; const r = x / 233280; s += `<i class="h${r < .35 ? 0 : r < .55 ? 1 : r < .75 ? 2 : r < .9 ? 3 : 4}" title="${Math.round(r * 40)} questions"></i>`; } return s; };
  const kpi = (l, v, d) => `<div class="kpi"><span class="lbl">${l}</span><div class="numd">${v}${d ? `<small class="up">${d}</small>` : ''}</div></div>`;
  function today() {
    const P = [['09:00', 'OS · Virtual memory, part 1', 'Read 2 sections, 12 PYQs'], ['14:00', 'DBMS · B+ trees', 'Lesson and a 15-minute drill'], ['19:00', 'Clear 18 due cards', 'Spaced review'], ['21:00', 'PYQ set 2023 to 2025', '25 questions, timed']];
    const done = S.plan.filter(Boolean).length;
    return `<div class="ph"><div><h1>Good evening, ${S.profile.name}</h1><div class="sub">Friday, 12 December · IST</div></div><div class="row"><span class="chip">57 days to GATE CS ${S.profile.year}</span><span class="chip">${ic('flame', 14)} 6-day streak</span></div></div>
    <div class="g2"><section class="hall"><span class="lbl">Your next step</span><h2>Finish OS: Virtual memory</h2><div class="meta">Section 3 of 5 · 25 min · 4 past questions inside</div><div class="row wrap" style="margin-top:18px"><button class="btn pri" data-lesson>Continue lesson ${ic('arrow', 16)}</button><button class="btn ghost" data-goto="study|review">5-minute drill</button></div></section>
    <section class="card gauge"><span class="lbl">Readiness · goal 70</span><div class="gv"><svg viewBox="0 0 120 120" class="ring"><circle cx="60" cy="60" r="50" class="rt"/><circle cx="60" cy="60" r="50" class="rf" stroke-dasharray="314" stroke-dashoffset="113" transform="rotate(-90 60 60)"/></svg><span class="numd big">64</span></div><div class="sub">+3.2 this week · six points to go</div></section></div>
    <section class="card kpis">${kpi('Due reviews', 18)}${kpi('Solved this week', 142, '+24')}${kpi('Study hours', '34.5')}${kpi('Mock average', '54.3', '+2.1')}</section>
    <div class="g2b"><section class="card"><div class="sh"><h3>Today's plan</h3><span class="lbl">${done} of 4 done</span></div>${P.map((p, i) => `<div class="blk ${S.plan[i] ? 'dn' : ''}" data-plan="${i}"><span class="stamp ${S.plan[i] ? 'on' : ''}">${S.plan[i] ? ic('check', 14) : ''}</span><span class="time">${p[0]}</span><span class="t">${p[1]}<small>${p[2]}</small></span></div>`).join('')}</section>
    <div class="stack"><section class="card pad"><span class="lbl">Weakest high-weight topic</span><div class="row" style="margin-top:8px"><div><b>CN · TCP congestion control</b><div style="margin-top:6px"><span class="tag">38% right · 8 PYQs</span></div></div><span class="sp"></span><button class="btn sm" data-goto="tests|build">15-min drill</button></div></section><section class="card"><div class="sh"><h3>Recent mocks</h3><span class="lbl">IST</span></div><div class="mock"><span>Mock 3 · full paper</span><b class="numd">54.33</b><span class="lbl">10 Dec</span></div><div class="mock"><span>PYQ 2024 · CS set 1</span><b class="numd">61.00</b><span class="lbl">7 Dec</span></div></section><section class="card"><div class="sh"><h3>18 weeks</h3><span class="lbl">questions a day</span></div><div class="heat">${hm()}</div></section></div></div>`;
  }
  function planner() {
    const D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], bl = [['OS', 'DBMS'], ['TOC', 'Cards'], ['CN', 'PYQ'], ['Algo', 'Cards'], ['OS', 'Mock'], ['Review'], ['Rest']];
    return `<div class="ph"><div><h1>Planner</h1><div class="sub">This week · tap a block to mark it done</div></div><button class="btn pri" data-toast="Missed blocks rebalanced">Rebalance missed blocks</button></div><div class="week">${D.map((d, i) => `<section class="card pad"><b>${d}</b><div class="lbl">${8 + i} Dec</div>${bl[i].map((b) => `<div class="chip blkchip" data-chip>${b}</div>`).join('')}</section>`).join('')}</div>`;
  }
  function analytics() {
    const R = { 7: [14, 22, 9, 31, 27, 18, 21], 30: [18, 26, 12, 34, 30, 22, 25, 19, 28, 15], 90: [20, 22, 24, 26, 25, 27, 30, 28, 33, 31, 29, 34] };
    const bars = R[S.range], mx = Math.max(...bars), sj = [['OS', 72], ['DBMS', 64], ['CN', 38], ['Algo', 58], ['TOC', 44], ['COA', 66]];
    return `<div class="ph"><div><h1>Analytics</h1><div class="sub">Where your marks are</div></div><div class="seg">${[7, 30, 90].map((n) => `<button class="${S.range === n ? 'on' : ''}" data-range="${n}">${n} days</button>`).join('')}</div></div>
    <section class="card kpis">${kpi('Readiness', 64, '+3.2')}${kpi('Accuracy', '61%', '+2')}${kpi('Solved', S.range === 7 ? 142 : S.range === 30 ? 531 : 1480)}${kpi('Hours', S.range === 7 ? '34.5' : S.range === 30 ? '121' : '318')}</section>
    <div class="g2b"><section class="card pad"><div class="sh" style="padding:0 0 12px"><h3>Accuracy by subject</h3><span class="lbl">tap to drill</span></div>${sj.map(([n, p]) => `<div class="sjr" data-drill="${n}"><div class="row"><b>${n}</b><span class="sp"></span><span class="num">${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div></div>`).join('')}</section>
    <section class="card pad"><div class="sh" style="padding:0 0 12px"><h3>Questions per ${S.range === 7 ? 'day' : S.range === 30 ? '3 days' : 'week'}</h3></div><div class="bars">${bars.map((n) => `<i style="height:${n / mx * 100}%" title="${n}"></i>`).join('')}</div><div class="callout"><b>What to do</b>Computer Networks is 38% right and carries 8 past questions. A 15-minute drill moves it fastest.</div></section></div>
    <section class="card"><div class="sh"><h3>Consistency</h3><span class="lbl">18 weeks</span></div><div class="heat">${hm()}</div></section>`;
  }
  function library() {
    const L = SUBJ.filter((s) => (S.filter === 'All' || (S.filter === 'In progress' && s[2] > 0 && s[2] < 100) || (S.filter === 'Not started' && s[2] === 0)) && s[0].toLowerCase().includes(S.q.toLowerCase()));
    return `<div class="ph"><div><h1>Library</h1><div class="sub">Textbooks by subject. Two topics free in every book.</div></div><input class="field" id="libq" placeholder="Search subjects" value="${S.q}"></div><div class="row wrap" style="margin-bottom:14px">${['All', 'In progress', 'Not started'].map((f) => `<span class="chip ${S.filter === f ? 'on' : ''}" data-filter="${f}">${f}</span>`).join('')}</div><div class="g3">${L.map((s) => `<section class="card subj" data-subject="${SUBJ.indexOf(s)}"><span class="lbl">${s[1]} topics</span><h3>${s[0]}</h3><div class="bar"><i style="width:${s[2]}%"></i></div><div class="row lbl" style="margin-top:8px"><span>${s[2]}% read</span><span class="sp"></span><span>Open ${ic('arrow', 12)}</span></div></section>`).join('') || '<div class="card pad lbl">No subject matches.</div>'}</div>`;
  }
  function reader() {
    const sec = S.sec, seq = [1, 2, 1, 3, 2, 4], fr = [[1, -1, -1], [1, 2, -1], [1, 2, -1], [1, 2, 3], [1, 2, 3], [4, 2, 3]], hit = [0, 0, 1, 0, 1, 0], f = fr[S.frame];
    const fig = `<div class="frames">${f.map((v, i) => `<div class="cell ${S.frame === 5 && i === 0 ? 'miss' : hit[S.frame] && v === seq[S.frame] ? 'hit' : ''}"><small>Frame ${i}</small><b class="numd">${v < 0 ? '·' : v}</b></div>`).join('')}</div><div class="row wrap"><button class="btn sm" data-frame="-1">Back</button><button class="btn sm pri" data-frame="1">Next reference</button><span class="lbl">Reference <b>${seq[S.frame]}</b> · step ${S.frame + 1} of 6 · ${S.frame === 5 ? 'fault, FIFO evicts page 1' : hit[S.frame] ? 'hit' : 'fault'}</span></div>`;
    const T = [['What is virtual memory', '<p>Virtual memory lets a program use more memory than the machine has, by keeping only the pages it needs in RAM and the rest on disk.</p><div class="callout"><b>Key idea</b>The program sees one large address space. The operating system maps pieces of it to real frames.</div>'], ['Pages and frames', `<p>The address space is cut into equal <b>pages</b>; RAM into frames of the same size. A page table says which frame holds which page.</p><h3>Try it</h3>${fig}`], ['Page replacement', `<p>When a page is missing and every frame is full, one page must go. FIFO removes the oldest.</p>${fig}<div class="callout"><b>How GATE asks this</b>A reference string and a frame count, and the number of faults. Trace it frame by frame.</div>`], ['Belady’s anomaly', '<p>With FIFO, more frames can cause more faults. LRU and Optimal never do this.</p>'], ['Check yourself', `<p>Which policy can show Belady’s anomaly?</p>${['LRU', 'FIFO', 'Optimal'].map((t, i) => `<button class="opt ${S.quiz && S.quiz.a === i ? (i === 1 ? 'right' : 'wrong') : ''}" data-ans="${i}"><span class="k">${'ABC'[i]}</span>${t}</button>`).join('')}${S.quiz ? `<div class="callout"><b>${S.quiz.a === 1 ? 'Correct' : 'Not quite'}</b>Only FIFO can. LRU and Optimal are stack algorithms.</div>` : ''}`]];
    return `<div class="ph"><div><span class="lbl">${SUBJ[S.subject ?? 0][0]}</span><h1>Virtual memory</h1></div><div class="row"><button class="btn sm" data-focus>Focus mode</button><button class="btn sm" data-bm>${S.bm.includes('vm') ? 'Bookmarked' : 'Bookmark'}</button><button class="btn sm" data-mentor>Ask Mentor</button></div></div>
    <div class="reader"><nav class="card pad outline"><span class="lbl">On this page</span>${T.map((x, i) => `<a class="${i === sec ? 'on' : ''}" data-sec="${i}"><span class="num">${i + 1}</span>${x[0]}</a>`).join('')}<div class="bar" style="margin-top:12px"><i style="width:${(sec + 1) * 20}%"></i></div><div class="lbl" style="margin-top:6px">${sec + 1} of 5 sections</div></nav>
    <article class="card prose"><h2>${T[sec][0]}</h2>${T[sec][1]}<div class="row" style="margin-top:22px"><button class="btn" ${sec ? '' : 'disabled'} data-sec="${sec - 1}">Previous</button><span class="sp"></span><button class="btn pri" data-sec="${Math.min(4, sec + 1)}">${sec === 4 ? 'Mark as read' : 'Next'} ${ic('arrow', 16)}</button></div></article>
    <aside class="stack"><section class="card pad"><span class="lbl">Past questions on this topic</span>${[['GATE 2015 · 2 marks', 'Page faults with FIFO, 3 frames'], ['GATE 2012 · 1 mark', 'Which algorithm shows Belady?'], ['GATE 2019 · 2 marks', 'Working set size']].map((x) => `<div class="pq" data-go-ex><b>${x[0]}</b><div class="lbl">${x[1]}</div></div>`).join('')}</section><section class="card pad"><span class="lbl">Your notes</span><textarea class="field" id="note" placeholder="Highlight text, then write a note">${S.note}</textarea></section></aside></div>`;
  }
  function flash() {
    const c = CARDS[S.cards.i % CARDS.length], tot = S.cards.known + S.cards.again;
    return `<div class="ph"><div><h1>Flashcards</h1><div class="sub">18 due today · five at a time so it never feels like a backlog</div></div></div><div class="g2b"><div><div class="card3d ${S.cards.flip ? 'flip' : ''}" data-flip><div><div class="face"><span class="lbl">Term ${S.cards.i % CARDS.length + 1} of ${CARDS.length}</span><h2>${c[0]}</h2><span class="lbl">Tap or press Space to flip</span></div><div class="face bk"><p>${c[1]}</p></div></div></div><div class="row" style="justify-content:center;margin-top:16px"><button class="btn" data-card="again">Again</button><button class="btn pri" data-card="known">I knew it</button></div></div>
    <section class="card pad"><span class="lbl">This session</span><div class="numd big" style="margin:6px 0">${S.cards.known}<small class="lbl"> known</small></div><div class="bar"><i style="width:${tot ? S.cards.known / tot * 100 : 0}%"></i></div><div class="row lbl" style="margin-top:8px"><span>${S.cards.again} to see again</span><span class="sp"></span><span>${tot} reviewed</span></div><div class="callout"><b>Spaced revision</b>Cards you miss return sooner. Cards you know return after a longer gap.</div></section></div>`;
  }
  function mistakes() {
    const L = S.mistakes;
    return `<div class="ph"><div><h1>Mistakes</h1><div class="sub">${L.length ? L.length + ' to fix' : 'Nothing yet'}. Finish a test and wrong answers land here.</div></div><button class="btn pri" data-start-ex>Take a timed set</button></div><section class="card">${L.length ? L.map((m, i) => `<div class="blk" style="grid-template-columns:1fr auto"><span class="t">${m.q}<small>Your answer: ${m.mine} · Correct: ${m.right}</small></span><button class="btn sm" data-fix="${i}">Mark fixed</button></div>`).join('') : '<div class="pad lbl">Take the practice set; anything you miss appears here with the right answer.</div>'}</section>`;
  }
  function testsOverview() {
    return `<div class="ph"><div><h1>Tests</h1><div class="sub">Practise, then measure.</div></div></div><div class="g2"><section class="hall"><span class="lbl">Test Centre · today's mission</span><h2>Clear ${S.mistakes.length || 10} mistakes first</h2><div class="meta">Then take a timed set and check your score.</div><div class="row wrap" style="margin-top:16px"><button class="btn pri" data-goto="study|mistakes">Revise mistakes</button><button class="btn ghost" data-start-ex>Take a timed set</button></div></section><section class="card pad"><span class="lbl">All-India mock</span><h3>Sunday, 14 Dec · 10:00 IST</h3><div class="lbl">Free · ranked across India</div><button class="btn sm" style="margin-top:12px" data-toast="Reminder set">Remind me</button></section></div><div class="g3" style="margin-top:14px">${[['Build a test', 'build'], ['History', 'history']].map(([l, k]) => `<section class="card subj" data-sub="${k}"><h3>${l}</h3><div class="lbl">Open ${ic('arrow', 12)}</div></section>`).join('')}</div>`;
  }
  function build() {
    return `<div class="ph"><div><h1>Build a test</h1><div class="sub">Pick questions, length and rules.</div></div></div><div class="g2b"><section class="card pad"><span class="lbl">Subject</span><div class="row wrap" style="margin:8px 0 16px">${['Operating Systems', 'Algorithms', 'Databases', 'Networks'].map((x, i) => `<span class="chip ${i ? '' : 'on'}" data-chip>${x}</span>`).join('')}</div><span class="lbl">Source</span><div class="row wrap" style="margin:8px 0 16px"><span class="chip on" data-chip>PYQs</span><span class="chip" data-chip>Practice bank</span></div><span class="lbl">Timed</span><div class="row" style="margin:8px 0 18px"><span class="chip on" data-chip>5 minutes</span><span class="chip" data-chip>No timer</span></div><button class="btn pri" data-start-ex>Start the test ${ic('arrow', 16)}</button></section><section class="card pad"><h3>What you get</h3><div class="callout"><b>Same as the real exam</b>A question palette, a timer, mark for review and keyboard shortcuts: n, p, m and 1 to 4.</div></section></div>`;
  }
  function history() {
    const H = [['Practice set', S.res ? Math.round(S.res.right / EXQ.length * 100) : 60, 'Today'], ['Mock 3 · full paper', 54, '10 Dec'], ['PYQ 2024 · CS set 1', 61, '7 Dec'], ['Topic drill · CN', 38, '5 Dec']];
    return `<div class="ph"><div><h1>History</h1><div class="sub">Your attempts</div></div></div><section class="card">${H.map((h) => `<div class="mock"><span>${h[0]}</span><b class="numd">${h[1]}%</b><span class="lbl">${h[2]}</span></div>`).join('')}</section>`;
  }
  function exam() {
    const e = S.ex, q = EXQ[e.i];
    return `<div class="ph"><div><span class="lbl">Operating Systems · question ${e.i + 1} of ${EXQ.length}</span><h1>Practice set</h1></div><div class="row"><span class="timer" id="clock">${fmt(e.t)}</span><button class="btn sm pri" data-end-ex>Submit</button></div></div>
    <div class="exam"><section class="card prose"><h2 class="qh">${q[0]}</h2>${q[1].map((t, i) => `<button class="opt ${e.a[e.i] === i ? 'sel' : ''}" data-pick="${i}"><span class="k">${'ABCD'[i]}</span>${t}</button>`).join('')}<div class="row wrap" style="margin-top:18px"><button class="btn sm" data-prev>Previous</button><button class="btn sm" data-mark>${e.m[e.i] ? 'Unmark' : 'Mark for review'}</button><button class="btn sm" data-clear>Clear</button><span class="sp"></span><button class="btn sm pri" data-next>Save and next</button></div></section>
    <aside class="card"><div class="sh"><h3>Question palette</h3><span class="lbl">${Object.keys(e.a).length}/${EXQ.length}</span></div><div class="pal">${EXQ.map((_, i) => `<button class="${e.m[i] ? 'mk' : e.a[i] != null ? 'ans' : ''} ${i === e.i ? 'cur' : ''}" data-jump="${i}">${i + 1}</button>`).join('')}</div><div class="lbl" style="padding:0 18px 16px">Answered ${ic('check', 12)} · Marked ${ic('flag', 12)}</div></aside></div>`;
  }
  function results() {
    const r = S.res, pct = Math.round(r.right / EXQ.length * 100), rank = Math.max(1, Math.round((100 - pct) * 12 + 40));
    const lb = [['Meera K.', 5], ['Rohan S.', 4], ['You', r.right], ['Ananya P.', 3], ['Kabir D.', 2]].sort((a, b) => b[1] - a[1]);
    return `<div class="ph"><div><h1>Results</h1><div class="sub">Practice set · ${fmt(r.used)} used</div></div><div class="row"><button class="btn" data-share>${ic('share', 16)} Share</button><button class="btn pri" data-goto="study|mistakes">Review mistakes</button></div></div>
    <div class="g2"><section class="hall"><span class="lbl">Your score</span><h2 class="bigscore">${r.right} / ${EXQ.length}</h2><div class="meta">${pct >= 80 ? 'Strong. One review a week keeps it warm.' : 'Review what you missed, then retry.'}</div><div class="row wrap" style="margin-top:16px"><span class="chip">Accuracy ${pct}%</span><span class="chip">Est. rank ${rank}</span><span class="chip">${Object.keys(r.a).length} attempted</span></div></section>
    <section class="card"><div class="sh"><h3>Scoreboard</h3><span class="lbl">this set</span></div>${lb.map((x, i) => `<div class="mock ${x[0] === 'You' ? 'me' : ''}" style="grid-template-columns:28px 1fr auto"><b class="numd">${i + 1}</b><span>${x[0]}</span><b class="numd">${x[1]}/5</b></div>`).join('')}</section></div>
    <section class="card" style="margin-top:14px">${EXQ.map((q, i) => { const ok = r.a[i] === q[2]; return `<div class="blk" style="grid-template-columns:28px 1fr auto"><span class="stamp ${ok ? 'on' : 'bad'}">${ic(ok ? 'check' : 'x', 14)}</span><span class="t">${q[0]}<small>${r.a[i] != null ? 'You chose ' + q[1][r.a[i]] + ' · ' : 'Not attempted · '}Answer: ${q[1][q[2]]}</small></span><span class="tag ${ok ? 'ok' : 'err'}">${ok ? 'Right' : 'Review'}</span></div>`; }).join('')}</section>`;
  }
  function profile() {
    const p = S.profile;
    if (S.sub === 'plan') return `<div class="ph"><div><h1>Plan</h1><div class="sub">What you have and what you can add</div></div></div><div class="g3">${[['Free', '2 topics in every book · limited Mentor', 1], ['Plus', 'Analytics, more Mentor, all mocks', 0], ['Pro', 'Everything, offline downloads', 0]].map(([n, d, c]) => `<section class="card pad ${c ? 'cur' : ''}"><h3>${n}</h3><div class="sub" style="margin:6px 0 14px">${d}</div><button class="btn ${c ? '' : 'pri'} sm" data-toast="${c ? 'This is your plan' : 'Checkout opens here'}">${c ? 'Current plan' : 'See ' + n}</button></section>`).join('')}</div>`;
    if (S.sub === 'settings') return `<div class="ph"><div><h1>Settings</h1><div class="sub">Everything saves as you change it</div></div></div><section class="card pad"><div class="setrow"><div><b>Daily reminders</b><div class="lbl">A short nudge at 8 PM IST</div></div><button class="tog ${p.notify ? 'on' : ''}" data-notify aria-pressed="${p.notify}"><i></i></button></div><div class="setrow"><div><b>Appearance</b><div class="lbl">${B.classList.contains('dark') ? 'Dark' : 'Light'} mode</div></div><button class="btn sm" data-theme>Switch</button></div><div class="setrow"><div><b>Devices</b><div class="lbl">2 of 2 in use</div></div><button class="btn sm" data-toast="Signed out of the other device">Sign out other</button></div></section>`;
    return `<div class="ph"><div><h1>Profile</h1><div class="sub">Your target and your numbers</div></div></div><div class="g2b"><section class="card pad"><div class="row"><span class="avatar big"></span><div><input class="field" id="pname" value="${p.name}" style="font-weight:800;font-size:18px"><div class="lbl" style="margin-top:6px">GATE CS · ${p.year} · target ${p.rank}</div></div></div><div style="margin-top:20px"><span class="lbl">Target year</span><div class="row wrap" style="margin:8px 0 16px">${['2027', '2028'].map((y) => `<span class="chip ${p.year === y ? 'on' : ''}" data-year="${y}">${y}</span>`).join('')}</div><span class="lbl">Study hours a day: <b>${p.hours}</b></span><input type="range" id="hrs" min="2" max="10" value="${p.hours}" style="width:100%;margin-top:8px"></div></section>
    <div class="stack"><section class="card kpis" style="grid-template-columns:1fr 1fr">${kpi('Solved', '1,480')}${kpi('Streak', '6 days')}${kpi('Mocks', 3)}${kpi('Best score', '61')}</section><section class="card pad"><span class="lbl">Achievements</span><div class="row wrap" style="margin-top:10px">${['First mock', '100 solved', '7-day streak', 'Fix 50 mistakes'].map((a, i) => `<span class="chip ${i < 2 ? 'on' : ''}">${i < 2 ? ic('check', 12) : ''} ${a}</span>`).join('')}</div></section></div></div>`;
  }
  const MQ = { tech: ['How does an index speed up a query, and what does it cost?', 'What is a deadlock and how do you prevent one?'], beh: ['Tell me about a time you fixed a bug nobody else could find.', 'Describe a disagreement with a teammate and how it ended.'], hr: ['Tell me about yourself.', 'Why should we hire you?'] };
  function interview() {
    if (S.sub === 'today') return `<div class="ph"><div><h1>Interview</h1><div class="sub">7 days to Fri, 19 Dec</div></div></div><div class="g2"><section class="hall"><span class="lbl">Your next step</span><h2>Start here: the 4-day crash plan</h2><div class="meta">Asked very often · 30 min</div><div class="row" style="margin-top:16px"><button class="btn pri" data-sub="mock">Mock Room</button></div></section><section class="card pad"><span class="lbl">Readiness by role</span>${[['.NET / Web', 64], ['Data / SQL', 42], ['Core CS', 58]].map(([n, p]) => `<div class="sjr"><div class="row"><b>${n}</b><span class="sp"></span><span class="num">${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div></div>`).join('')}</section></div>`;
    const m = S.mock, qs = MQ[m.round], q = qs[m.q % qs.length];
    return `<div class="ph"><div><h1>Mock Room</h1><div class="sub">Type what you would say. Each answer is scored.</div></div><div class="seg">${[['tech', 'Technical'], ['beh', 'Behavioural'], ['hr', 'HR']].map(([k, l]) => `<button class="${m.round === k ? 'on' : ''}" data-round="${k}">${l}</button>`).join('')}</div></div><section class="card"><div class="row sh"><span class="lbl">Question ${m.q % qs.length + 1} of ${qs.length}</span><span class="sp"></span><span class="timer" id="mclock">${fmt(m.t || 0)}</span></div><h2 class="qh" style="padding:6px 20px 14px">${q}</h2><div style="padding:0 20px 20px"><textarea class="field" id="mans" rows="6" placeholder="Type your answer the way you would say it out loud…">${m.text}</textarea><div class="row" style="margin-top:12px"><span class="lbl" id="wc">0 words</span><span class="sp"></span><button class="btn" data-mnext>Skip</button><button class="btn pri" data-mscore>Score my answer</button></div></div></section>${m.sc ? `<section class="card score3" style="margin-top:14px">${[['Content', m.sc.c], ['Coverage', m.sc.v], ['Delivery', m.sc.d]].map(([l, v]) => `<div class="kpi"><span class="lbl">${l}</span><div class="numd">${v}<small class="lbl">/10</small></div><div class="bar"><i style="width:${v * 10}%"></i></div></div>`).join('')}</section>` : ''}`;
  }
  function clash() {
    const b = S.battle;
    if (!b) return `<div class="ph"><div><h1>Citadel Clash</h1><div class="sub">1v1 live battles. Ranked.</div></div></div><div class="g2"><section class="hall"><span class="lbl">Arena</span><h2>Find an opponent</h2><div class="meta">3 questions, 20 seconds each.</div><div class="row" style="margin-top:16px"><button class="btn pri" data-battle>${ic('sword', 16)} Find opponent</button></div></section><section class="card"><div class="sh"><h3>Leaderboard</h3><span class="lbl">this week</span></div>${[['Meera K.', 2480], ['Adil', 2310], ['Rohan S.', 2190], ['Ananya P.', 2050]].map((x, i) => `<div class="mock" style="grid-template-columns:28px 1fr auto"><b class="numd">${i + 1}</b><span>${x[0]}</span><b class="numd">${x[1]}</b></div>`).join('')}</section></div>`;
    if (b.phase === 'search') return `<section class="card vs"><div><div class="spin"></div><h3>Searching for an opponent…</h3></div></section>`;
    if (b.phase === 'vs') return `<section class="hall vs"><div><span class="lbl">Match found</span><h2>${S.profile.name} vs Rohan S.</h2><div class="meta">Starting…</div></div></section>`;
    if (b.phase === 'play') { const q = EXQ[b.i]; return `<div class="ph"><div><span class="lbl">Round ${b.i + 1} of 3</span><h1>${S.profile.name} ${b.me} · ${b.op} Rohan</h1></div><span class="timer">${String(b.t).padStart(2, '0')}s</span></div><section class="card prose"><h2 class="qh">${q[0]}</h2>${q[1].map((t, i) => `<button class="opt" data-bpick="${i}"><span class="k">${'ABCD'[i]}</span>${t}</button>`).join('')}</section>`; }
    return `<section class="hall vs"><div><span class="lbl">${b.me >= b.op ? 'Victory' : 'Defeat'}</span><h2>${b.me} – ${b.op}</h2><div class="row" style="justify-content:center;margin-top:14px"><button class="btn pri" data-battle>Rematch</button><button class="btn ghost" data-end-battle>Leave</button></div></div></section>`;
  }
  function questsHome() {
    const Q = [['Read: Virtual memory, part 1', 20], ['Learn: B+ trees', 20], ['Clear 18 due cards', 30], ['Boss: PYQ set 2023 to 2025', 50]];
    const xp = S.plan.reduce((a, v, i) => a + (v ? Q[i][1] : 0), 0) + 640;
    return `<div class="ph"><div><h1>Quest board</h1><div class="sub">Hero ${S.profile.name} · Level 7 · 57 days to the final boss (GATE)</div></div><span class="chip">${ic('flame', 14)} 6-day streak</span></div>
    <div class="g2"><section class="hall"><span class="lbl">Active quest</span><h2>Finish OS: Virtual memory</h2><div class="meta">Reward: +20 XP · 25 min</div><div class="row wrap" style="margin-top:16px"><button class="btn pri" data-lesson>Accept quest ${ic('arrow', 16)}</button></div></section>
    <section class="card pad"><span class="lbl">Experience</span><div class="numd big" style="margin:6px 0">${xp}<small class="lbl"> / 800 XP</small></div><div class="bar"><i style="width:${xp / 8}%"></i></div><div class="lbl" style="margin-top:8px">${800 - xp} XP to level 8</div></section></div>
    <section class="card kpis"><div class="kpi"><span class="lbl">HP (accuracy)</span><div class="bar" style="margin-top:10px"><i style="width:61%"></i></div></div><div class="kpi"><span class="lbl">MP (hours)</span><div class="bar" style="margin-top:10px"><i style="width:70%"></i></div></div><div class="kpi"><span class="lbl">Cards due</span><div class="numd">18</div></div><div class="kpi"><span class="lbl">Mock score</span><div class="numd">54.3</div></div></section>
    <div class="g2b"><section class="card"><div class="sh"><h3>Daily quests</h3><span class="lbl">${S.plan.filter(Boolean).length} of 4 done</span></div>${Q.map((q, i) => `<div class="blk ${S.plan[i] ? 'dn' : ''}" data-plan="${i}"><span class="stamp ${S.plan[i] ? 'on' : ''}">${S.plan[i] ? ic('check', 14) : ''}</span><span class="time">+${q[1]} XP</span><span class="t">${q[0]}</span></div>`).join('')}</section>
    <div class="stack"><section class="card pad"><span class="lbl">Boss fight</span><h3>TCP congestion control</h3><div class="sub" style="margin:4px 0 12px">Boss HP: 62% · 8 past questions</div><button class="btn pri" data-goto="tests|build">Fight (15 min)</button></section><section class="card pad"><span class="lbl">Loot</span><div class="row wrap" style="margin-top:8px">${['First mock', '100 solved', '7-day streak'].map((a, i) => `<span class="chip ${i < 2 ? 'on' : ''}">${a}</span>`).join('')}</div></section></div></div>`;
  }
  function canvasHome() {
    const t = today(); const d = document.createElement('div'); d.innerHTML = t;
    const pick = (sel) => d.querySelector(sel);
    const cards = [['hall', pick('.hall')], ['gauge', pick('.gauge')], ['kpis', pick('.kpis')], ['plan', pick('.g2b > .card')], ['weak', pick('.stack > .card')], ['mocks', pick('.stack > .card:nth-child(2)')], ['heat', pick('.stack > .card:nth-child(3)')]];
    const pos = RX.pos || { hall: [40, 40, 520], gauge: [590, 40, 330], kpis: [40, 330, 880], plan: [40, 470, 520], weak: [590, 330, 330], mocks: [590, 470, 330], heat: [950, 40, 420] };
    return `<div class="cv" id="cv"><div class="cvin" id="cvin">${cards.map(([k, e]) => e ? `<div class="node" data-node="${k}" style="left:${pos[k][0]}px;top:${pos[k][1]}px;width:${pos[k][2]}px">${e.outerHTML}</div>` : '').join('')}<div class="node sticky" data-node="note" style="left:950px;top:330px;width:260px"><b>Sticky note</b><textarea class="field" placeholder="Drag me anywhere. Write a goal for this week."></textarea></div></div><div class="zoomctl"><button data-zoom="-1">−</button><span class="mono" id="zl">100%</span><button data-zoom="1">+</button><button data-zoom="0">Fit</button></div><div class="minimap"><i></i></div></div>`;
  }
  function storiesHome() {
    const P = [['09:00', 'OS · Virtual memory, part 1'], ['14:00', 'DBMS · B+ trees'], ['19:00', 'Clear 18 due cards'], ['21:00', 'PYQ set 2023 to 2025']];
    const slides = [
      ['s1', `<span class="lbl">Good evening, ${S.profile.name}</span><h2>57 days to GATE.</h2><p>Your next step is Virtual memory. 25 minutes.</p><button class="btn pri" data-lesson>Start ${ic('arrow', 16)}</button>`],
      ['s2', `<span class="lbl">Readiness</span><div class="numd huge">64</div><p>Goal 70. Six points to go. +3.2 this week.</p>`],
      ['s3', `<span class="lbl">Today's plan</span>${P.map((p, i) => `<div class="blk big ${S.plan[i] ? 'dn' : ''}" data-plan="${i}"><span class="stamp ${S.plan[i] ? 'on' : ''}">${S.plan[i] ? ic('check', 14) : ''}</span><span class="t">${p[1]}<small>${p[0]} IST</small></span></div>`).join('')}`],
      ['s4', `<span class="lbl">Weak spot</span><h2>TCP congestion control</h2><p>38% right. Eight past questions.</p><button class="btn pri" data-goto="tests|build">15-minute drill</button>`],
      ['s5', `<span class="lbl">Your week</span><div class="bars">${[45, 70, 30, 95, 80, 55, 65].map((n) => `<i style="height:${n}%"></i>`).join('')}</div><p>142 solved · 34.5 hours</p>`],
      ['s6', `<span class="lbl">Last mock</span><div class="numd huge">54</div><p>Mock 3 · up 2.1 points. Sunday's All-India mock is next.</p><button class="btn pri" data-goto="tests|overview">Open Tests</button>`]];
    S.story = Math.min(S.story || 0, slides.length - 1);
    return `<div class="stories" id="stories"><div class="seglist">${slides.map((_, i) => `<i class="${i < S.story ? 'dn' : i === S.story ? 'on' : ''}"></i>`).join('')}</div><div class="slide sl${S.story % 6}">${slides[S.story][1]}</div><button class="sprev" data-story="-1" aria-label="Previous"></button><button class="snext" data-story="1" aria-label="Next"></button><div class="lbl hint">Tap right or press → for next</div></div>`;
  }
  function render() {
    shell(); let h = '';
    const r = S.route, s = S.sub;
    if (r === 'today') h = s === 'planner' ? planner() : s === 'analytics' ? analytics() : (RX.home === 'canvas' ? canvasHome() : RX.home === 'stories' ? storiesHome() : RX.home === 'quests' ? questsHome() : today());
    else if (r === 'study') h = s === 'review' ? flash() : s === 'mistakes' ? mistakes() : S.subject != null ? reader() : library();
    else if (r === 'tests') h = S.ex ? exam() : S.res && s === 'overview' ? results() : s === 'build' ? build() : s === 'history' ? history() : testsOverview();
    else if (r === 'interview') h = interview();
    else if (r === 'clash') h = clash();
    else h = profile();
    const win = RX.home === 'canvas' && !(r === 'today' && (s === 'overview' || !s));
    B.classList.toggle('win', win); B.dataset.route = r;
    $('#main').innerHTML = (win ? `<div class="wintitle"><i></i><i></i><i></i><b>${(PLACES.find((p) => p[0] === r) || [0, 'Window'])[1]}</b><span class="sp"></span><button class="ico" data-go="today" title="Close (Esc)">${ic('x')}</button></div><div class="winbody">${h}</div>` : h);
    $('#main').className = ''; void $('#main').offsetWidth; $('#main').className = 'pt-' + (RX.pt || 'fade');
    window.scrollTo(0, 0); wc(); if (window.RXH) RXH.after(S, { ic, toast });
    // keep the user's typing when re-rendering
  }
  const wc = () => { const t = $('#mans'); if (t && $('#wc')) $('#wc').textContent = (t.value.trim() ? t.value.trim().split(/\s+/).length : 0) + ' words'; };
  function go(r, sub) { S.route = r; S.sub = sub || (SUBS[r] && SUBS[r][0] ? SUBS[r][0][0] : ''); if (r !== 'study') S.subject = null; if (r !== 'tests') { S.ex = null; clearInterval(exT); } render(); }
  function startEx() { S.ex = { i: 0, a: {}, m: {}, t: 0 }; S.res = null; S.route = 'tests'; S.sub = 'overview'; clearInterval(exT); exT = setInterval(() => { if (!S.ex) return clearInterval(exT); S.ex.t++; const c = $('#clock'); if (c) c.textContent = fmt(S.ex.t); }, 1000); render(); }
  function endEx() { clearInterval(exT); const a = { ...S.ex.a }; const right = EXQ.filter((q, i) => a[i] === q[2]).length; EXQ.forEach((q, i) => { if (a[i] !== q[2] && !S.mistakes.find((m) => m.q === q[0])) S.mistakes.push({ q: q[0], mine: a[i] != null ? q[1][a[i]] : 'No answer', right: q[1][q[2]] }); }); S.res = { a, m: { ...S.ex.m }, right, used: S.ex.t }; S.ex = null; render(); }
  function battle() { S.battle = { phase: 'search', i: 0, me: 0, op: 0, t: 20 }; render(); setTimeout(() => { if (!S.battle) return; S.battle.phase = 'vs'; render(); setTimeout(() => { if (!S.battle) return; S.battle.phase = 'play'; tick(); render(); }, 1500); }, 1700); }
  function tick() { clearInterval(bT); bT = setInterval(() => { const b = S.battle; if (!b || b.phase !== 'play') return clearInterval(bT); b.t--; if (b.t <= 0) nextR(false); else { const e = $('#main .timer'); if (e) e.textContent = String(b.t).padStart(2, '0') + 's'; } }, 1000); }
  function nextR(ok) { const b = S.battle; if (ok) b.me++; if (Math.random() < .5) b.op++; b.i++; b.t = 20; if (b.i >= 3) { b.phase = 'end'; clearInterval(bT); } render(); }

  /* ---------- overlays ---------- */
  const REP = { 'Explain simply': 'Think of RAM as your desk and the disk as a cupboard. Only the pages you are using stay on the desk.', 'Give a hint': 'Trace the reference string one step at a time. Write the frames after each reference and mark hits and faults.', 'Similar question': 'With 4 frames and 1 2 3 4 1 2 5 1 2 3 4 5, count FIFO faults, then compare with 3 frames.' };
  function drawer() {
    $('#drawer').innerHTML = `<div class="row dh"><b>Mentor</b><span class="chip">Viewing: ${S.route === 'study' ? 'OS · Virtual memory' : S.route[0].toUpperCase() + S.route.slice(1)}</span><span class="sp"></span><button class="ico" data-mentor>${ic('x')}</button></div><div class="msgs" id="msgs">${S.chat.map((m) => `<div class="msg ${m.ai ? 'ai' : 'me'}">${m.t}</div>`).join('')}</div><div class="dh2"><div class="row wrap" style="margin-bottom:8px">${Object.keys(REP).map((x) => `<span class="chip" data-ask="${x}">${x}</span>`).join('')}</div><form class="row" id="askf"><input class="field" id="askin" placeholder="Ask a doubt"><button class="btn pri">Send</button></form></div>`;
    const m = $('#msgs'); m.scrollTop = m.scrollHeight;
  }
  function ask(t) { S.chat.push({ t }); drawer(); setTimeout(() => { S.chat.push({ ai: 1, t: REP[t] || 'Good question. Start from the definition, then test it on a small example. Want a step-by-step walk-through?' }); drawer(); }, 450); }
  const CMDS = [['Today', 'today', 'overview'], ['Planner', 'today', 'planner'], ['Analytics', 'today', 'analytics'], ['Library', 'study', 'library'], ['Flashcards (18 due)', 'study', 'review'], ['Mistakes', 'study', 'mistakes'], ['Build a test', 'tests', 'build'], ['Take a timed set', 'ex', ''], ['History', 'tests', 'history'], ['Interview Mock Room', 'interview', 'mock'], ['Citadel Clash', 'clash', ''], ['Profile', 'profile', 'me'], ['Settings', 'profile', 'settings']];
  function cmdRender() { const q = $('#cmdin').value.toLowerCase(); const L = CMDS.filter((c) => c[0].toLowerCase().includes(q)); S.cmdSel = Math.min(S.cmdSel, Math.max(0, L.length - 1)); $('#cmdlist').innerHTML = L.map((c, i) => `<a class="${i === S.cmdSel ? 'sel' : ''}" data-cmdgo="${CMDS.indexOf(c)}">${ic('arrow', 14)}${c[0]}</a>`).join('') || '<div class="lbl" style="padding:14px 18px">No match</div>'; }
  function cmdOpen(o) { $('#cmd').classList.toggle('open', o); if (o) { $('#cmdin').value = ''; S.cmdSel = 0; cmdRender(); $('#cmdin').focus(); } }
  function cmdGo(i) { const [, r, s] = CMDS[i]; cmdOpen(false); if (r === 'ex') startEx(); else go(r, s || undefined); }
  function controls() {
    const o = (k, a) => `<div class="opts">${a.map(([v, l]) => `<button class="${S[k] === v ? 'on' : ''}" data-set="${k}|${v}">${l}</button>`).join('')}</div>`;
    $('#ctl').innerHTML = `<h4>Navigation for this design</h4>${o('nav', [['dock', 'Floating dock'], ['keys', 'Side keys'], ['strip', 'Top strip'], ['bar', 'Bottom bar'], ['cmd', 'Ask bar']])}<h4>Mode</h4><div class="opts"><button class="${!B.classList.contains('dark') ? 'on' : ''}" data-set="dark|false">Light</button><button class="${B.classList.contains('dark') ? 'on' : ''}" data-set="dark|true">Dark</button></div><h4>Try</h4><div class="opts"><button data-mentor>Mentor</button><button data-cmd>Ctrl K</button><button data-start-ex>Take a test</button></div><div class="lbl" style="margin-top:12px"><a href="index.html" style="text-decoration:underline">All designs</a> · everything is clickable</div>`;
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-go],[data-sub],[data-goto],[data-plan],[data-subject],[data-sec],[data-frame],[data-ans],[data-range],[data-filter],[data-set],[data-mentor],[data-cmd],[data-theme],[data-toast],[data-chip],[data-start-ex],[data-pick],[data-next],[data-prev],[data-mark],[data-clear],[data-jump],[data-end-ex],[data-flip],[data-card],[data-round],[data-mscore],[data-mnext],[data-battle],[data-bpick],[data-end-battle],[data-ask],[data-menu],[data-zoom],[data-story],[data-cmdgo],[data-lesson],[data-focus],[data-bm],[data-fix],[data-year],[data-notify],[data-share],[data-drill],[data-go-ex],#fab');
    if (!t) return; const d = t.dataset;
    if (t.id === 'fab') { controls(); $('#ctl').classList.toggle('open'); return; }
    if (d.menu) { S.menu = S.menu === d.menu ? null : d.menu; return render(); }
    if (d.zoom !== undefined) { S.zoom = d.zoom === '0' ? 1 : Math.max(.5, Math.min(1.6, (S.zoom || 1) + (+d.zoom) * .15)); const cv = $('#cvin'); if (cv) { cv.style.transform = `translate(${S.px || 0}px,${S.py || 0}px) scale(${S.zoom})`; $('#zl').textContent = Math.round(S.zoom * 100) + '%'; } return; }
    if (d.story) { S.story = Math.max(0, (S.story || 0) + +d.story); return render(); }
    if (d.go) { S.menu = null; return go(d.go, d.sub); }
    if (d.goto) { const [r, s] = d.goto.split('|'); S.menu = null; return go(r, s || undefined); }
    if (d.lesson !== undefined) { S.route = 'study'; S.sub = 'library'; S.subject = 0; S.sec = 2; S.frame = 0; return render(); }
    if (d.sub && !d.go) { S.sub = d.sub; S.subject = null; return render(); }
    if (d.plan !== undefined) { S.plan[+d.plan] = S.plan[+d.plan] ? 0 : 1; return render(); }
    if (d.subject !== undefined) { S.subject = +d.subject; S.sec = 0; S.quiz = null; S.frame = 0; return render(); }
    if (d.sec !== undefined) { S.sec = Math.max(0, Math.min(4, +d.sec)); if (S.sec === 4 && t.textContent.includes('Mark')) toast('Marked as read'); return render(); }
    if (d.frame) { S.frame = Math.max(0, Math.min(5, S.frame + +d.frame)); return render(); }
    if (d.ans) { S.quiz = { a: +d.ans }; if (+d.ans !== 1 && !S.mistakes.find((m) => m.q === EXQ[1][0])) S.mistakes.push({ q: EXQ[1][0], mine: ['LRU', 'FIFO', 'Optimal'][+d.ans], right: 'FIFO' }); return render(); }
    if (d.range) { S.range = +d.range; return render(); }
    if (d.filter) { S.filter = d.filter; return render(); }
    if (d.drill) return toast(d.drill + ' drill opens here');
    if (d.goEx !== undefined) return startEx();
    if (d.set) { const [k, v] = d.set.split('|'); if (k === 'dark') B.classList.toggle('dark', v === 'true'); else S[k] = v; render(); controls(); return; }
    if (d.mentor !== undefined) { $('#drawer').classList.toggle('open'); drawer(); return; }
    if (d.cmd !== undefined) return cmdOpen(true);
    if (d.theme !== undefined) { B.classList.toggle('dark'); render(); controls(); return; }
    if (d.toast) return toast(d.toast);
    if (d.chip !== undefined) return t.classList.toggle('on');
    if (d.startEx !== undefined) return startEx();
    if (d.pick !== undefined) { S.ex.a[S.ex.i] = +d.pick; return render(); }
    if (d.next !== undefined) { if (S.ex.i < EXQ.length - 1) S.ex.i++; return render(); }
    if (d.prev !== undefined) { if (S.ex.i > 0) S.ex.i--; return render(); }
    if (d.mark !== undefined) { S.ex.m[S.ex.i] = !S.ex.m[S.ex.i]; return render(); }
    if (d.clear !== undefined) { delete S.ex.a[S.ex.i]; return render(); }
    if (d.jump !== undefined) { S.ex.i = +d.jump; return render(); }
    if (d.endEx !== undefined) return endEx();
    if (d.flip !== undefined) { S.cards.flip = !S.cards.flip; return render(); }
    if (d.card) { S.cards[d.card === 'known' ? 'known' : 'again']++; S.cards.i++; S.cards.flip = false; return render(); }
    if (d.round) { S.mock = { round: d.round, q: 0, text: '', sc: null, t: 0 }; return render(); }
    if (d.mnext !== undefined) { S.mock.q++; S.mock.sc = null; S.mock.text = ''; S.mock.t = 0; return render(); }
    if (d.mscore !== undefined) { const v = $('#mans').value, w = v.trim() ? v.trim().split(/\s+/).length : 0, keys = ['index', 'tree', 'read', 'write', 'lock', 'cost', 'example', 'team', 'result', 'i ']; const hit = keys.filter((k) => v.toLowerCase().includes(k)).length; S.mock.sc = { c: Math.min(10, 2 + hit * 2), v: Math.min(10, 1 + hit * 2), d: w < 20 ? 3 : w < 45 ? 6 : w <= 120 ? 9 : 6 }; S.mock.text = v; return render(); }
    if (d.battle !== undefined) return battle();
    if (d.bpick !== undefined) return nextR(+d.bpick === EXQ[S.battle.i][2]);
    if (d.endBattle !== undefined) { S.battle = null; clearInterval(bT); return render(); }
    if (d.ask) return ask(d.ask);
    if (d.cmdgo) return cmdGo(+d.cmdgo);
    if (d.focus !== undefined) { B.classList.toggle('focus'); return toast(B.classList.contains('focus') ? 'Focus mode on (Esc to leave)' : 'Focus mode off'); }
    if (d.bm !== undefined) { S.bm = S.bm.includes('vm') ? [] : ['vm']; toast(S.bm.length ? 'Bookmarked' : 'Bookmark removed'); return render(); }
    if (d.fix !== undefined) { S.mistakes.splice(+d.fix, 1); toast('Marked fixed'); return render(); }
    if (d.year) { S.profile.year = d.year; return render(); }
    if (d.notify !== undefined) { S.profile.notify = !S.profile.notify; return render(); }
    if (d.share !== undefined) return toast('Result card copied');
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'cmdin') { S.cmdSel = 0; cmdRender(); }
    if (e.target.id === 'mans') { S.mock.text = e.target.value; wc(); }
    if (e.target.id === 'note') S.note = e.target.value;
    if (e.target.id === 'libq') { S.q = e.target.value; const p = e.target.selectionStart; render(); const f = $('#libq'); f.focus(); f.setSelectionRange(p, p); }
    if (e.target.id === 'pname') S.profile.name = e.target.value || 'Adil';
    if (e.target.id === 'hrs') { S.profile.hours = +e.target.value; e.target.previousElementSibling.querySelector('b').textContent = S.profile.hours; }
  });
  document.addEventListener('submit', (e) => { if (e.target.id === 'askf') { e.preventDefault(); const v = $('#askin').value.trim(); if (v) ask(v); } });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); return cmdOpen(!$('#cmd').classList.contains('open')); }
    if (S.route === 'today' && RX.home === 'stories' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.target.matches('input,textarea')) { S.story = Math.max(0, (S.story || 0) + (e.key === 'ArrowRight' ? 1 : -1)); return render(); }
    if (e.key === 'Escape') { if (B.classList.contains('win')) go('today'); cmdOpen(false); $('#drawer').classList.remove('open'); $('#ctl').classList.remove('open'); B.classList.remove('focus'); }
    if ($('#cmd').classList.contains('open')) { const n = $('#cmdlist').children.length; if (e.key === 'ArrowDown') { S.cmdSel = (S.cmdSel + 1) % n; cmdRender(); e.preventDefault(); } if (e.key === 'ArrowUp') { S.cmdSel = (S.cmdSel + n - 1) % n; cmdRender(); e.preventDefault(); } if (e.key === 'Enter') { const a = $('#cmdlist .sel'); if (a) cmdGo(+a.dataset.cmdgo); } return; }
    if (e.target.matches('input,textarea')) return;
    if (S.ex) { if (e.key === 'n') { if (S.ex.i < EXQ.length - 1) S.ex.i++; render(); } if (e.key === 'p') { if (S.ex.i > 0) S.ex.i--; render(); } if (e.key === 'm') { S.ex.m[S.ex.i] = !S.ex.m[S.ex.i]; render(); } if ('1234'.includes(e.key) && +e.key <= EXQ[S.ex.i][1].length) { S.ex.a[S.ex.i] = +e.key - 1; render(); } }
    if (S.route === 'study' && S.sub === 'review' && e.key === ' ') { e.preventDefault(); S.cards.flip = !S.cards.flip; render(); }
  });
  $('#cmd').addEventListener('click', (e) => { if (e.target.id === 'cmd') cmdOpen(false); });
  setInterval(() => { if (S.route === 'interview' && S.sub === 'mock') { S.mock.t = (S.mock.t || 0) + 1; const c = $('#mclock'); if (c) c.textContent = fmt(S.mock.t); } }, 1000);
  if (RX.pane) $('#drawer').classList.add('open', 'docked');
  render(); controls(); drawer();
})();
