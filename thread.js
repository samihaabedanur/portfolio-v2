/* The slideshow pages, and A Thread Story, an interior project shown as a slideshow. Texts and drawings from "Portfolio_Interior.pptx", slides 16 to 18.
   The page is tall and the slides stand still in it: scrolling, the arrows, the arrow keys or a swipe bring the next slide.
   It also moves on by itself until someone takes over. */
(() => {
  const STEP = .6; // how far to scroll for one slide, in heights of the page
  // the pieces of a slide; D is the folder with the images
  const tools = D => {
    const img = (f, alt, w, h, c = "") => `<img${c && ` class="${c}"`} src="${D}${f}" alt="${alt}" width="${w}" height="${h}" style="--r:${(w / h).toFixed(4)}" loading="lazy" draggable="false">`;
    const slide = (name, c, h) => ({ name, html: `<section class="slide ${c}" aria-label="${name}">${h}</section>` });
    const full = (name, f, alt, w, h) => slide(name, "bleed", `${img(f, alt, w, h)}<h2>${name}</h2>`);
    const whole = (name, line, f, alt, w, h) => slide(name, "whole1", `<div><h2>${name}</h2><p>${line}</p></div>${img(f, alt, w, h)}`);
    const note = (pic, t) => `<figure>${pic}<figcaption>${t}</figcaption></figure>`;
    const cover = (p, alt, w, h, c = "cover1") => slide("Opening", c, `<img class="lead1" src="${D}main.jpg?v=5" alt="${alt}" width="${w}" height="${h}"><div><h1>${p.title}</h1><p>${p.subtitle}</p></div>`);
    const facts = p => `<dl>${Object.entries(p.facts).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
    return { img, slide, full, whole, note, cover, facts };
  };
  const { img, slide, full, whole, note } = tools("images/thread-story/"), D = "images/thread-story/";
  const ROOMS = [["Kitchenette", 51, 17], ["Coffee corner", 50.6, 36.5], ["Main office", 77.6, 33], ["Staff room", 14.2, 50], ["Reception", 30.7, 61], ["Waiting room", 49.4, 57], ["Meeting room", 73, 59], ["Break room", 14.5, 78], ["WC", 29.5, 76]];

  const slides = p => { const T = Object.fromEntries(p.text); return [
    slide("Opening", "cover1", `<img class="lead1" src="${D}main.jpg?v=5" alt="Reception and waiting area with a ribbed wooden ceiling, an orange armchair and racks of clothes" width="2400" height="1350"><div><h1>${p.title}</h1><p>${p.subtitle}</p></div>`),
    slide("The story", "story", `<div><h2>The story</h2><p>${p.summary}</p><dl>${Object.entries(p.facts).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div>${note(img("weavers.webp", "Drawing of two weavers stretching coloured threads on a loom", 608, 425), T.Hands)}`),
    slide("The ceiling", "ceiling", `<div class="c1"><h2>The ceiling design</h2><p>${T["The ceiling design"]}</p>${note(img("anchor.webp", "Threads tied to a row of metal rings in the ground", 640, 640, "round"), T.Anchor)}</div>${img("mural.webp", "Pencil drawing of the thread mural, a long curtain of threads that hangs from a winding red line", 966, 1433, "mural")}<div class="c2">${note(img("loom.webp", "Drawing of two people working at a large loom", 608, 459), T.Rhythm)}${note(img("shelves.webp", "Shoes on a table under crossing threads that carry small shelves", 640, 640, "round"), T.Partition)}</div>`),
    slide("Ground floor plan", "floor", `<div class="map1">${img("plan.webp", "Watercolour plan of the ground floor, with the thread ceiling drawn over it", 1330, 1024)}${ROOMS.map(([n, x, y], i) => `<span style="left:${x}%;top:${y}%;--i:${i}">${n}</span>`).join("")}</div><div><h2>Ground floor plan</h2><p>The thread ceiling winds from the reception over the waiting area to the meeting room.</p></div>`),
    slide("Reception desk", "desk1", `<div><h2>The reception desk</h2><p>${T["The reception desk"]}</p><div class="four">${[[510, 795], [509, 795], [510, 734], [509, 734]].map(([w, h], i) => img(`desk-${i + 1}.webp`, `Sketch ${i + 1} of the desk`, w, h)).join("")}</div></div>${img("desk.webp", "The desk with its curved top, wooden front and concrete wall", 629, 825, "solo")}`),
    whole("Reception", "The desk stands between the waiting area and the staff room.", "reception.jpg?v=2", "The reception desk with the waiting area on the left and the staff room behind", 2336, 1728),
    full("Meeting room", "meeting.jpg", "Long table between racks of clothes under a curved grid ceiling with round lamps", 1600, 900),
    slide("Meeting room, details", "two1", note(img("showroom.jpg?v=2", "The meeting room seen through its red and wooden screens", 2400, 1598), "The meeting room behind its screens") + note(img("meeting-2.jpg", "The end wall of the meeting room, framed by curved wooden ribs", 1472, 900), "The end wall, framed in curved ribs")),
    slide("Main office", "two1 office1", `<div class="over"><h2>Main office</h2><p>${T["Main office"]}</p></div>${note(img("office.jpg", "Desk in front of a lit bookcase, between tall curtains", 648, 441), "The desk")}${note(img("sofa.jpg?v=2", "White sofa with cushions in front of a tiled wall, lit shelves and plants", 2130, 1854), "The sofa")}`),
    slide("Coffee bar", "coffee1", `${img("coffee-sketch.webp", "Watercolour sketch of the coffee bar", 859, 1249)}${img("coffee.jpg?v=2", "The coffee bar with a brick wall, shelves and pink stools", 2024, 1984)}<div><h2>The coffee bar</h2><p>${T["The coffee bar"]}</p></div>`),
    whole("Our journey, our people", "A white tiled wall for the story of the team, and a tree that grows through the table.", "journey.jpg?v=2", "Open space with a tree growing through a round table, in front of a white tiled wall", 2176, 1918),
    full("Staff room", "staff.jpg?v=2", "Desks along the windows and an open shelf with rolls of fabric and thread", 2400, 1350),
  ]; };

  const icon = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`, PAUSE = "M9 6v12M15 6v12", PLAY = "M9 6l9 6-9 6z";
  const deck = slides => ({
    html: p => { const l = slides(p); return `<div class="deck" style="--n:${l.length};--step:${STEP}" role="group" aria-roledescription="slideshow" aria-label="${p.title}"><div class="still1"><div class="reel1">${l.map(s => s.html).join("")}</div>
      <div class="deckbar"><button aria-label="Previous slide">${icon("M14.5 6l-6 6 6 6")}</button><button>${icon(PAUSE)}</button><button aria-label="Next slide">${icon("M9.5 6l6 6-6 6")}</button><p><b>1</b> / ${l.length}</p></div><i class="line1"></i></div></div>`; },
    run: (art, still) => {
      const $ = s => art.querySelector(s), deck = $(".deck"), reel = $(".reel1"), all = [...reel.children], [prev, hold, next] = art.querySelectorAll(".deckbar button"), num = $(".deckbar b"), last = all.length - 1;
      let at = -1, on = !still, since = performance.now();
      const label = () => { hold.setAttribute("aria-label", on ? "Pause the slideshow" : "Play the slideshow"); hold.querySelector("path").setAttribute("d", on ? PAUSE : PLAY); }, stop = () => { if (on) { on = false; label(); } }; label();
      const draw = () => { const i = Math.max(0, Math.min(last, Math.round(art.scrollTop / (art.clientHeight * STEP)))); if (i === at) return; at = i; since = performance.now(); num.textContent = i + 1; deck.style.setProperty("--at", i); all.forEach((e, j) => { e.classList.toggle("on", j === i); e.setAttribute("aria-hidden", j !== i); if (Math.abs(j - i) < 3) e.querySelectorAll("img").forEach(g => g.loading = "eager"); }); prev.disabled = !i; next.disabled = i === last; };
      const to = i => { art.scrollTo({ top: Math.max(0, Math.min(last, i)) * art.clientHeight * STEP, behavior: "instant" }); draw(); };
      art.addEventListener("scroll", draw, { passive: true }); art.addEventListener("rewind", () => { reel.style.transition = "none"; to(0); void reel.offsetWidth; reel.style.transition = ""; });
      let h = 0; new ResizeObserver(() => { if (h && art.clientHeight && h !== art.clientHeight && art.scrollTop <= last * h * STEP + 2) art.scrollTop = at * art.clientHeight * STEP; h = art.clientHeight; }).observe(art);
      prev.onclick = () => { stop(); to(at - 1); }; next.onclick = () => { stop(); to(at + 1); }; hold.onclick = () => { on = !on; since = performance.now(); if (on && at === last) to(0); label(); };
      art.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); stop(); to(at + d); } }); art.addEventListener("wheel", stop, { passive: true });
      let x = null, y = 0; deck.addEventListener("touchstart", e => { stop(); x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true }); deck.addEventListener("touchend", e => { if (x === null) return; const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; x = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) to(at - Math.sign(dx)); }, { passive: true });
      setInterval(() => { if (!art.isConnected || !art.clientHeight || document.hidden || document.documentElement.classList.contains("menu")) { since = performance.now(); return; } if (on && at < last && performance.now() - since > 6500) to(at + 1); if (on && at === last) stop(); }, 400); draw();
    } });
  FEATURE["thread-story"] = deck(slides); window.DECK = { tools, deck };
})();
