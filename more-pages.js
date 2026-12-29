/* The pages of Barque and Nibas, made from "Portfolio_Architecture 2.pptx".
   The shared pieces are in feature.js, the styles in feature.css. */
(() => {
  const icon = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const part = (c, h) => `<section class="part ${c}">${h}</section>`;
  // a page: main image [alt, width, height], the names of the parts, what stands beside the introduction, and the parts
  const make = (id, main, parts, side, body) => { const D = `images/${id}/`, K = KIT.kit(D); FEATURE[id] = { run: KIT.run, html: p => { const T = Object.fromEntries(p.text); return KIT.start(p, D + "main.jpg", ...main, parts, side(K, T)) + body(K, T, D); } }; };

  make("barque", ["The club at sunset, two sharp volumes that cross like yachts", 2000, 1125], ["About", "Ground floor", "First floor", "Elevation", "Section"],
    ({ fig, pic }, T) => `<div class="idea"><h2>Concept</h2><p>${T.Concept}</p><div class="yacht">${pic("form.webp", "Two yachts become the form of the club", 754, 204, "wipe")}</div>${fig("site.webp", "Site plan", 905, 1178, "iris")}</div>`,
    ({ fig }) => part("plan square", fig("plan-ground.webp", "Ground floor", 1248, 1209, "down", "Two entrances, one from the parking and one from the road")) + part("plan square", fig("plan-first.webp", "First floor", 770, 744, "down")) + part("draw", fig("elevation.webp", "South elevation", 1465, 1116, "wipe")) + part("draw", fig("section-aa.webp", "Section AA’", 1308, 900, "wipe")));

  make("nibas", ["The apartment complex in evening light, with planted balconies", 2000, 1125], ["About", "Massing", "Ground floor", "Upper floors", "Section", "Elevations"],
    ({ fig }, T) => `<div class="idea"><h2>Concept</h2><p>${T.Concept}</p>${fig("concept.webp", "From a block to shifted floors", 1500, 620, "wipe")}</div>`,
    ({ fig }) => part("massing", fig("massing.webp", "Massing diagram", 1800, 909, "lens") + fig("site.webp", "Site plan", 851, 538, "iris")) + part("draw", fig("plan-ground.webp", "Ground floor", 2400, 1264, "wipe"))
      + `<section class="plans"><div class="part draw">${fig("plan-odd.webp", "1st, 3rd and 5th floor", 2200, 1139, "wipe")}</div><div class="part draw">${fig("plan-even.webp", "2nd, 4th and 6th floor", 2146, 1165, "wipe")}</div></section>`
      + part("draw", fig("section-aa.webp", "Section AA’", 2200, 1028, "wipe")) + `<section class="plans"><div class="part draw">${fig("elevation-east.webp", "East elevation", 2200, 1212, "wipe")}</div><div class="part draw">${fig("elevation-south.webp", "South elevation", 1758, 1727, "down")}</div></section>`);
})();
