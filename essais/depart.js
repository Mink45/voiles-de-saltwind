// Parcours d'une nouvelle joueuse, sauvegarde, code de transfert, puis jeu hors ligne : node essais/depart.js [dossier de captures]
const L = require("./lib"), D = process.argv[2]; const dit = (n, v) => console.log(v ? "ok " : "RATÉ", n);
(async () => {
  const [srv, url] = await L.servir(), nav = await L.nav(), p = await L.page(nav, url, {}); const photo = n => D && p.screenshot({ path: `${D}/${n}.png` });
  await p.click(".btn.enorme"); await p.click(".boutons .btn"); dit("prénom obligatoire", await p.locator("input").isVisible()); await p.fill("input", "Zoé"); await p.click('[aria-label="Violet"], .pastille >> nth=8'); await p.click(".boutons .btn"); await p.waitForSelector(".pav"); await p.click(".boutons .btn");
  await p.waitForSelector(".bulle-histoire"); await p.waitForTimeout(500); await photo("d1"); let n = 0; while (await p.locator(".bulle-histoire").count() && n++ < 12) { await p.waitForTimeout(300); await p.locator(".bulle-histoire").click({ position: { x: 20, y: 40 }, timeout: 2000 }).catch(() => {}); }
  dit("histoire puis découverte (" + n + " bulles)", await p.locator(".carte-mot").count() === 1); await photo("d2");
  await p.click(".b-quitter"); await p.click(".voile .btn.clair"); await p.waitForSelector(".ecran-ile"); dit("quitter ramène à l'île", true); await p.waitForTimeout(300); await photo("d3"); await p.click(".b-retour"); await p.waitForSelector(".ecran-carte"); await photo("d4");
  await p.reload(); await p.waitForSelector(".ecran-titre"); dit("partie retrouvée après rechargement", /Reprendre/.test(await p.textContent(".btn.enorme"))); const code = await p.evaluate(() => exporter());
  dit("code de transfert", await p.evaluate(c => { P = NEUF(); return importer(c) && P.nom === "Zoé"; }, code)); dit("code abîmé refusé", await p.evaluate(() => !importer("SALT1.abc") && P.nom === "Zoé"));
  await p.evaluate(async () => { await navigator.serviceWorker.register("sw.js"); await navigator.serviceWorker.ready; }); await p.reload(); await p.waitForSelector(".ecran-titre"); await p.waitForTimeout(1500); await p.context().setOffline(true); srv.closeAllConnections(); srv.close(); await p.reload(); await p.waitForSelector(".ecran-titre", { timeout: 8000 }).then(() => dit("démarre hors ligne", true), () => dit("démarre hors ligne", false));
  dit("aucune erreur JavaScript", !p.erreurs.length); if (p.erreurs.length) console.log(p.erreurs); await nav.close();
})().catch(e => { console.error(e); process.exit(1); });
