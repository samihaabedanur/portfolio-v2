/* Chandra Mahal Eco Park and Smart Innovation School as slideshows. The slideshow itself is in thread.js, the styles in thread.css. */
(() => {
  const spans = (l, c = "") => l.map(([n, x, y], i) => `<span style="left:${x}%${y === undefined ? "" : `;top:${y}%`};--i:${i}">${n}</span>`).join("");

  { const { img, slide, cover, facts } = DECK.tools("images/cm-eco-park/");
    const PLACES = ["Parking", "Mangrove forest", "Pond", "Fishing pond", "Food stalls", "Restaurant and boating", "Helipad", "Dry playground", "Seating", "Water resort", "Water park"], CUT = [["Mangrove forest", 16.4], ["Boating area", 42.8], ["Playing area", 65.4], ["Restaurant", 77.2], ["Water park", 89.8]];
    const place = (name, line, f, alt, w, h) => slide(name, "place1 room2", `${img(f, alt, w, h)}<div><h2>${name}</h2><p>${line}</p></div>`);
    // the views lie on their side to fill a wide page; on a phone they stand upright
    const upright = matchMedia("(max-width:600px)").matches;
    const VIEWS = [
      ["Overwater bungalow village", "Water villas stand in a ring around a pool, joined by a wooden deck.", "villas.jpg", "Thatched villas on the water around a round deck with a pool", 804, 1041],
      ["Water park and slide complex", "Wide pools with slides, palms and shaded places to sit.", "slides.jpg", "Pools with colourful water slides, sunbeds and palms", 805, 1041],
      ["Central lagoon and helipad", "A wooden walkway curves through the lagoon, from the restaurant to the helipad.", "lagoon.jpg", "Lagoon with boats, a curved walkway, a large thatched roof and a helipad", 804, 1042],
      ["Family activity hub and splash park", "Shallow pools and slides for children, with picnic lawns around them.", "splash.jpg", "Round play area with shallow pools, umbrellas and a slide, surrounded by lawns", 805, 1042],
    ];
    FEATURE["cm-eco-park"] = DECK.deck(p => [
      cover(p, "The resort from above, between the sea and the road: mangrove pond, lakes with boats, water villas and pools", 1455, 1899, "cover2 sea1"),
      slide("About", "about2", `<div><h2>About</h2><p>${p.summary}</p></div>${facts(p)}`),
      slide("Concept", "concept1", `<h2>Concept</h2>${img("concept.webp", "Watercolour of the park with handwritten notes: forest, boats, birds and children playing", 2000, 1332)}`),
      slide("Masterplan", "master1", `${img("plan-cad.webp", "Drawn masterplan with numbered places", 1416, 1686)}<div><h2>Masterplan</h2><ol>${PLACES.map(n => `<li>${n}</li>`).join("")}</ol></div>`),
      ...VIEWS.map(([n, line, f, alt, w, h]) => upright ? place(n, line, f, alt, w, h) : place(n, line, f.replace(".", "-wide."), alt, h, w)),
      slide("Section", "cut1", `<h2>Section AA’</h2><div class="run1"><div class="map1">${img("section-aa.webp", "Section through the mangroves, the boating lake, the restaurant and the water park", 2600, 596)}${spans(CUT)}</div></div>`),
    ]); }

  { const { img, slide, whole, note, cover, facts } = DECK.tools("images/smart-school/");
    FEATURE["smart-school"] = DECK.deck(p => [
      cover(p, "Classroom with a red mushroom house, a panda on the wall and curved tables", 2000, 1509, "cover2"),
      slide("About", "story school1", `<div><h2>About</h2><p>${p.summary}</p>${facts(p)}</div>${note(img("plan-ground.webp", "Ground floor plan with café, play area and lounge", 1109, 622), "Ground floor")}`),
      ...[["Indoor playing area", "A tree grows into the ceiling, with a slide and soft blocks below.", "play.jpg?v=2", 2240, 1772], ["Reception and waiting", "Soft shapes flow from the ceiling down the walls.", "reception.jpg?v=2", 2360, 1728], ["Library", "Bookshelves form hills, with places to climb in and read.", "library.jpg?v=2", 2364, 1664], ["Corridor", "Coloured lines on the floor lead from door to door.", "corridor.jpg?v=2", 2368, 1704], ["Cafeteria", "Low tables and an open counter, in the colours of ice cream.", "cafeteria.jpg", 763, 504]].map(([n, t, f, w, h]) => slide(n, "place1 room2", `${img(f, n, w, h)}<div><h2>${n}</h2><p>${t}</p></div>`)),
    ]); }
})();
