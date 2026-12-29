/* AI projects: a playing video for each on the stage. A click opens the project on a floating page with
   four ways to look at it: the presentation, the working model, the code and the repository.
   ---- Samiha: one entry below is one project, in the order of the gallery ----
   title, subtitle, year (the word under the dot) · card: the moving background, a video or "~name" for a drawn one in slides.js
   idea: one or two sentences · facts: short lines, name and text · links: name and address
   live: the working model in lab-live.js, and the line under it · code: file, address, what it does, the lines as they are in the repository
   git: repository, commits, languages in percent, folders with what is in them; the numbers are from 24 December 2026
   steps: the slides of the presentation, [title, clip, text, background]. A clip x is images/lab/x.mp4 and x.poster.webp; "~x" is a slide drawn in slides.js */
(() => {
  const RAW = String.raw, D = "images/lab/", G = "https://github.com/", R = G + "iaac-maai/2627-t1-aim1-g02-", B = "https://blog.iaac.net/", PAPER = "#f3f0ea";
  const LAB = [
    { title: "Fitwell", id: "fitwell", subtitle: "Materials that fit your project", year: "Prototype", kind: "", tone: "", card: "fw-bg", idea: "Inspiration is easy, sourcing is not. Fitwell reads a picture you like and shows similar materials that fit your budget, distance and deadline in Barcelona.",
      facts: [["Made with", "Ugochinyere Megwa and Hetashri Kalyani"], ["Reads", "Material, pattern, texture and colour, matched with 3,703 materials"], ["Status", "Working prototype with demo supplier data"]],
      links: [["Try it", "https://fitwell-ai-web.onrender.com/"], ["Code", G + "samihaabedanur/Fitwell-AI"], ["Write-up", B + "fitwell/"]],
      live: ["fit", "Tighten the limits, watch the options shrink. Sample materials"],
      code: ["recognizer.js", G + "samihaabedanur/Fitwell-AI/blob/main/docs/recognizer.js", "The camera reads a material, with a ready-made CLIP model", RAW`classify = await pipeline('zero-shot-image-classification',
  'Xenova/clip-vit-base-patch32', {device:'wasm', dtype:'q8'});
self.postMessage({ready:true});
return;
}
const result = await classify(
  new RawImage(data, 224, 224, 4).rgb(), prompts, {
  hypothesis_template:'This is a photo of {}.',
});
self.postMessage({result});`],
      git: ["samihaabedanur/Fitwell-AI", 133, [["Notebooks", 98.3], ["Python", .9], ["Web", .8]], [["docs", "The material camera"], ["datasets", "Research data on materials"], ["notebooks", "Data analysis"], ["training", "Scripts to train our own model"]]],
      steps: [["The problem", "fw-problem", "Plans keep changing, and material choices are scattered over samples, tabs and messages.", "#ebdfd2"], ["It reads the room", "fw-scan", "Fitwell looks at a picture and names every material in it.", "#d9cab8"], ["From a photo to a product", "fw-photo", "Upload a photo and it finds similar materials you can buy from suppliers in Barcelona.", "#f1ebe2"], ["A passport for each material", "fw-pass", "Cost, distance, delivery time and carbon in one place.", "#f3eee6"], ["Try it in the room", "fw-room", "Change the floor or a wall and see it before you buy it.", "#e9e0d5"], ["The designer decides", "fw-roles", "AI interprets, compares and recommends. The choice stays with the designer.", "#3a2519"]] },
    { title: "IFC Check", id: "ifc", subtitle: "Odd building elements, found by their shape", year: "Web app", kind: "", tone: "", card: "~ifc", idea: "Can a model tell that a building element is odd only from its shape? This web app turns BIM elements into points, scores them and finds the most similar ones.",
      facts: [["Made with", "Karthikeyan Saravanan, Emmanuel Marquez and Bars Babila, in five days"], ["Tools", "Graph autoencoder, IfcOpenShell, ONNX"], ["Found", "It works from start to end on real IFC files. The score follows complexity more than oddness, so there is more to do"]],
      links: [["Code", R + "hackathon-ifc-check"], ["Write-up", B + "ifc-check-unsupervised-anomaly-detection-and-similarity-search-for-bim-elements/"], ["Post", "https://lnkd.in/p/eHME7Y86"]],
      live: ["shapes", "What the model sees: 1,024 points of a real element. Drag to turn"],
      code: ["graph_autoencoder.py", R + "hackathon-ifc-check/blob/main/01_autoencoder/src/graph_autoencoder.py", "Squeeze a shape into 32 numbers, rebuild it, measure the miss", RAW`def encode(self, x, edge_index, batch):
    x = self.dropout(torch.relu(self.conv1(x, edge_index)))
    x = self.dropout(torch.relu(self.conv2(x, edge_index)))
    x = torch.relu(self.conv3(x, edge_index))
    return self.to_latent(global_mean_pool(x, batch))

def decode(self, z):
    return self.decoder(z).reshape(z.shape[0], self.n_points, 3)

def chamfer_distance(pred, target):
    distances = torch.cdist(pred, target).square()
    return distances.min(dim=2).values.mean() \
         + distances.min(dim=1).values.mean()`],
      git: ["iaac-maai/2627-t1-aim1-g02-hackathon-ifc-check", 98, [["Notebooks", 92.6], ["Python", 2.7], ["Web", 4.7]], [["01_autoencoder", "The models and how we trained them"], ["02_model_server", "The server that checks an IFC file"], ["03_app", "The web app"], ["04_final", "Final results"]]],
      steps: [["IFC Check", "ic-open", "Can a model find an odd building element from its shape alone?", "#10171b"], ["The data", "ic-data", "It learns from 4,434 normal elements of 18 kinds. Stairs and railings stay hidden, as the odd ones to find.", "#10171b"], ["From a file to a graph", "ic-graph", "Each element becomes 1,024 points, and every point is joined to its 16 nearest neighbours.", "#10171b"], ["Learning what is normal", "ic-train", "The model squeezes a shape into 32 numbers and rebuilds it. A big difference means the shape is unusual.", "#10171b"], ["Three ways to read a shape", "ic-models", "Pictures of the element worked best, at 0.89. The graph model went into the app because it reads IFC files directly.", "#10171b"], ["The web app", "ic-app", "Drop in a file, get a score and the five most similar shapes.", "#10171b"], ["What the numbers say", "ic-found", "It catches 22% of the unusual elements and wrongly flags 5% of the normal ones. The score follows complexity more than oddness.", "#10171b"]] },
    { title: "What is a house worth?", id: "house", subtitle: "Home prices in King County, USA", year: "Neural network", kind: "", tone: "", card: "~house", idea: "One dataset of 21,613 home sales in King County, USA, and a different question for it on each of four days.",
      facts: [["Made with", "Karthikeyan Saravanan, Bars Babila and Emmanuel Marquez Granados"], ["Tools", "Python, scikit-learn, PyTorch"], ["Found", "A typical error of 12.2%, and the neural network did not beat the simpler model"]],
      links: [["Write-up", B + "four-days-one-dataset-what-20000-king-county-home-sales-taught-us-about-machine-learning/"], ["Code: data", R + "data-cleaning-eda"], ["prices", R + "supervised-learning"], ["house types", R + "unsupervised-learning"], ["neural network", R + "neural-networks"], ["Model file", "https://huggingface.co/iaac-maai/2627-t1-aim1-g02-king-county-house-price-mlp"]],
      live: ["price", "Our real trained network, live here. It learnt from King County, USA"],
      code: ["neural_network.ipynb", R + "neural-networks/blob/main/notebook/neural_network.ipynb", "The network. Starting from the average price helped it most", RAW`def make_mlp(hidden=(64, 32), dropout=0.0, bias_init=False):
    layers, n_in = [], N_INPUTS
    for n_out in hidden:
        layers += [nn.Linear(n_in, n_out), nn.ReLU()]
        if dropout > 0:
            layers.append(nn.Dropout(dropout))
        n_in = n_out
    layers.append(nn.Linear(n_in, 1))
    net = nn.Sequential(*layers)
    if bias_init:
        with torch.no_grad():
            net[-1].bias.fill_(y_train_t.mean().item())
    return net`],
      git: ["iaac-maai/2627-t1-aim1-g02-neural-networks", 14, [["Notebooks", 100]], [["notebook", "Building, training and testing the network"], ["models", "The model card with its limits"], ["figures", "All the charts"]]],
      steps: [["One year of home sales", "~map", "Every dot is a sale in King County, USA. The darker it is, the more was paid per square foot."], ["Four kinds of homes", "~types", "Without seeing a price, a model sorted the homes by size, age and shape into four groups."], ["Seven ways to guess a price", "~models", "How far each guess is from the real price. Gradient boosting came closest, 12.2% off."], ["What decides the price", "~why", "Hide one fact from the model and see how much worse it gets. Where the home stands matters most."], ["A neural network learns", "~learn", "Its error falls with every round. Starting from the average price helped more than making it bigger."], ["Tested on new homes", "~pred", "4,147 homes the network had never seen. On the line, the guess is exactly right."], ["Which model won?", "~bands", "Typical error in % by price, in dollars. The network is close, but the simpler model is still a little better."]] },
    { title: "Renovate or demolish?", id: "renovate", subtitle: "Four AI models for ageing homes", year: "Research", kind: "", tone: "pro", card: "~renovate", idea: "A proposal for Europe’s ageing homes: four AI models in a chain, each answering a smaller question and passing it on.",
      facts: [["With", "Bo De Roeck, Sanjana K, Ugochinyere Megwa and Akanksha Dhumal"], ["Models", "CNN, Markov chain, NSGA-II, agent-based model"], ["Status", "Research only, not built. The numbers in the diagrams are illustrative"]],
      links: [["Write-up", B + "renovate-or-demolish-four-ai-models-for-europes-ageing-homes/"]],
      live: ["chain", "One of the four models: a roof that ages with every year"],
      steps: [["One house, four futures", "~future", "Millions of European homes are ageing. For each one a city has to choose.", PAPER], ["See", "~see", "An image model looks at the facade and tells what kind of building it is.", PAPER], ["Forecast", "~forecast", "A Markov chain shows how a roof in poor condition ages if nobody repairs it.", PAPER], ["Optimise", "~optimise", "A search through many options for the best balance of cost and carbon.", PAPER], ["Test", "~city", "Simulated owners decide for themselves. Renovation spreads in wealthier streets and stalls in others.", PAPER], ["Four answers for one house", "~one", "The models give advice, people decide. All numbers here are illustrative.", PAPER]] },
    { title: "Lux Map Simulator", id: "lux", subtitle: "Light show with sleeping neighbours in mind", year: "Hackathon", kind: "", tone: "", card: "lux-street", idea: "Dance in front of a camera and become the light show on a facade, while the tool measures how much of that light lands in the neighbours’ bedrooms.",
      facts: [["Made with", "Kazuko Nakao and Daria Basha, at a computational design hackathon"], ["Tools", "Python, MediaPipe, Rhino, Grasshopper"], ["Found", "The same show is fine in the evening, but after 23:00 it is too bright for 18 of 28 windows"]],
      links: [["Code", G + "samihaabedanur/Computational_Hackathon_Team_Samiha_Kazuko"], ["Presentation", "https://claude.ai/artifact/DbfU5qeb8ZZvPHUSGJUGC1"]],
      live: ["lux", "A small version of our tool. Make it brighter, or go past 23:00"],
      code: ["lux_map_component.py", G + "iaac-maai/Computational_Hackathon_Team_Samiha_Kazuko_Daria/blob/main/lux_map/lux_map_component.py", "The light at one window, added up over every lit LED", RAW`for px, py, pz, b, lx, ly, lz in src:
    dx, dy, dz = cx - px, cy - py, cz - pz
    d2 = dx * dx + dy * dy + dz * dz
    if d2 < 1e-4:
        continue
    E += b * abs(lx * dx + ly * dy + lz * dz) \
           * abs(wx * dx + wy * dy + wz * dz) / (d2 * d2)
E *= cd
lux.append(E)
if E > st["peak"][k]:
    st["peak"][k] = E
cols.append(GREEN if E < 0.7 * limit
            else (YELLOW if E < limit else RED))`],
      git: ["iaac-maai/Computational_Hackathon_Team_Samiha_Kazuko_Daria", 28, [["Python", 84.6], ["JavaScript", 7.2], ["CSS", 7], ["Other", 1.2]], [["led_wall", "The LED show and the body tracking"], ["lux_map", "The light at every window, and the Barcelona street"], ["presentation", "The pitch"], ["media", "Videos and pictures"]]],
      steps: [["Dance", "lux-camera", "Dancing in front of the camera"], ["Light", "lux-led", "The same dance on the LED wall"], ["The street", "lux-street", "The LED facade on a Barcelona street, modelled in Rhino"], ["The dancer", "lux-dancer", "Nobody at the camera? A built-in dancer keeps the show going"], ["The tool", "lux-tool", "The Grasshopper component and its live report", "#d4d0c8"]] },
  ];
  const box = document.getElementById("ai"), $ = s => box.querySelector(s), hall = $(".hall"), bench = $(".bench"), room = $(".room"), hold = $(".hold"), main = document.querySelector("main"), root = document.documentElement, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const film = (n, more, alt, bare) => `<video src="${D + n}.mp4"${bare ? "" : ` poster="${D + n}.poster.webp"`} muted playsinline ${more}${alt ? ` aria-label="${alt}"` : ' aria-hidden="true" tabindex="-1"'}></video>`;

  /* the moving backgrounds on the stage of the page: only the one in front moves, and none while a project is open */
  const cards = LAB.map(e => { const d = document.createElement("div"); d.className = "shot film"; d.tabIndex = -1; if (e.card[0] === "~") d.append(BACKDROP(e.card.slice(1))); else d.innerHTML = film(e.card, 'loop preload="none"'); return d; });
  let at = -1, now = -1; const front = i => SITE.frontAI(i), roll = () => cards.forEach((c, i) => { const v = c.lastChild; v.muted = true; if (reduce) { if (i === now && v.still) v.still(); return; } i === now && at < 0 && !document.hidden ? v.play().catch(() => {}) : v.pause(); });
  document.addEventListener("visibilitychange", roll); window.AIS = { list: LAB, cards, play(i) { if (i !== now) { now = i; roll(); } }, open: i => open(i, true) };

  /* four ways to look at a project */
  const MODES = [["show", "Presentation"], ["live", "Model"], ["code", "Code"], ["git", "GitHub"]], safe = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;"); let stop = () => {};
  const ink = t => safe(t).replace(/('[^'\n]*'|"[^"\n]*")|\b(def|return|for|in|if|else|continue|with|const|await|new|self)\b|\b(\d+(?:\.\d+)?(?:e-?\d+)?)\b/g, (m, s, k, n) => `<span class="${s ? "s" : k ? "k" : "n"}">${m}</span>`);
  const look = m => { stop(); stop = () => {}; const e = LAB[at]; bench.dataset.mode = m; [...$(".modes").children].forEach(b => b.setAttribute("aria-pressed", b.dataset.m === m)); room.className = "room " + m; room.style.background = ""; room.innerHTML = "";
    if (m === "live") { stop = LIVE[e.live[0]](room) || stop; $(".cap1").textContent = e.live[1]; }
    if (m === "code") { const [f, u, t, c] = e.code; room.innerHTML = `<a href="${u}" target="_blank" rel="noopener">${f}</a><pre tabindex="0" aria-label="Code from ${f}"><code>${c.split("\n").map((l, i) => `<span class="ln" style="--i:${i}">${ink(l) || " "}</span>`).join("")}</code></pre>`; $(".cap1").textContent = t; }
    if (m === "git") { const [r, n, L, F] = e.git, H = ["#121212", "#777", "#aaa", "#d0d0d0"]; room.innerHTML = `<p class="repo">${r.split("/")[0]} / <b>${r.split("/")[1].replace(/_/g, "_<wbr>")}</b></p><p class="num"><b>${n}</b> commits</p><div class="bar1">${L.map(([, p], i) => `<i style="flex:${p};background:${H[i]}"></i>`).join("")}</div><p class="lang">${L.map(([t, p], i) => `<span><i style="background:${H[i]}"></i>${t} ${p}%</span>`).join("")}</p><ul>${F.map(([a, b]) => `<li><a href="${G + r}/tree/main/${a}" target="_blank" rel="noopener">${a}</a><span>${b}</span></li>`).join("")}</ul><a class="btn glass" href="${G + r}" target="_blank" rel="noopener">Open on GitHub</a>`; $(".cap1").textContent = "The real repository, open for everyone"; }
    if (m === "show") stop = show(e); };
  // the presentation: a slide moves in from the side over the last one, plays, and gives way to the next. A line below for each, a click on it jumps there
  const show = e => { let on = !reduce, j = -1, p; const reel = $(".reel"), S = e.steps, n = S.length; reel.innerHTML = S.map((s, i) => `<button aria-label="${i + 1} of ${n}: ${s[0]}"><i></i></button>`).join(""); const bars = [...reel.children], full = v => bars[j].firstChild.style.setProperty("--w", v * 100 + "%");
    const state = () => { hold.setAttribute("aria-label", on ? "Pause the presentation" : "Play the presentation"); hold.querySelector("path").setAttribute("d", on ? "M9 6v12M15 6v12" : "M9 6l9 6-9 6z"); on && !document.hidden ? p.play() : p.pause(); };
    const make = (el, s) => { if (s[1][0] === "~") { el.innerHTML = `<canvas role="img" aria-label="${s[0]}: ${s[2]}"></canvas>`; const d = DRAWN(s[1].slice(1), el.firstChild, full, () => turn(j + 1)); if (reduce) d.end(); return d; }
      el.innerHTML = film(s[1], 'preload="auto"', `${s[0]}: ${s[2]}`, !reduce); const v = el.firstChild; v.muted = true; v.ontimeupdate = () => full(v.currentTime / (v.duration || 1)); v.onended = () => turn(j + 1); return { play: () => v.play().catch(() => {}), pause: () => v.pause(), stop() { v.ontimeupdate = v.onended = null; v.pause(); } }; };
    const turn = (i, back) => { i = (i + n) % n; if (i === j) return; const old = room.lastElementChild, s = S[i], el = document.createElement("div"); p?.stop(); j = i; el.className = "sl" + (old && !reduce ? back ? " from" : " to" : ""); el.style.background = s[3] || "#fff"; [...room.children].forEach(c => c !== old && c.remove()); if (old) { old.className = "sl gone" + (back ? " from" : ""); setTimeout(() => old.remove(), reduce ? 0 : 950); } room.append(el); p = make(el, s);
      $(".cap1").innerHTML = `<b>${s[0]}</b><span>${s[2]}</span>`; bars.forEach((b, k) => { b.firstChild.style.setProperty("--w", k < i ? "100%" : "0%"); b.setAttribute("aria-current", k === i); }); const f = S[(i + 1) % n][1]; if (f[0] !== "~") { const v = document.createElement("video"); v.muted = true; v.preload = "auto"; v.src = D + f + ".mp4"; } state(); };
    const key = k => { if (k.target.closest("input,select,pre")) return; if (k.key === "ArrowRight") turn(j + 1); if (k.key === "ArrowLeft") turn(j - 1, true); }; box.addEventListener("keydown", key); room.onclick = () => turn(j + 1);
    bars.forEach((b, i) => b.onclick = () => turn(i, i < j)); hold.onclick = () => { on = !on; state(); }; document.addEventListener("visibilitychange", state); turn(0); return () => { p.stop(); room.onclick = null; box.removeEventListener("keydown", key); document.removeEventListener("visibilitychange", state); reel.innerHTML = ""; }; };

  const fill = i => { at = i; const e = LAB[i], n = LAB[(i + 1) % LAB.length]; front(i); box.setAttribute("aria-label", e.title); hall.scrollTop = 0;
    $(".tell").innerHTML = `<h3>${e.title}</h3><p>${e.idea}</p><dl>${e.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl><p class="links">${e.links.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join("")}</p><button class="on2">Next: ${n.title}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button>`;
    $(".on2").onclick = () => { go("#ai-" + n.id); fill((i + 1) % LAB.length); };
    $(".modes").innerHTML = MODES.filter(([m]) => m === "show" || e[m]).map(([m, n]) => `<button data-m="${m}">${n}</button>`).join(""); [...$(".modes").children].forEach(b => b.onclick = () => look(b.dataset.m)); look("show"); };
  const go = (h, push) => { try { history[push ? "pushState" : "replaceState"](null, "", h); } catch {} }, idx = () => LAB.findIndex(e => "#ai-" + e.id === location.hash);
  const open = (i, push) => { if (at >= 0) return fill(i); const c = front(i).lastChild.getBoundingClientRect(); box.hidden = false; const h = hall.getBoundingClientRect(); hall.style.setProperty("--from", `inset(${Math.max(0, c.top - h.top)}px ${Math.max(0, h.right - c.right)}px ${Math.max(0, h.bottom - c.bottom)}px ${Math.max(0, c.left - h.left)}px)`); void box.offsetWidth; box.classList.add("afloat"); root.classList.add("reading"); main.inert = window.WALKING = true; if (push) go("#ai-" + LAB[i].id, true); fill(i); roll(); $(".back").focus({ preventScroll: true }); };
  const close = h => { if (at < 0) return; stop(); stop = () => {}; room.innerHTML = ""; const c = cards[at]; at = -1; box.hidden = true; box.classList.remove("afloat"); root.classList.remove("reading"); main.inert = window.WALKING = false; if (h) { go(h); c.focus({ preventScroll: true }); } roll(); };
  $(".back").onclick = () => close("#lab"); box.addEventListener("click", e => { if (e.target === box) close("#lab"); }); addEventListener("keydown", e => { if (e.key === "Escape") close("#lab"); });
  document.addEventListener("click", e => { if (at >= 0 && e.target.closest?.("a[href^='#']")) close(); }, true); addEventListener("popstate", () => { const i = idx(); i < 0 ? close() : open(i); });
  box.addEventListener("wheel", e => { if (!e.target.closest(".hall")) e.preventDefault(); }, { passive: false }); addEventListener("load", () => { if (idx() >= 0) open(idx()); }, { once: true });
})();
