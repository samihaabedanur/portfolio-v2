/* Barcelona time, the links and the project list. */
(() => {
  /* ---- Samiha: put your links here. An entry with an empty url is not shown on the site. ---- */
  const SOCIAL = [
    { name: "Email", text: "samihaabeda@gmail.com", url: "mailto:samihaabeda@gmail.com" },
    { name: "Phone", text: "+34 603 170 546", url: "tel:+34603170546" },
    { name: "WhatsApp", text: "+45 28 83 23 89", url: "https://wa.me/4528832389" },
    { name: "WhatsApp", text: "+880 1674 724446", url: "https://wa.me/8801674724446" },
    { name: "LinkedIn", text: "samihaabeda", url: "https://www.linkedin.com/in/samihaabeda/" },
    { name: "GitHub", text: "samihaabedanur", url: "https://github.com/samihaabedanur" },
    { name: "Behance", text: "samiha_abeda", url: "https://www.behance.net/samiha_abeda" },
    { name: "Instagram", text: "samihaabeda", url: "https://www.instagram.com/samihaabeda/" },
  ];

  const C = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit" });
  const tick = () => { for (const e of document.querySelectorAll(".clock")) e.textContent = C.format(new Date()); }; tick(); setInterval(tick, 5000);

  const when = { youthsphere: "2023, thesis", "the-bay": "Level 5-1", skyscraper: "Level 3-2", barque: "Level 3-1", nibas: "2023", nirjhor: "2024", "cm-eco-park": "2024", "smart-school": "2023" };
  const list = Object.keys(when).map(id => ({ ...PROJECTS.find(p => p.id === id), when: when[id] }));

  /* the line under the ribbon: year (or study level where no year is given), and the kind of project */
  const KIND = { thesis: "Academic", academic: "Academic", competition: "Academic competition", professional: "Professional" };
  for (const p of list) { p.kind = KIND[p.category]; p.year = p.when; p.tone = p.category === "professional" ? "pro" : ""; }

  window.SITE = { list, SOCIAL };
})();
