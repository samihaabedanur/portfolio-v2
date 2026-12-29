/* Visitor counter (GoatCounter: no cookies, no personal data). The site is one page, so each project that is opened is counted as a page of its own.
   The numbers are private, at samihanur.goatcounter.com. Nothing is counted on localhost. To leave your own visits out, open the site once with #toggle-goatcounter at the end of the address. */
(() => {
  let last = "", wait;
  const look = () => {
    clearTimeout(wait);
    wait = setTimeout(() => {   // a page that stays open for a moment counts, one that is only passed does not
      const id = location.hash.slice(1), p = window.SITE?.list.find(p => p.id === id), ai = window.AIS?.list.find(a => "ai-" + a.id === id);
      if (!p && !ai) return last = "";
      if (id === last || !window.goatcounter?.count) return;
      last = id;
      goatcounter.count({ path: (ai ? "/ai/" + ai.id : "/project/" + id), title: (p || ai).title, referrer: "" });
    }, 1500);
  };
  for (const k of ["pushState", "replaceState"]) { const f = history[k]; history[k] = function () { const r = f.apply(this, arguments); look(); return r; }; }
  addEventListener("popstate", look); addEventListener("load", look);
})();
