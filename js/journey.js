/* ÈNVOQUE SELLER HANDBOOK: THE JOURNEY (scroll engine) */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- chapter rail ---------- */
  const secs = $$("main > section[data-name]");
  const rail = $(".rail");
  rail.innerHTML = secs.map(s => `<a href="#${s.id}" aria-label="${s.dataset.title}"><span>${s.dataset.name}</span></a>`).join("");
  const railA = $$("a", rail);

  /* ---------- intro: reveal, pointer parallax, countdown ---------- */
  const intro = $("#intro");
  addEventListener("load", () => setTimeout(() => intro.classList.add("go"), 150));
  setTimeout(() => intro.classList.add("go"), 900);
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    intro.addEventListener("pointermove", e => {
      const r = intro.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * -34; ty = ((e.clientY - r.top) / r.height - .5) * -24;
    });
    (function loop() { cx += (tx - cx) * .06; cy += (ty - cy) * .06; intro.style.setProperty("--mx", cx.toFixed(1) + "px"); intro.style.setProperty("--my", cy.toFixed(1) + "px"); requestAnimationFrame(loop); })();
  }
  const cd = $("#cd"), cdl = $("#cdl");
  function countdown(p) {                       /* p = 0 at the top, 1 when the intro has scrolled away */
    const t = Math.round(60 * (1 - clamp(p * 1.15)));
    cd.textContent = t === 0 ? "GO" : "T-" + String(t).padStart(2, "0");
    cdl.textContent = t === 0 ? "Launch" : "Countdown";
  }

  /* ---------- pinned beat sections (one routine, many sections) ---------- */
  const TRIOS = { meaning: ["Vogue implies bold design, cultural relevance, and confident, expressive style.", "To evoke is to stir emotion, bring forth value, and create moments that matter.", "To invoke is to activate growth, leadership, and motion in your investment journey."], expect: ["", "", ""] };
  const pinned = $$("section").filter(s => $(".pin .beat", s)).map(sec => {
    const beats = $$(".beat", sec), dots = $(".dots", sec), bg = $(".bgimg", sec);
    beats.forEach(() => dots.appendChild(document.createElement("i")));
    return { sec, beats, dotEls: $$("i", dots), bg, last: -1, trio: $$(".trio span", sec), trioLine: $("#trio-line", sec), lastTrio: -1,
      trioBeat: beats.findIndex(b => $(".trio", b)) };
  });
  /* which beats show the photographic backdrop (set per section so copy and look stay in one place) */
  const BG = { meaning: [1, 3], welcome: [1, 4], different: [1, 4], expect: [3, 5], experience: [2], fees: [3, 7], agentfees: [2, 6], gameplan: [4, 9], decisions: [2, 5], market: [2, 8], pricing: [2, 5], presentation: [1, 7], timeline: [2, 8], methods: [1], inspections: [3, 7], buyers: [2, 9] };
  const bgSet = id => BG[id] || [];
  /* the ground colour per beat travels the print's value ramp, chosen by what the beat says:
     pink = the hero word, night = quiet and serious, wine = reading, rose = energy, wine2 = authority */
  const GROUND = {
    meaning: ["pink", "wine2", "night", "wine", "rose", "wine2"],
    welcome: ["pink", "wine", "rose", "wine2", "night", "pink"],
    different: ["wine2", "night", "rose", "wine", "pink", "wine2", "night"],
    expect: ["night", "wine2", "wine", "rose", "night", "wine", "pink"],
    experience: ["pink", "wine2", "rose", "wine", "night", "pink"],
    fees: ["pink", "wine2", "rose", "wine", "night", "wine2", "rose", "wine", "night"],
    agentfees: ["pink", "wine2", "rose", "night", "wine2", "pink", "wine", "pink"],
    gameplan: ["pink", "wine2", "wine", "rose", "night", "wine2", "wine", "rose", "night", "pink"],
    decisions: ["wine2", "night", "rose", "wine", "night", "wine2", "wine", "rose", "wine2", "night", "wine", "pink"],
    market: ["pink", "night", "wine2", "wine", "rose", "pink", "wine2", "night", "wine", "wine2", "rose"],
    pricing: ["pink", "night", "wine", "wine2", "rose", "night", "wine2", "pink"],
    presentation: ["pink", "wine", "wine2", "night", "rose", "wine", "night", "wine2", "pink", "rose"],
    timeline: ["pink", "night", "wine2", "wine", "rose", "wine2", "night", "rose", "wine", "wine2", "night", "pink"],
    methods: ["pink", "wine2", "night", "wine2"],
    inspections: ["pink", "wine2", "night", "wine", "rose", "wine2", "night", "wine", "rose", "wine2", "pink"],
    buyers: ["pink", "night", "wine2", "rose", "wine", "night", "wine2", "wine", "night", "rose", "wine2", "wine", "night", "pink"]
  };

  /* ---------- the team: ten roles, tap to meet each one ---------- */
  const castBtns = $$(".cast ol button"), castDs = $$(".cast .role-d");
  function meet(i) {
    castBtns.forEach((b, k) => b.parentElement.classList.toggle("is-on", k === i));
    castDs.forEach((d, k) => { d.hidden = k !== i; });
  }
  castBtns.forEach((b, k) => b.addEventListener("click", () => meet(k)));
  if (castBtns.length) meet(0);

  /* ---------- five senses: five buttons, one line ---------- */
  const senseB = $$(".senses .tabs button"), senseL = $$(".senses .line");
  senseB.forEach(b => b.addEventListener("click", () => {
    const i = +b.dataset.i;
    senseB.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    senseL.forEach(l => { l.hidden = +l.dataset.i !== i; });
  }));

  /* ---------- mathematical vs emotional price: the handle only lights the printed sentence for each side ---------- */
  const pr = $("#pricer");
  if (pr) {
    const pa = $('.pricer .say [data-s="a"]'), pb = $('.pricer .say [data-s="b"]');
    const upd = () => { const v = +pr.value; pa.classList.toggle("is-lit", v <= 55); pb.classList.toggle("is-lit", v >= 45); };
    pr.addEventListener("input", upd); upd();
  }

  /* ---------- methods of sale: eight methods, Auction opens five pathways ---------- */
  const mBtns = $$(".meths ol button"), mDet = $$(".meths .mdet");
  function method(i) {
    mBtns.forEach((b, k) => b.parentElement.classList.toggle("is-on", k === i));
    mDet.forEach((d, k) => { d.hidden = k !== i; });
  }
  mBtns.forEach((b, k) => b.addEventListener("click", () => method(k)));
  if (mBtns.length) method(0);
  const pBtns = $$(".paths button"), pTxt = $$(".pathtext");
  pBtns.forEach(b => b.addEventListener("click", () => {
    const i = +b.dataset.p;
    pBtns.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    pTxt.forEach(t => { t.hidden = +t.dataset.p !== i; });
  }));

  /* ---------- the playbook: each card opens its secret tip ---------- */
  $$(".pbcard button.tip").forEach(b => b.addEventListener("click", () => {
    const open = b.getAttribute("aria-expanded") === "true";
    b.setAttribute("aria-expanded", String(!open));
    $("#" + b.getAttribute("aria-controls")).hidden = open;
  }));

  /* ---------- scroll loop ---------- */
  let ticking = false;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  function frame() {
    ticking = false;
    const vh = innerHeight, y = scrollY, H = document.documentElement.scrollHeight - vh;
    document.documentElement.style.setProperty("--sp", H > 0 ? (y / H).toFixed(4) : 0);
    countdown(clamp(y / (intro.offsetHeight * .9)));

    /* only the section that is on screen may drive its beats (a section below clamps to 0 and would light beat 1 underneath) */
    pinned.forEach(p => {
      const r = p.sec.getBoundingClientRect();
      const on = r.top < vh && r.bottom > 0;
      if (!on) return;
      const prog = clamp(-r.top / (r.height - vh));
      const n = p.beats.length;
      const i = Math.min(n - 1, Math.floor(prog * n));
      if (i !== p.last) {
        p.last = i;
        p.beats.forEach((b, k) => b.classList.toggle("is-on", k === i));
        p.dotEls.forEach((d, k) => d.classList.toggle("is-on", k === i));
        p.bg.style.opacity = bgSet(p.sec.id).includes(i) ? 1 : 0;
        const g = (GROUND[p.sec.id] || [])[i]; if (g) $(".pin", p.sec).dataset.g = g;
      }
      /* the six experience moments light one by one on their own beat */
      const mo = $$(".moments li", p.sec);
      if (mo.length) {
        const mb = p.beats.findIndex(b => $(".moments", b));
        if (i === mb) { const lit = Math.min(mo.length, Math.floor(clamp(prog * n - i) * (mo.length + 1.2))); mo.forEach((m, k) => m.classList.toggle("is-lit", k < lit)); }
      }
      const clk = $$(".clock li", p.sec);
      if (clk.length) {
        const stopOf = b => ({ 5: 1, 6: 2, 7: 3, 9: 4, 10: 5 })[b] || 0;
        let here = 0; for (let b = 0; b <= i; b++) here = Math.max(here, stopOf(b));
        clk.forEach((li, k) => { li.classList.toggle("is-here", k + 1 === here); li.classList.toggle("is-done", k + 1 < here); });
      }
      const trk = $$(".track li", p.sec);
      if (trk.length) {
        const stopOf = b => ({ 1: 1, 2: 2, 3: 3, 6: 4, 7: 5, 8: 6 })[b] || 0;
        let here = 0; for (let b = 0; b <= i; b++) here = Math.max(here, stopOf(b));
        if (i === 0) here = 0;
        trk.forEach((li, k) => { li.classList.toggle("is-here", k + 1 === here); li.classList.toggle("is-done", k + 1 < here); });
      }
      if (p.trio.length && i === p.trioBeat) {
        const local = clamp((prog * n - i));
        const lit = Math.min(3, Math.floor(local * 3.6));
        if (lit !== p.lastTrio) {
          p.lastTrio = lit;
          p.trio.forEach((s, k) => s.classList.toggle("is-lit", k < lit));
          if (p.trioLine) p.trioLine.textContent = lit > 0 ? ((TRIOS[p.sec.id] || [])[lit - 1] || "") : "";
        }
      }
    });

    /* current chapter in the header and the rail */
    let cur = 0;
    secs.forEach((s, k) => { const r = s.getBoundingClientRect(); if (r.top <= vh * .5) cur = k; });
    railA.forEach((a, k) => a.classList.toggle("is-on", k === cur));
    $("#chapname").textContent = secs[cur].dataset.name;
    const cr = secs[cur].getBoundingClientRect();
    $(".chapnow b i").style.setProperty("--p", clamp(-cr.top / Math.max(1, cr.height - vh)).toFixed(3));
    /* light surfaces flip the header and rail to a dark ink via data-light */
    const light = secs[cur].hasAttribute("data-light");
    $(".top").classList.toggle("is-light", light); rail.classList.toggle("is-light", light);
  }
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  req();

  /* ---------- reveals ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .15 });
  $$(".reveal").forEach(el => io.observe(el));
})();
