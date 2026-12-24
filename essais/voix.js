// Dans le navigateur : chaque texte que le jeu peut dire a son enregistrement, et un échantillon de chaque pack se décode
const L = require("./lib"), { execFileSync } = require("child_process"), path = require("path");
(async () => {
  const sons = JSON.parse(execFileSync("node", [path.join(__dirname, "../outils/textes.js")], { maxBuffer: 1e8 })), [s, url] = await L.servir(), n = await L.nav(), p = await L.page(n, url, { etat: { v: 1, nom: "Mia" } });
  const r = await p.evaluate(async sons => {
    const idx = (await (await fetch("voix/index.json")).json()).sons, manque = sons.filter(x => !idx[x.cle]).map(x => x.cle), attendus = new Set(sons.map(x => x.cle)), vieux = Object.keys(idx).filter(k => !attendus.has(k));
    // phrases fabriquées par le jeu lui-même
    const dites = new Set(); for (const m of Object.values(MOTS)) { dites.add(m.en); dites.add(m.ph); }
    for (const g of ARCHIPEL.flatMap(i => i.grammaire)) { g.trous.forEach((_, i) => dites.add(questionGram(g, "trou", i).dit)); g.ordres.forEach((_, i) => dites.add(questionGram(g, "ordre", i).dit)); }
    const muets = [...dites].filter(t => !idx[t]), ctx = new OfflineAudioContext(1, 1, 24000), rates = [], durees = [];
    for (let k = 1; k <= 8; k++) {
      const b = await (await fetch(`voix/ile${k}.bin`)).arrayBuffer(), l = Object.entries(idx).filter(([, v]) => v[0] === k); if (Math.max(...l.map(([, v]) => v[1] + v[2])) !== b.byteLength) rates.push("taille du pack " + k);
      for (const [c, v] of l) try { const a = await ctx.decodeAudioData(b.slice(v[1], v[1] + v[2])), d = a.getChannelData(0); let m = 0; for (let i = 0; i < d.length; i += 7) m = Math.max(m, Math.abs(d[i])); durees.push(a.duration); if (m < .05 || a.duration < .15) rates.push(c + " " + m.toFixed(2) + " " + a.duration.toFixed(2)); } catch (e) { rates.push(c + " " + e.message); }
    }
    // lecture réelle par le jeu
    const lus = []; const v = document.createElement("audio").canPlayType("audio/mpeg"); if (v) { Voix.index = idx; const t = performance.now(); await Voix.dire("good morning"); lus.push(Math.round(performance.now() - t) + " ms", Voix.lecteur.src.slice(0, 5)); }
    return { attendus: sons.length, manque, vieux, muets, rates, n: durees.length, minutes: Math.round(durees.reduce((a, b) => a + b, 0) / 60), lecture: v || "mp3 non géré par ce navigateur", lus };
  }, sons);
  console.log(JSON.stringify(r, null, 1)); await n.close(); s.close(); process.exit(r.manque.length + r.muets.length + r.vieux.length + r.rates.length ? 1 : 0);
})();
