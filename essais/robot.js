// Un robot joue de vraies étapes dans le navigateur. node essais/robot.js [ile] [réussite 0-1] [étape début] [étape fin]
const L = require("./lib"); const [, , I = "1", TX = "0.85", A = "1", B = "16"] = process.argv;
(async () => {
  const [srv, url] = await L.servir(), nav = await L.nav(), p = await L.page(nav, url, {}); const T = +TX, vues = {};
  await p.evaluate(i => { P.nom = "Mia"; P.reglages.voix = true; P.reglages.toutouvrir = true; P.reglages.musique = false; Voix.dire = async () => {}; window.setTimeout = (o => (f, t, ...a) => o(f, (t || 0) / 6, ...a))(window.setTimeout); ARCHIPEL.forEach(x => P.arrivees[x.id] = 1); }, I);
  for (let e = +A; e <= +B; e++) {
    await p.evaluate(([i, e]) => { window.fini = false;
      if (e > 16) { // 17 = pêche, 18 = expédition, tous à haut niveau avec des mots déjà connus : l'écriture libre sort souvent
        for (const m of ARCHIPEL.slice(0, i).flatMap(x => x.lots.flatMap(l => l.mots))) P.items[m.id] = { b: 3 + (m.en.length % 3), d: 0, ok: 5, ko: 0 }; for (const g of ARCHIPEL.slice(0, i).flatMap(x => x.grammaire)) P.gram[g.cle] = P.gram[g.cle] || { r: [], x: {} };
        for (const d in P.niveaux) P.niveaux[d] = 4.2; P.vus["tuto-peche"] = 1; window.nomE = ["pêche", "expédition"][e - 17]; return void (e === 17 ? lancerPeche() : expedition()); }
      const E = etapesDe(ARCHIPEL[i - 1])[e - 1]; jouerEtape(E); window.nomE = E.jeu + " " + E.nom; }, [+I, e]); const t0 = Date.now(); let bloque = 0, avant = "";
    while (true) {
      const r = await p.evaluate(async T => {
        const vis = s => [...document.querySelectorAll(s)].filter(e => e.offsetParent !== null && !e.disabled), clic = e => { e.click(); return true; }, juste = () => Math.random() < T;
        if (document.querySelector(".bilan") && !document.querySelector(".voile")) return "FIN";
        const v = vis(".voile .btn"); if (v.length && /Rentrer/.test(v[0].textContent)) return clic(v[0]) && "retour au port"; if (v.length) return clic(v[v.length - 1]) && "voile"; if (vis(".passer").length) return clic(vis(".passer")[0]) && "histoire";
        if (app.classList.contains("ecran-ile") || app.classList.contains("ecran-carte")) return "SORTI";
        const q = poser.courante; if (vis(".retour .btn").length) return clic(vis(".retour .btn")[0]) && "compris"; if (vis(".replique").length && vis(".panneau > .btn").length) return clic(vis(".panneau > .btn")[0]) && "replique";
        if (document.querySelector(".panneau.fige")) return "attente";
        if (vis(".carte-mot").length || vis(".lecon:not(.bilan)").length) { const b = vis(".boutons .btn"); return b.length ? clic(b[b.length - 1]) && "carte" : "attente"; }
        if (vis(".cible").length && !vis(".solution").length && !vis(".fuit").length) { const n = vis(".cible"), c = juste() ? n.find(x => x.dataset.id === q.id) : n[0]; if (window.dernierTir !== c) { window.dernierTir = c; return clic(c) && "tir"; } return "attente"; }
        if (vis(".plongeuse").length) { const la = [...document.querySelectorAll(".lettres-cible i")].findIndex(i => i.className === "la"); if (la < 0) return "attente"; const b = [...document.querySelectorAll(".lettre-eau b")].find(b => b.textContent.toLowerCase() === q.en[la].toLowerCase()); if (b) { const r = b.getBoundingClientRect(); document.querySelector(".theatre").dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerType: "mouse", clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 })); } return "nage"; }
        if (vis(".etiq.planche").length) { const k = document.querySelectorAll(".planche-posee").length, b = vis(".etiq.planche"); if (k >= q.mots.length) return "attente"; return clic(juste() ? b.find(x => x.textContent === q.mots[k]) : b[0]) && "planche"; }
        if (vis(".carte-coffre").length) { const c = [...document.querySelectorAll(".carte-coffre")], f = c.filter(x => !x.classList.contains("ouvert")); if (!f.length || c.filter(x => x.classList.contains("ouvert") && !x.classList.contains("gagne")).length > 1) return "attente"; return clic(f[Math.floor(Math.random() * f.length)]) && "coffre"; }
        if (vis(".choix-dialogue .rep").length) { const t = partieTour(), b = vis(".choix-dialogue .rep"); return clic(juste() && b.find(x => t.includes(x.textContent)) || b[Math.floor(Math.random() * b.length)]) && "dialogue"; } if (vis(".choix-dialogue .btn").length) return clic(vis(".choix-dialogue .btn")[0]) && "aurevoir";
        if (vis(".ecran-cartes.lecture .pret, .pret").length) return clic(vis(".pret")[0]) && "lu"; if (vis(".lettre").length) { const b = vis(".choix .rep"); return b.length ? clic(b[Math.floor(Math.random() * b.length)]) && "question" : "attente"; }
        const ok = juste();
        if (vis(".choix .rep").length) { const b = vis(".choix .rep"), x = b.find(x => x.dataset.ok), f = b.find(x => !x.dataset.ok); return clic(ok || !f ? x : f) && q.type; }
        if (vis(".tuile").length) { const c = [...document.querySelectorAll(".case")], i = c.findIndex(x => !x.classList.contains("fixe") && !x.classList.contains("pleine")), t = vis(".tuile"); if (i < 0) return "attente"; return clic(ok && t.find(x => x.textContent.toLowerCase() === q.mot.en[i].toLowerCase()) || t[0]) && "lettres"; }
        if (vis(".touche").length) { const s = [...document.querySelector(".saisie").childNodes].filter(x => x.nodeName !== "EM").map(x => x.textContent).join("").replace(/\u00a0/g, " "), c = (q.mot ? q.mot.en : q.trou.r).toLowerCase(); if (!c.startsWith(s)) return clic(vis(".touche.large")[0]) && "efface"; if (s === c) return clic(vis(".valider")[0]) && "valide"; const k = c[s.length], t = vis(".touche").find(x => x.textContent === (k === " " ? "␣" : k)); if (!t) return "TOUCHE ABSENTE " + k; return clic(t) && q.type; }
        if (vis(".bac-mots .etiq").length) { const k = document.querySelectorAll(".ligne-mots .etiq").length, b = vis(".bac-mots .etiq"); return clic(ok && b.find(x => x.textContent === q.mots[k]) || b[0]) && "ordre"; }
        return "attente";
        function partieTour() { return ARCHIPEL.flatMap(i => i.dialogues.flatMap(d => d.tours.flatMap(t => (t.choix || []).filter(c => c.ok).map(c => c.en)))); }
      }, T);
      vues[r] = (vues[r] || 0) + 1; if (r === "FIN") break; if (r === "SORTI" || /ABSENTE/.test(r)) { console.log("!!", r, p.erreurs); break; }
      bloque = r === "attente" ? bloque + 1 : 0; if (bloque > 160) { await p.screenshot({ path: require("os").tmpdir() + "/bloque.png" }); console.log("!! BLOQUÉ étape", e, await p.evaluate(() => window.nomE)); break; }
      await p.waitForTimeout(r === "nage" ? 60 : r === "attente" ? 60 : 15); if (Date.now() - t0 > 150000) { await p.screenshot({ path: require("os").tmpdir() + "/bloque.png" }); console.log("!! TROP LONG", e, r); break; }
    }
    console.log(e, await p.evaluate(() => window.nomE), "étoiles", await p.evaluate(([i, e]) => etoiles(ARCHIPEL[i - 1].id + "-" + e), [+I, e]), ((Date.now() - t0) / 1000).toFixed(0) + "s", p.erreurs.length ? p.erreurs.splice(0) : "");
  }
  console.log(JSON.stringify(vues)); console.log(await p.evaluate(() => JSON.stringify({ n: P.niveaux, pieces: P.pieces, rec: P.recrues, tr: P.tresors, coq: P.coquillages, mots: motsVus().length })));
  await nav.close(); srv.close();
})();
