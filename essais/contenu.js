// Contrôle du contenu : une seule bonne réponse partout, traductions présentes, phrases d'exemple utilisables
const fs = require("fs"), path = require("path"), lire = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8"); global.window = global; const pb = [], dire = (...x) => pb.push(x.join(" "));
for (let i = 1; i <= 8; i++) (0, eval)(lire(`contenu/ile${i}.js`));
const code = lire("js/questions.js"), { regEn, memeSens, justeAussi, longue } = new Function(lire("js/noyau.js").match(/function distance[\s\S]*?\n}/)[0] + code.slice(code.indexOf("const norme"), code.indexOf("/** mauvaises")) + ";return { regEn, memeSens, justeAussi, longue }")();
const vus = new Set(), bon = s => typeof s === "string" && s.trim() === s && s && !/ {2}/.test(s);
let mots = 0, trous = 0, ordres = 0, choix = 0, questions = 0;
for (const I of ILES) {
  for (const l of I.lots) for (const m of l.mots) {
    mots++; const n = `${I.num} ${m.en}`; if (vus.has(m.en.toLowerCase())) dire("mot en double", n); vus.add(m.en.toLowerCase()); if (![m.en, m.fr, m.ph, m.phfr].every(bon)) dire("champ vide ou espaces", n);
    if (!regEn(m).test(m.ph)) dire("exemple sans le mot", n); if ((m.alt || []).some(a => !bon(a) || a === m.en)) dire("alt", n);
    const surs = l.mots.filter(x => x !== m && !memeSens(m, x) && !(m.alt || []).includes(x.en) && !(x.alt || []).includes(m.en)); if (surs.length < 8) dire("trop peu de mauvaises réponses sûres", n);
  }
  for (const g of I.grammaire) {
    for (const t of g.trous) { trous++; const n = `${I.num} ${t.q}`; if (t.q.split("___").length !== 2 || ![t.r, t.fr, t.pourquoi].every(bon)) dire("trou", n); if (t.faux.length < 2 || new Set([t.r, ...t.faux].map(longue)).size !== t.faux.length + 1) dire("choix en double", n); for (const f of t.faux) if ((t.aussi || []).map(longue).includes(longue(f)) || justeAussi(t, f)) dire("mauvaise réponse pourtant juste", n, f); }
    for (const o of g.ordres) { ordres++; if (!bon(o.en) || !bon(o.fr) || !/[.!?]$/.test(o.en)) dire("ordre", I.num, o.en); }
  }
  for (const d of I.dialogues) for (const t of d.tours) if (t.choix) { choix++; if (t.choix.filter(c => c.ok).length !== 1) dire("dialogue", I.num, t.consigne); for (const c of t.choix) if (c.ok ? !bon(c.fr) : !bon(c.pourquoi)) dire("dialogue sans explication", I.num, c.en); }
  for (const t of I.textes) for (const q of t.questions) { questions++; if (q.faux.includes(q.r) || new Set(q.faux).size !== q.faux.length || !t.phrases[q.preuve]) dire("question", I.num, q.q); }
}
console.log(`${mots} mots, ${trous} trous, ${ordres} phrases à remettre en ordre, ${choix} choix de dialogue, ${questions} questions de lecture`); console.log(pb.length ? pb.join("\n") : "ok  aucun problème"); process.exit(pb.length ? 1 : 0);
