/* Nirjhor Sports Complex as a slideshow. The slideshow itself is in thread.js, the styles in thread.css. */
(() => {
  const { img, slide, full, whole, note, cover, facts } = DECK.tools("images/nirjhor/");
  const tags = l => l.map(([n, x, y], i) => `<span style="left:${x}%;top:${y}%;--i:${i}">${n}</span>`).join("");
  const SITE1 = [["Noise and air pollution", 34, 8], ["Site", 56, 16], ["Industrial area", 73, 27], ["Busy city centre", 86, 48]], PLACES = [["Reception", 8, 72], ["Restaurant", 23, 50], ["Pool", 39, 47], ["Cottage", 52, 19], ["Football field", 73, 50], ["Seating area", 61, 66], ["Locker room", 91, 55]];
  FEATURE.nirjhor = DECK.deck(p => { const T = Object.fromEntries(p.text); return [
    cover(p, "The whole complex from above, among trees: reception, restaurant, pool, cottage and two football fields", 2560, 1243, "cover1 wide1"),
    slide("About", "story site1", `<div><h2>About</h2><p>${p.summary}</p>${facts(p)}</div><figure><div class="map1">${img("site.webp", "The site between a polluted area, industry and the city centre", 1215, 550)}${tags(SITE1)}</div><figcaption>The site and what surrounds it</figcaption></figure>`),
    slide("From above", "above1", `<div class="map1">${img("aerial.jpg", "The whole complex from above: reception, restaurant, pool, cottage, football field and locker room", 2000, 971)}${tags(PLACES)}</div><h2>From above</h2>`),
    slide("Ground floor plans", "plans1", `<h2>Ground floor plans</h2><figure>${img("plans.webp", "Ground floor plans of the restaurant, the locker room and the cottage", 1621, 1046)}<figcaption><b>Restaurant</b><b>Locker and changing room</b><b>Cottage</b></figcaption></figure>`),
    slide("The curved sports net", "net1", `<div><h2>The curved sports net</h2><p>${T["The curved sports net"]}</p>${img("net-gate.webp", "The gate of the sports net", 1024, 1020, "round")}</div>${img("net-sketch.webp", "Pencil sketch of the field and the net", 1414, 1024)}${img("net-court.webp", "Two people playing basketball inside the net", 1024, 1024)}`),
    whole("Swimming pool", "The pool curves past the cottage and its green balconies.", "pool.jpg?v=3", "The swimming pool and the cottage with green balconies, and the curved sports net behind the trees", 2400, 1410),
    whole("Football field", "The curved net surrounds the field, with the cottage behind it.", "field.jpg?v=4", "Two teams playing football inside the curved net, with the cottage behind them", 2358, 1664),
    full("Restaurant", "restaurant-1.jpg?v=2", "The restaurant with curved wooden ribs, woven lamps and yellow chairs, open to the garden", 2400, 1340),
    whole("Reception", "A curved wooden counter under a row of lamps.", "reception.jpg?v=2", "The reception with a curved wooden counter, a row of lamps and an arch of plants on the wall", 2400, 1338),
    slide("Restaurant, more views", "two1 two2", note(img("outdoor.jpg", "Tables outside under strings of lights", 626, 449), "Outdoor seating") + note(img("restaurant-2.jpg", "Wall with climbing plants and the name of the café", 725, 430), "Green wall")),
  ]; });
})();
