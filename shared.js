/* Barcelona time, the links and the project list. */
(() => {
  /* ---- Samiha: put your links here. An entry with an empty url is not shown on the site. ---- */
  const SOCIAL = [
    { name: "LinkedIn", text: "samihaabeda", url: "https://www.linkedin.com/in/samihaabeda/" },
    { name: "GitHub", text: "samihaabedanur", url: "https://github.com/samihaabedanur" },
    { name: "Behance", text: "samiha_abeda", url: "https://www.behance.net/samiha_abeda" },
    { name: "Instagram", text: "samihaabeda", url: "https://www.instagram.com/samihaabeda/" },
  ];

  const C = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit" });
  const tick = () => { for (const e of document.querySelectorAll(".clock")) e.textContent = C.format(new Date()); }; tick(); setInterval(tick, 5000);

  const when = { youthsphere: "2023, thesis", "the-bay": "Level 5-1", skyscraper: "Level 3-2", nirjhor: "2024", "thread-story": "2023", "smart-school": "2023", "cm-eco-park": "2024", barque: "Level 3-1", nibas: "2023" };
  const list = Object.keys(when).map(id => ({ ...PROJECTS.find(p => p.id === id), when: when[id] }));

  /* ---- Samiha: the small words beside each project name. Change them here. ---- */
  const TYPE = { youthsphere: "Academic project", "the-bay": "Academic project", skyscraper: "Academic project", barque: "Academic project", nibas: "Academic project", nirjhor: "Professional project", "cm-eco-park": "Urban planning", "thread-story": "Interior project", "smart-school": "Interior project" };
  for (const p of list) p.type = TYPE[p.id];

  /* ---- Samiha: these stand under "Other Projects". They must be the last ones in the list above. ---- */
  const OTHER = ["cm-eco-park", "barque", "nibas"];

  /* the line under the ribbon: year (or study level where no year is given), and the kind of project */
  const KIND = { thesis: "Academic", academic: "Academic", competition: "Academic competition", professional: "Professional" };
  for (const p of list) { p.kind = KIND[p.category]; p.year = p.when; p.tone = p.category === "professional" ? "pro" : ""; }

  window.SITE = { list, SOCIAL, main: list.length - OTHER.length };
})();
