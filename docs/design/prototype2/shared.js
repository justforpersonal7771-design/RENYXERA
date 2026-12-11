/* Shared behaviour for the prototype2 concepts: a lesson/quiz overlay, a Mentor chat, a command bar, plan ticking, theme toggle. Markup hooks: [data-quiz], [data-tick], [data-mentor], [data-theme], #cmd. */
(function () {
  const Q = [["Which policy can show Belady's anomaly?", ["LRU", "FIFO", "Optimal"], 1, "FIFO. LRU and Optimal are stack algorithms, so more frames never hurt."], ["A TLB miss is the same as a page fault.", ["True", "False"], 1, "False. A TLB miss only means the entry is not cached; the page can still be in memory."], ["Thrashing means…", ["High CPU use", "Too many page faults", "A slow disk"], 1, "Too many page faults: the system spends its time swapping."]];
  const el = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };
  const css = document.createElement("style");
  css.textContent = `.sx-ov{position:fixed;inset:0;z-index:100;display:none;place-items:center;background:rgba(8,10,20,.55);padding:16px}.sx-ov.open{display:grid}
.sx-box{width:min(620px,100%);max-height:92vh;overflow:auto;background:var(--sx-bg,#fff);color:var(--sx-ink,#111);border-radius:var(--sx-r,22px);padding:26px;box-shadow:0 40px 90px -30px rgba(0,0,0,.6);border:var(--sx-bd,0)}
.sx-box h2{font:600 24px Sora,sans-serif;letter-spacing:-.03em;margin:4px 0 14px}.sx-k{font:700 12px Manrope;letter-spacing:.12em;text-transform:uppercase;opacity:.6}
.sx-o{display:flex;gap:12px;align-items:center;width:100%;text-align:left;padding:13px 15px;margin-top:9px;border-radius:calc(var(--sx-r,22px) * .5);border:1.5px solid currentColor;font:700 15px Manrope;background:transparent;color:inherit;cursor:pointer;opacity:.92}
.sx-o:hover{background:rgba(127,127,127,.14)}.sx-o.ok{background:#1f9d62;border-color:#1f9d62;color:#fff}.sx-o.no{background:#d64545;border-color:#d64545;color:#fff}
.sx-fb{margin-top:14px;font-weight:700;line-height:1.5}.sx-x{float:right;font-size:22px;background:none;border:0;color:inherit;cursor:pointer}
.sx-chat{position:fixed;right:18px;bottom:18px;z-index:90;width:340px;max-width:calc(100vw - 36px);background:var(--sx-bg,#fff);color:var(--sx-ink,#111);border-radius:var(--sx-r,22px);padding:16px;box-shadow:0 24px 60px -20px rgba(0,0,0,.5);display:none;border:var(--sx-bd,0)}.sx-chat.open{display:block}
.sx-chat p{margin-top:8px;padding:10px 12px;border-radius:14px;background:rgba(127,127,127,.15);font:500 14px/1.5 Manrope}.sx-chat input{width:100%;margin-top:10px;height:40px;border-radius:12px;border:1.5px solid rgba(127,127,127,.5);padding:0 12px;background:transparent;color:inherit;font:inherit}
.sx-toast{position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:120;background:#111;color:#fff;padding:10px 16px;border-radius:999px;font:700 13px Manrope;display:none}.sx-toast.show{display:block}`;
  document.head.appendChild(css);
  const ov = el('<div class="sx-ov" id="sxov"><div class="sx-box" id="sxbox"></div></div>');
  const chat = el('<div class="sx-chat" id="sxchat"><button class="sx-x" data-sxclose>×</button><b>Mentor</b><p id="sxrep">Ask a doubt about what you are reading. I can explain, hint or quiz you.</p><input id="sxin" placeholder="Ask a doubt, press Enter"></div>');
  const toast = el('<div class="sx-toast" id="sxtoast"></div>');
  document.body.append(ov, chat, toast);
  window.sxToast = (t) => { toast.textContent = t; toast.className = "sx-toast show"; clearTimeout(window.__st); window.__st = setTimeout(() => toast.className = "sx-toast", 1700); };
  function quiz(i) {
    const q = Q[i % Q.length];
    document.getElementById("sxbox").innerHTML = `<button class="sx-x" data-sxclose>×</button><div class="sx-k">Check yourself · Operating Systems</div><h2>${q[0]}</h2>${q[1].map((t, k) => `<button class="sx-o" data-sxa="${k}">${"ABC"[k]} · ${t}</button>`).join("")}<div class="sx-fb" id="sxfb"></div>`;
    ov.classList.add("open"); ov.dataset.q = i;
  }
  const REP = { explain: "Think of RAM as your desk and the disk as a cupboard. Only what you are working on stays on the desk.", hint: "Trace the reference string one step at a time and mark each hit and fault.", similar: "With 4 frames and 1 2 3 4 1 2 5 1 2 3 4 5, count FIFO faults. Compare with 3 frames." };
  function ask(v) { const k = Object.keys(REP).find((x) => v.toLowerCase().includes(x)); document.getElementById("sxrep").textContent = k ? REP[k] : "Good question. Start from the definition, then test it on a small example."; chat.classList.add("open"); }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-quiz],[data-sxclose],[data-sxa],[data-tick],[data-mentor],[data-theme],[data-toast]");
    if (!t) { if (e.target === ov) ov.classList.remove("open"); return; }
    const d = t.dataset;
    if (d.quiz !== undefined) quiz(+d.quiz);
    else if (d.sxclose !== undefined) { ov.classList.remove("open"); chat.classList.remove("open"); }
    else if (d.sxa !== undefined) { const q = Q[+ov.dataset.q % Q.length]; const k = +d.sxa; document.querySelectorAll(".sx-o").forEach((o, j) => { if (j === q[2]) o.classList.add("ok"); else if (j === k) o.classList.add("no"); }); document.getElementById("sxfb").textContent = (k === q[2] ? "Correct. " : "Not quite. ") + q[3]; }
    else if (d.tick !== undefined) { t.classList.toggle("done"); document.dispatchEvent(new CustomEvent("sx-tick")); }
    else if (d.mentor !== undefined) chat.classList.toggle("open");
    else if (d.theme !== undefined) { document.body.classList.toggle("dark"); document.dispatchEvent(new CustomEvent("sx-theme")); }
    else if (d.toast) sxToast(d.toast);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { ov.classList.remove("open"); chat.classList.remove("open"); } });
  document.getElementById("sxin").addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.value.trim()) { ask(e.target.value); e.target.value = ""; } });
  window.sxAsk = ask;
})();
