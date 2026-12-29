/* Chandra Mahal Eco Park and Smart Innovation School as slideshows. The slideshow itself is in thread.js, the styles in thread.css. */
(() => {
  const spans = (l, c = "") => l.map(([n, x, y], i) => `<span style="left:${x}%${y === undefined ? "" : `;top:${y}%`};--i:${i}">${n}</span>`).join("");

  { const { img, slide, full, cover, facts } = DECK.tools("images/cm-eco-park/");
    const PLACES = ["Parking", "Mangrove forest", "Pond", "Fishing pond", "Food stalls", "Restaurant and boating", "Helipad", "Dry playground", "Seating", "Water resort", "Water park"], CUT = [["Mangrove forest", 16.4], ["Boating area", 42.8], ["Playing area", 65.4], ["Restaurant", 77.2], ["Water park", 89.8]];
    FEATURE["cm-eco-park"] = DECK.deck(p => [
      cover(p, "The resort from above, between the sea and the road: mangrove pond, lakes with boats, water villas and pools", 1455, 1899, "cover1 pan1"),
      slide("About", "about2", `<div><h2>About</h2><p>${p.summary}</p></div>${facts(p)}`),
      slide("Concept", "concept1", `<h2>Concept</h2>${img("concept.webp", "Watercolour of the park with handwritten notes: forest, boats, birds and children playing", 2000, 1332)}`),
      slide("Masterplan", "master1", `<div class="roll1">${img("plan-cad.webp", "Drawn masterplan with numbered places", 1416, 1686)}</div><div><h2>Masterplan</h2><ol>${PLACES.map(n => `<li>${n}</li>`).join("")}</ol></div>`),
      full("Overwater bungalow village", "villas.jpg?v=3", "Thatched villas on the water around a round deck with a pool", 1608, 2082, "Water villas stand in a ring around a pool, joined by a wooden deck."),
      full("Water park and slide complex", "slides.jpg?v=3", "Pools with colourful water slides, sunbeds and palms", 1610, 2082, "Wide pools with slides, palms and shaded places to sit."),
      full("Central lagoon and helipad", "lagoon.jpg?v=3", "Lagoon with boats, a curved walkway, a large thatched roof and a helipad", 1608, 2084, "A wooden walkway curves through the lagoon, from the restaurant to the helipad."),
      full("Family activity hub and splash park", "splash.jpg?v=3", "Round play area with shallow pools, umbrellas and a slide, surrounded by lawns", 1610, 2084, "Shallow pools and slides for children, with picnic lawns around them."),
      slide("Section", "cut1", `<h2>Section AA’</h2><div class="run1"><div class="map1">${img("section-aa.webp", "Section through the mangroves, the boating lake, the restaurant and the water park", 2600, 596)}${spans(CUT)}</div></div>`),
    ]); }

  { const { img, slide, full, note, cover, facts } = DECK.tools("images/smart-school/");
    FEATURE["smart-school"] = DECK.deck(p => [
      cover(p, "Classroom with a red mushroom house, a panda on the wall and curved tables", 2000, 1509, "cover2"),
      slide("About", "story school1", `<div><h2>About</h2><p>${p.summary}</p>${facts(p)}</div>${note(img("plan-ground.webp", "Ground floor plan with café, play area and lounge", 1109, 622), "Ground floor")}`),
      ...[["Indoor playing area", "A tree grows into the ceiling, with a slide and soft blocks below.", "play.jpg?v=3", 1374, 1120], ["Reception and waiting", "Soft shapes flow from the ceiling down the walls.", "reception.jpg?v=3", 1402, 1024], ["Library", "Bookshelves form hills, with places to climb in and read.", "library.jpg?v=3", 1524, 1018], ["Corridor", "Coloured lines on the floor lead from door to door.", "corridor.jpg?v=3", 1394, 1006], ["Cafeteria", "Low tables and an open counter, in the colours of ice cream.", "cafeteria.jpg?v=3", 1526, 1008]].map(([n, t, f, w, h]) => full(n, f, n, w, h, t)),
    ]); }
})();
