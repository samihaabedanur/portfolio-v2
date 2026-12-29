/* The scroll story. Everything on the two stages is a function of how far the page is scrolled:
   opening → zoom into a letter → about, and then projects → AI projects → zoom into "resume". */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), part = (x, a, b) => clamp((x - a) / (b - a)), soft = k => k * k * (3 - 2 * k), out = k => 1 - (1 - k) ** 3;

  /* ---- where things happen, in screen heights ---- */
  const T = { zoom: [.08, 1.2], about: [1.16, 2.05], first: 2.6 }, STEP = .42, GROW = 1.5;
  const intro = $("#intro"), works = $("#works"), P = SITE.list, A = AIS.list, N = P.length, K = SITE.main, M = A.length, count = () => other ? N - K : K + M;
  // scrolling goes through the selected projects and the AI projects. "Other projects" has its own scroll, and only its button opens it
  let other = false, last = 0;
  let H = innerHeight; const size = () => { last = (count() - 1) * STEP; H = $(".scene").offsetHeight; intro.style.height = (T.first + 1) * H + "px"; works.style.height = (last + .35 + GROW + 1) * H + "px"; }, group = v => { if (v !== other) { other = v; size(); } };

  /* ---- the name: letters roll up one after the other ---- */
  const name = $(".myname"), text = name.textContent; name.setAttribute("aria-label", text); name.innerHTML = [...text].map((c, i) => c === " " ? '<span class="gap" aria-hidden="true"></span>' : `<span aria-hidden="true" style="--i:${i}">${c}</span>`).join("");
  const word = $(".last"); word.innerHTML = [...word.textContent].map(c => `<span>${c}</span>`).join("");

  /* a list that turns with the scroll: the name in front stays in the middle. The pointer can also light up a name */
  const wheel = (el, names) => { el.innerHTML = names.map(([t, h, k]) => `<li><a href="${h}">${t}<small>${k}</small></a></li>`).join(""); const links = $$("a", el); let over = -1, seen = "";
    links.forEach((a, i) => { a.onpointerenter = e => { if (e.pointerType === "mouse") over = i; draw(true); }; a.onpointerleave = () => { over = -1; draw(true); }; a.onfocus = () => { if (a.matches(":focus-visible")) { over = i; draw(true); } }; a.onblur = () => { over = -1; draw(true); }; });
    return x => { const lit = over >= 0 ? over : Math.round(x), key = lit + "|" + x.toFixed(3); if (key !== seen) { seen = key; el.style.transform = `translateY(${-(x + .5) * 1.06}em)`; links.forEach((a, i) => { a.style.setProperty("--o", i === lit ? 1 : Math.max(.26, .58 - Math.abs(i - x) * .07)); i === lit ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); }); } return lit; }; };
  const wheels = $$(".work .wheel"), [w1, w2, wo] = wheels, row = p => [p.title, "#" + p.id, p.type], turnP = wheel(w1, P.slice(0, K).map(row)), turnO = wheel(wo, P.slice(K).map(row)), turnA = wheel(w2, A.map(e => [e.title, "#ai-" + e.id, e.year]));

  /* ---- the pictures behind the projects ---- */
  const show = $(".show1"), pics = P.map((p, i) => { const g = new Image(); g.className = "shot"; g.alt = ""; g.tabIndex = -1; g.decoding = "async"; g.dataset.src = `images/stage/${p.id}.webp?v=6`; show.append(g); return g; }); show.append(...AIS.cards); const shots = [...pics, ...AIS.cards];
  const load = i => { for (const j of [i, i + 1, i - 1, ...pics.keys()]) { const g = pics[j]; if (g && g.dataset.src) { g.src = g.dataset.src; delete g.dataset.src; g.decode().catch(() => {}); } } };
  const info = $(".info p"), open = $(".info a"), tabs = $$(".tabs button"); let front = -1;
  const put = (i, visible) => { if (visible) AIS.play(i >= N ? i - N : -1); else AIS.play(-1); if (i === front) return; front = i; load(i); shots.forEach((s, j) => s.classList.toggle("on", j === i)); const ai = i >= N, e = ai ? A[i - N] : P[i];
    info.innerHTML = `${e.subtitle}<span>${ai ? e.year : `${e.kind}, ${e.year}`}</span>`; open.href = (ai ? "#ai-" : "#") + e.id; open.setAttribute("aria-label", "Open " + e.title); };

  /* zoom into the thick stroke of a letter until its colour fills the screen */
  // offset… and not getBoundingClientRect: the letters may still be rolling up while this is measured
  const stem = (el, letter, at) => { const f = parseFloat(getComputedStyle(el).fontSize), x = letter.offsetLeft + f * at[0], y = letter.offsetTop + letter.offsetHeight * at[1]; return { x, y, cx: el.offsetLeft + x, cy: el.offsetTop + y, big: innerWidth * 1.5 / (f * .13) }; };
  const grow = (el, s, k) => { const z = s.big ** k, m = soft(clamp(k * 1.5)); el.style.transformOrigin = `${s.x}px ${s.y}px`; el.style.transform = `translate(${(innerWidth / 2 - s.cx) * m}px,${(H / 2 - s.cy) * m}px) scale(${z})`; };
  let nameStem, wordStem; const measure = () => { nameStem = stem(name, name.children[8], [.135, .55]); wordStem = stem(word, word.children[3], [.135, .6]); draw(true); };

  const hero = $(".hero"), man = $(".portrait"), about = $(".about"), [left, right] = about.children, bar = $(".bar"), cv = $("#cv"), contact = $("#contact"), extra = $$(".roles,.see");
  let y = scrollY, was = "";
  function draw(force) {
    const key = y + "|" + H; if (!force && key === was) return; was = key;
    const s = y / H, w = (y - works.offsetTop) / H, a = part(s, ...T.zoom), k = still ? 0 : a;
    if (s < T.first + 1) {
      if (nameStem) k > 0 ? grow(name, nameStem, k ** 1.25) : name.style.transform = "";
      man.style.opacity = 1 - part(a, .1, .36); man.style.transform = `translateX(-50%) scale(${1 + k * .5})`; for (const e of extra) { e.style.opacity = 1 - part(a, 0, .16); e.style.visibility = a > .16 ? "hidden" : ""; }
      name.classList.toggle("solid", a > .36);
      const b = part(s, ...T.about), e = still ? +(b > .5) : out(b); about.style.visibility = b ? "visible" : ""; hero.style.visibility = e === 1 ? "hidden" : ""; left.style.transform = `translateX(${-101 * (1 - e)}%)`; right.style.transform = `translateX(${101 * (1 - e)}%)`;
    }
    if (other && w < -1) group(false); // back up at "about me": the gallery starts again with the selected projects
    if (w > -1.2 && w < last + GROW + 1.5) {
      const x = clamp(w / STEP, 0, count() - 1), zone = other ? 2 : x >= K - .5 ? 1 : 0; wheels.forEach((e, i) => { e.classList.toggle("off", i !== zone); e.inert = i !== zone; }); tabs.forEach((t, i) => t.setAttribute("aria-pressed", i === zone));
      const p = turnP(clamp(x, 0, K - 1)), q = turnA(clamp(x - K, 0, M - 1)), o = turnO(clamp(x, 0, N - K - 1)), g = part(w, last + .3, last + .35 + GROW); put([p, N + q, K + o][zone], w > -.7 && g < .6);
      word.style.visibility = g ? "visible" : ""; word.style.opacity = part(g, 0, .12); if (wordStem) still ? (word.style.transform = "") : grow(word, wordStem, part(g, .12, 1) ** 1.25); show.style.opacity = 1 - part(g, 0, .3) * .55; $(".front").style.opacity = 1 - part(g, 0, .14); $(".front").style.visibility = g > .14 ? "hidden" : "";
    } else if (front >= 0) put(front, false);
    const cy = cv.offsetTop - y, ky = contact.offsetTop - y, dark = (!still && a > .8 && part(s, ...T.about) < .55) || (w > -.04 && w < last + .3 + GROW * .8 && cy > 40) || ky < 40; bar.classList.toggle("light", dark);
  }

  /* the drawing follows the scroll with a little delay, so a wheel with steps also looks smooth */
  let run = 0, then = 0; const loop = () => { const n = performance.now(), d = scrollY - y; y = still || Math.abs(d) < .4 ? scrollY : y + d * (1 - Math.exp(-Math.max(8, n - then) / 95)); then = n; draw(); run = y === scrollY ? 0 : requestAnimationFrame(loop); }, wake = () => { if (run) return; then = performance.now(); run = requestAnimationFrame(loop); };
  addEventListener("scroll", wake, { passive: true }); let wide = 0; const fit = () => { if (innerWidth === wide && Math.abs($(".scene").offsetHeight - H) < 1 && wide) return; wide = innerWidth; size(); y = scrollY; measure(); }; addEventListener("resize", fit);
  const jump = to => { scrollTo({ top: to, behavior: "instant" }); y = scrollY; draw(true); };

  /* going somewhere: a curtain closes, the page moves, the curtain opens */
  const PLACE = { home: () => 0, about: () => (T.first - .25) * H, work: () => works.offsetTop + 1, other: () => works.offsetTop + 1, lab: () => works.offsetTop + K * STEP * H + 1, cv: () => cv.offsetTop, contact: () => contact.offsetTop }, curtain = $(".curtain"); let moving = false;
  const land = id => { group(id === "other"); jump(PLACE[id]()); };

  /* the menu: the contents page opens over whatever is on the screen */
  const menu = $("#menu"), burger = $(".burger"), label = $("span", burger), root = document.documentElement;
  const shown = v => { if (v === root.classList.contains("menu")) return; root.classList.toggle("menu", v); menu.inert = !v; burger.setAttribute("aria-expanded", v); label.textContent = label.dataset.t = v ? "Close" : "Menu";
    if (v) { const at = [["contact", 0], ["cv", 0], ["lab", -.3 * H], ["work", 0], ["about", -.5 * H]].find(([id, d]) => !(other && id === "lab") && scrollY + H * .3 >= PLACE[id]() + d)?.[0]; for (const a of $$("a", menu)) a.hash === "#" + at ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); } };
  burger.onclick = () => shown(!root.classList.contains("menu")); menu.addEventListener("click", e => { if (!e.target.closest("a")) shown(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && root.classList.contains("menu")) { e.stopImmediatePropagation(); shown(false); burger.focus(); } }, true);

  async function go(id) { if (moving) return; if (still) { shown(false); return land(id); } moving = true; const done = (a, ms) => Promise.race([a.finished, new Promise(r => setTimeout(r, ms))]).then(() => a.finish()), o = { duration: 460, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" };
    curtain.style.transformOrigin = "50% 100%"; await done(curtain.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], o), 560); shown(false); land(id); curtain.style.transformOrigin = "50% 0"; await done(curtain.animate([{ transform: "scaleY(1)" }, { transform: "scaleY(0)" }], { ...o, delay: 90 }), 700); moving = false; }
  document.addEventListener("click", e => { const l = e.target.closest?.("a[href^='#']"); if (!l || e.ctrlKey || e.metaKey || e.shiftKey) return; const id = l.hash.slice(1);
    if (PLACE[id]) { e.preventDefault(); try { history.pushState(null, "", l.hash); } catch {} go(id); } else if (id.startsWith("ai-")) { e.preventDefault(); AIS.open(A.findIndex(a => "ai-" + a.id === id)); } });
  tabs[0].onclick = () => go("work"); tabs[1].onclick = () => go("lab"); tabs[2].onclick = () => go("other");
  // used by the pages that float over the site: bring a project to the front and hand over its picture
  const bring = i => { const o = i >= K && i < N; group(o); jump(works.offsetTop + (o ? i - K : i < K ? i : i - N + K) * STEP * H + 1); return shots[i]; }; SITE.front = i => bring(i); SITE.frontAI = i => bring(N + i);

  $(".show1").style.cursor = "pointer"; $(".show1").onclick = () => open.click();
  fit(); document.fonts.ready.then(measure); addEventListener("load", () => { measure(); const id = location.hash.slice(1); if (PLACE[id]) land(id); }, { once: true });
  addEventListener("popstate", () => { const id = location.hash.slice(1) || "home"; if (PLACE[id] && !document.documentElement.classList.contains("reading")) { shown(false); land(id); } });

  /* contact */
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, ICON = {
    LinkedIn: svg('<rect x="3.500" y="3.500" width="17" height="17" rx="3"/><path d="M8 11v5.500M8 7.700v.1M11.700 16.500V11M11.700 13.300c.5-3 4.600-3.200 4.600.2v3"/>'),
    GitHub: svg('<path d="M9.500 20.500v-3c-3.500.9-4.300-1.600-5.500-2.200M14.500 20.500v-3.400c0-1-.1-1.500-.6-2 2.900-.3 5.100-1.500 5.100-5.200 0-1.300-.4-2.300-1.200-3.100.3-.9.2-2-.2-3-1.200 0-2.300.7-3.200 1.300a11 11 0 0 0-4.800 0C8.700 4.500 7.600 3.800 6.400 3.800c-.4 1-.5 2.100-.2 3C5.400 7.600 5 8.600 5 9.900c0 3.700 2.200 4.900 5.100 5.200-.4.4-.6 1-.6 1.700"/>'),
    Behance: svg('<path d="M3 6.500h4.800a2.700 2.700 0 0 1 0 5.400H3zM3 11.900h5.300a2.900 2.900 0 0 1 0 5.700H3zM14.500 6.800h5M13.500 14h7.600c0-5-7.600-5-7.600 0s6 4.700 7.300 1.700"/>'),
    Instagram: svg('<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.800 7.200v.1"/>') };
  $("#social").innerHTML = SITE.SOCIAL.filter(s => s.url).map(s => `<li><a href="${s.url}"${s.url.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}><i>${ICON[s.name]}</i><b>${s.name}</b><span>${s.text || s.name}</span></a></li>`).join("");
})();
