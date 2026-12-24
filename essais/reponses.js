// Écriture libre : les réponses justes sont acceptées, les fausses refusées, les autres tournures justes ne coûtent rien
const L = require("./lib");
const CAS = [ // clé de phrase, saisie, attendu : ok | neutre | faux
  ["I ___ like onions.", "do not", "ok"], ["I ___ like onions.", "don't", "ok"], ["I ___ like onions.", "doesn't", "faux"],
  ["I ___ a big nose.", "have got", "ok"], ["I ___ a big nose.", "have", "neutre"], ["I ___ a big nose.", "has", "faux"],
  ["I ___ a brother.", "don't have", "neutre"], ["Do you like ___?", "to cook", "neutre"], ["Do you like ___?", "cook", "faux"],
  ["The boat is old, but ___ flag is new.", "it's", "faux"], ["This is ___ hat.", "pip is", "faux"], ["Moss ___ run.", "cannot", "ok"]
];
(async () => {
  const [s, url] = await L.servir(), n = await L.nav(), p = await L.page(n, url, { etat: { v: 1, nom: "Mia" } }); let ko = 0;
  for (const [phrase, saisie, attendu] of CAS) {
    const r = await p.evaluate(async ([phrase, saisie]) => {
      const t = ARCHIPEL.flatMap(i => i.grammaire).flatMap(g => g.trous.map(t => ({ g, t }))).find(x => x.t.q === phrase); if (!t) return "phrase absente";
      document.body.innerHTML = '<div class="panneau"></div>'; const pan = document.querySelector(".panneau"); let fin = null;
      poser(pan, { genre: "gram", type: "ecrire", gram: t.g, trou: t.t, fr: t.t.fr, dom: "grammaire", dit: "", pourquoi: "" }).then(x => fin = x);
      for (const c of saisie) { const b = [...pan.querySelectorAll(".touche")].find(b => b.textContent === (c === " " ? "␣" : c)); if (b) b.click(); else dispatchEvent(new KeyboardEvent("keydown", { key: c })); }
      pan.querySelector(".valider").click(); await new Promise(r => setTimeout(r, 1300)); const txt = pan.querySelector(".retour").textContent;
      return fin ? (fin.premier ? "ok" : "faux") : /juste aussi/.test(txt) ? "neutre" : "faux";
    }, [phrase, saisie]);
    if (r !== attendu) ko++; console.log(r === attendu ? "ok " : "KO ", phrase, "«" + saisie + "»", "→", r);
  }
  await n.close(); s.close(); process.exit(ko || p.erreurs.length ? (console.log(p.erreurs), 1) : 0);
})();
