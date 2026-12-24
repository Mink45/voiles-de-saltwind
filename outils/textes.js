// Liste des sons à fabriquer, tirée de contenu/ile*.js.
// Usage : node outils/textes.js > sons.json
// Sortie : [{cle, texte, qui, genre, pack}] ; qui = null pour la voix neutre du jeu.
//   clé d'un son neutre = texte anglais exact ; clé d'une réplique = "qui|texte exact" (avec {NOM} littéral).
"use strict";
const fs = require("fs"), path = require("path");
const DOSSIER = path.join(__dirname, "..", "contenu");
globalThis.window = globalThis;
const fichiers = fs.readdirSync(DOSSIER).filter(f => /^ile\d+\.js$/.test(f))
  .sort((a, b) => parseInt(a.slice(3)) - parseInt(b.slice(3)));
for (const f of fichiers) (0, eval)(fs.readFileSync(path.join(DOSSIER, f), "utf8"));

const vus = new Set(), sons = [];
function ajoute(pack, genre, en, qui) {
  if (typeof en !== "string" || !en.trim()) return;
  const cle = qui ? qui + "|" + en : en;
  if (vus.has(cle)) return;
  vus.add(cle);
  let texte = en;
  // Version sans prénom : « Yes, {NOM}! » → « Yes! », « {NOM}, look! » → « Look! ».
  // Les phrases où l'héroïne se présente sont retirées (« I'm {NOM}. ») pour ne pas laisser un trou.
  if (en.includes("{NOM}")) {
    texte = en.replace(/My name is \{NOM\}, and /g, "").replace(/(I'm|I am|My name is) \{NOM\}[.!]\s*/g, "")
      .replace(/,\s*\{NOM\}/g, "").replace(/(^|[.!?]\s+)\{NOM\}[,!.]\s*/g, "$1")
      .replace(/\s*\{NOM\}/g, "").replace(/\s+([.,!?])/g, "$1").replace(/\s{2,}/g, " ").trim();
    texte = texte.replace(/(^|[.!?] )([a-z])/g, (_, a, b) => a + b.toUpperCase());
  }
  // Exemples de leçon : « I am a pirate. = I'm a pirate. » se lit en deux phrases, « (= …) » ne se lit pas.
  texte = texte.replace(/\s*\(=.*?\)/g, "").replace(/\s+=\s+/g, " ").trim();
  sons.push({ cle, texte, qui: qui || null, genre, pack });
}

for (const ile of [...window.ILES].sort((a, b) => a.num - b.num)) {
  const n = ile.num;
  const neutre = (genre, en) => ajoute(n, genre, en, null);
  const repliques = (liste, qui) => (liste || []).forEach(b => ajoute(n, "replique", b.en, b.qui || qui));
  for (const lot of ile.lots || []) for (const m of lot.mots) { neutre("mot", m.en); neutre("phrase", m.ph); }
  for (const g of ile.grammaire || []) {
    for (const x of (g.lecon && g.lecon.exemples) || []) neutre("phrase", x.en);
    for (const t of g.trous || []) neutre("phrase", t.q.replace("___", () => t.r));
    for (const o of g.ordres || []) neutre("phrase", o.en);
  }
  for (const t of ile.textes || []) {
    for (const p of t.phrases) neutre("phrase", p.en);
    for (const q of t.questions) neutre("phrase", q.q);
  }
  repliques(ile.arrivee);
  for (const d of ile.dialogues || []) for (const t of d.tours) {
    if (t.choix) t.choix.filter(c => c.ok).forEach(c => neutre("phrase", c.en));
    else repliques([t], d.qui);
  }
  if (ile.boss) for (const k of ["avant", "apres", "piques"]) repliques(ile.boss[k], ile.boss.id);
  if (ile.recrue) repliques(ile.recrue.scene, ile.recrue.id);
  const ep = ile.epilogue;
  repliques(Array.isArray(ep) ? ep : ep && ep.scene);
}
process.stdout.write(JSON.stringify(sons, null, 1) + "\n");
