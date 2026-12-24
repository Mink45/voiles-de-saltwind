/* Noyau : petits outils, sauvegarde, sons, voix, difficulté adaptative, mémoire espacée. */
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const attendre = ms => new Promise(r => setTimeout(r, ms));
const borne = (x, a, b) => Math.max(a, Math.min(b, x));
const hasard = t => t[Math.floor(Math.random() * t.length)];
const melange = t => { t = [...t]; for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
const echap = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/** crée un élément ; les attributs commençant par « on » sont des écouteurs */
function el(balise, attr = {}, html) {
  const e = document.createElement(balise);
  for (const k in attr) k.startsWith("on") ? e.addEventListener(k.slice(2), attr[k]) : attr[k] != null && e.setAttribute(k, attr[k]);
  if (html != null) e.innerHTML = html;
  return e;
}
const jourDe = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
function distance(a, b) { // Levenshtein
  const t = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { let p = t[0]; t[0] = i; for (let j = 1; j <= b.length; j++) { const q = t[j]; t[j] = Math.min(t[j] + 1, t[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } }
  return t[b.length];
}
const CALME = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ───────── Sauvegarde ───────── */
const CLE = "saltwind-1";
const NEUF = () => ({
  v: 1, nom: "", look: { peau: 1, coiffure: 0, cheveux: 2, tenue: 0, coiffe: 0 },
  bateau: { voile: 0, coque: 0, pavillon: { embleme: 0, fond: 0 } },
  niveaux: { mots: 1.8, ecoute: 1.8, ecrire: 1.4, grammaire: 1.8, lire: 1.8 },
  essais: {}, items: {}, gram: {}, etapes: {}, arrivees: {}, pieces: 0, tresors: [], recrues: ["pip"], trio: [], coquillages: [],
  achats: { tenue: [0, 1], coiffe: [0, 1], voile: [0, 1], coque: [0], embleme: [0, 1, 2, 3], fond: [0, 1, 2, 3, 4, 5, 6, 7] },
  marins: null, jours: {}, record: 0, rang: 0, vus: {}, fin: false,
  reglages: { bruits: true, musique: true, voix: true, aide: 0, toutouvrir: false }
});
let P = NEUF();
function fusion(base, x) { for (const k in x) base[k] = (x[k] && typeof x[k] === "object" && !Array.isArray(x[k]) && base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) ? fusion(base[k], x[k]) : x[k]; return base; }
function charger() { try { const s = localStorage.getItem(CLE); if (s) P = fusion(NEUF(), JSON.parse(s)); } catch (e) { console.warn("sauvegarde illisible", e); } }
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(P)); } catch (e) { console.warn("sauvegarde impossible", e); } }
function exporter() { return "SALT1." + btoa(unescape(encodeURIComponent(JSON.stringify(P)))); }
function importer(code) {
  const m = String(code).replace(/\s+/g, "").match(/^SALT1\.(.+)$/); if (!m) return false;
  try { const x = JSON.parse(decodeURIComponent(escape(atob(m[1])))); if (!x || x.v !== 1 || typeof x.items !== "object") return false; P = fusion(NEUF(), x); sauver(); return true; } catch { return false; }
}
/** statistiques du jour : secondes jouées, réponses, réussites */
function aujourdhui() { const j = jourDe(); return P.jours[j] || (P.jours[j] = { s: 0, n: 0, ok: 0, peche: 0, etapes: 0, combo: 0, paye: [] }); }
let dernierGeste = 0;
addEventListener("pointerdown", () => { dernierGeste = Date.now(); }, true);
setInterval(() => { if (document.visibilityState === "visible" && Date.now() - dernierGeste < 60000 && P.nom) { aujourdhui().s += 5; } }, 5000);
addEventListener("pagehide", sauver); document.addEventListener("visibilitychange", () => { if (document.hidden) sauver(); });

/* ───────── Contenu : index des mots et des points de grammaire ───────── */
const MOTS = {}, GRAM = {}; let ARCHIPEL = [];
function indexer() {
  const FR = new Set(["fr", "phfr", "qfr", "astuce", "pourquoi", "regle", "piege", "consigne", "titre", "nom", "theme"]); // ponctuation française : espaces insécables
  const insecable = o => { for (const k in o) if (o[k] && typeof o[k] === "object") insecable(o[k]); else if (typeof o[k] === "string" && FR.has(k)) o[k] = o[k].replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0"); };
  (window.ILES || []).forEach(insecable); ARCHIPEL = (window.ILES || []).slice().sort((a, b) => a.num - b.num);
  for (const ile of ARCHIPEL) {
    ile.lots.forEach((lot, k) => lot.mots.forEach(m => { m.ile = ile.num; m.lot = lot.id; m.rangLot = k; MOTS[m.id] = m; }));
    ile.grammaire.forEach(g => { g.ile = ile.num; g.cle = ile.id + ":" + g.id; GRAM[g.cle] = g; });
  }
}
const etatMot = id => P.items[id] || { b: 0, d: 0, ok: 0, ko: 0 };
const estVu = id => !!P.items[id];
const estSu = id => etatMot(id).b >= 3;           // retrouvé un autre jour : on peut dire que c'est appris
const motsVus = () => Object.keys(P.items).filter(id => MOTS[id]);
const motsSus = () => motsVus().filter(estSu);
const aRevoir = () => { const t = Date.now(); return motsVus().filter(id => etatMot(id).d <= t).sort((a, b) => etatMot(a).b - etatMot(b).b || etatMot(a).d - etatMot(b).d); };

/* ───────── Mémoire espacée (boîtes 0 à 6) ───────── */
const H = 3600e3, DELAIS = [0, 0, 14 * H, 44 * H, 5 * 24 * H, 12 * 24 * H, 30 * 24 * H];
function noterMot(id, ok, aide) {
  const s = P.items[id] || (P.items[id] = { b: 0, d: 0, ok: 0, ko: 0 }), t = Date.now();
  if (ok) { s.ok++; if (!aide) { const du = t >= s.d; s.b = du ? Math.min(6, s.b + 1) : Math.max(s.b, Math.min(2, s.b + 1)); s.d = t + DELAIS[s.b]; } }
  else { s.ko++; s.b = Math.max(1, s.b - 2); s.d = t; }
}
/* ───────── Difficulté adaptative : une note de 1 à 5 par compétence ───────── */
const DOMAINES = { mots: "Vocabulaire", ecoute: "Écoute", ecrire: "Orthographe", grammaire: "Grammaire", lire: "Lecture" };
const flux = { ok: 0, ko: 0 }; // réussites ou erreurs d'affilée, toutes compétences confondues
const niveau = dom => borne(P.niveaux[dom] + P.reglages.aide * 0.8 - (flux.ko >= 2 ? 0.7 : 0), 1, 5);
function noterNiveau(dom, ok, { aide = false, vite = false } = {}) {
  if (ok) { flux.ok++; flux.ko = 0; } else { flux.ko++; flux.ok = 0; }
  const vus = P.essais[dom] = (P.essais[dom] || 0) + 1, elan = vus < 25 ? 2 : 1; // les premières réponses comptent double : on trouve vite son niveau
  const pas = ok ? (aide ? 0.01 : 0.05 + (flux.ok >= 4 ? 0.03 : 0) + (vite ? 0.02 : 0)) : -(0.24 + (flux.ko >= 2 ? 0.12 : 0));
  P.niveaux[dom] = borne(P.niveaux[dom] + pas * elan, 1, 5);
  const j = aujourdhui(); j.n++; if (ok) j.ok++;
}
/** enregistre une réponse complète */
function noter({ mot, gram, exo, dom, ok, aide, vite }) {
  noterNiveau(dom, ok, { aide, vite });
  if (mot) noterMot(mot, ok, aide);
  if (gram) { const g = P.gram[gram] || (P.gram[gram] = { ok: 0, ko: 0, r: [], x: {} }); ok ? g.ok++ : g.ko++; g.r = [...g.r, ok ? 1 : 0].slice(-20); if (exo) g.x[exo] = (g.x[exo] || 0) + (ok ? 1 : -1); }
}

/* ───────── Rangs ───────── */
const RANGS = [[0, "Moussaillonne"], [15, "Matelote"], [40, "Gabière"], [80, "Timonière"], [130, "Cheffe canonnière"], [190, "Seconde"], [260, "Capitaine"], [340, "Commodore"], [420, "Légende de Saltwind"]];
const rang = () => { const n = motsSus().length; let r = 0; RANGS.forEach(([s], i) => { if (n >= s) r = i; }); return r; };

/* ───────── Bruitages et musique (synthèse, rien à télécharger) ───────── */
const Son = {
  ctx: null, sortie: null, musiqueGain: null,
  ouvrir() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {}
      this.ctx = new C(); this.sortie = this.ctx.createGain(); this.sortie.gain.value = .5; this.sortie.connect(this.ctx.destination);
      this.musiqueGain = this.ctx.createGain(); this.musiqueGain.gain.value = 0; this.musiqueGain.connect(this.ctx.destination);
      const n = this.ctx.sampleRate, b = this.bruit = this.ctx.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state !== "running") this.ctx.resume().catch(() => {});
  },
  note(f, t = 0, d = .15, type = "triangle", v = .3, f2) {
    if (!this.ctx || !P.reglages.bruits) return; const c = this.ctx, o = c.createOscillator(), g = c.createGain(), q = c.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f, q); if (f2) o.frequency.exponentialRampToValueAtTime(f2, q + d);
    g.gain.setValueAtTime(0, q); g.gain.linearRampToValueAtTime(v, q + .008); g.gain.exponentialRampToValueAtTime(.001, q + d);
    o.connect(g).connect(this.sortie); o.start(q); o.stop(q + d + .02);
  },
  souffle(t = 0, d = .3, v = .4, f = 1200, f2 = 200, type = "lowpass") {
    if (!this.ctx || !P.reglages.bruits) return; const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), k = c.createBiquadFilter(), q = c.currentTime + t;
    s.buffer = this.bruit; s.loop = true; k.type = type; k.frequency.setValueAtTime(f, q); k.frequency.exponentialRampToValueAtTime(f2, q + d);
    g.gain.setValueAtTime(v, q); g.gain.exponentialRampToValueAtTime(.001, q + d); s.connect(k).connect(g).connect(this.sortie); s.start(q); s.stop(q + d + .02);
  },
  toc() { this.note(520, 0, .06, "square", .08); },
  juste() { this.note(660, 0, .1, "triangle", .3); this.note(990, .08, .18, "triangle", .3); },
  faux() { this.note(220, 0, .22, "triangle", .3, 140); },
  coup(fort) { this.souffle(0, fort ? .5 : .28, .7, 1800, 120); this.note(fort ? 120 : 160, 0, .3, "sine", .6, 45); },
  canon() { this.souffle(0, .5, .8, 900, 80); this.note(90, 0, .4, "sine", .7, 35); },
  plouf() { this.souffle(0, .45, .5, 600, 2400, "bandpass"); this.note(300, 0, .2, "sine", .2, 90); },
  bulle() { this.note(500 + Math.random() * 300, 0, .09, "sine", .2, 1200); },
  piece() { this.note(1320, 0, .07, "square", .1); this.note(1760, .06, .2, "square", .1); },
  pouvoir() { [440, 554, 659, 880, 1109].forEach((f, i) => this.note(f, i * .05, .2, "sawtooth", .1)); },
  victoire() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => { this.note(f, i * .11, .25, "triangle", .3); this.note(f / 2, i * .11, .25, "square", .05); }); },
  coffre() { [392, 494, 587, 784, 988].forEach((f, i) => this.note(f, i * .09, .35, "triangle", .25)); this.souffle(.45, .6, .1, 6000, 9000, "highpass"); },

  // Musique : deux petites danses de marins originales, jouées par un accordéon de synthèse
  AIRS: {
    mer: { tempo: 112, basse: [38, 38, 45, 43, 38, 36, 43, 38], air: "62 . 65 69 . 67 65 . 64 65 67 . 69 . 72 74 . 72 69 . 67 65 64 . 67 . 69 70 . 69 67 . 65 64 65 67 65 . 62 64 . 60 62 . . . . ." },
    combat: { tempo: 150, basse: [40, 40, 43, 45, 40, 38, 36, 35], air: "64 64 67 71 . 69 67 . 66 67 . 64 69 . 71 74 . 71 69 67 . 71 . . 76 . 74 71 . 69 71 69 67 66 . 64 62 . 66 67 . 66 63 . 66 71 . ." }
  },
  air: null, minuteur: 0, prochaine: 0, pasM: 0,
  musique(nom) { this.air = nom; this.regler(); },
  regler() {
    clearInterval(this.minuteur); if (!this.ctx) return;
    const actif = this.air && P.reglages.musique && !document.hidden; this.musiqueGain.gain.setTargetAtTime(actif ? .055 : 0, this.ctx.currentTime, .3); if (!actif) return;
    this.pasM = 0; this.prochaine = this.ctx.currentTime + .1; this.minuteur = setInterval(() => this.avancer(), 90);
  },
  baisser(oui) { if (this.ctx && this.air && P.reglages.musique) this.musiqueGain.gain.setTargetAtTime(oui ? .018 : .055, this.ctx.currentTime, .12); },
  avancer() {
    const A = this.AIRS[this.air]; if (!A) return; const notes = A.notes || (A.notes = A.air.split(" ")), d = 60 / A.tempo / 2;
    if (this.prochaine < this.ctx.currentTime - 1) this.prochaine = this.ctx.currentTime;
    while (this.prochaine < this.ctx.currentTime + .25) {
      const i = this.pasM % notes.length, n = notes[i], t = this.prochaine, tour = Math.floor(this.pasM / notes.length) % 4;
      if (n !== "." && tour !== 3) { let l = 1; while (notes[i + l] === ".") l++; this.jouer(+n + (tour === 2 ? 12 : 0), t, d * Math.min(l, 3) * .95, "sawtooth", .35); this.jouer(+n + (tour === 2 ? 12 : 0) + .08, t, d * Math.min(l, 3) * .95, "square", .18); }
      const b = A.basse[Math.floor(i / 6) % A.basse.length];
      if (i % 6 === 0) this.jouer(b, t, d * 2.4, "triangle", 1); if (i % 6 === 3) { this.jouer(b + 12, t, d, "triangle", .5); this.jouer(b + 19, t, d, "triangle", .4); }
      this.pasM++; this.prochaine += d;
    }
  },
  jouer(m, t, d, type, v) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(), k = c.createBiquadFilter(); o.type = type; o.frequency.value = 440 * 2 ** ((m - 69) / 12); k.type = "lowpass"; k.frequency.value = 1700;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .03); g.gain.setValueAtTime(v, t + d * .7); g.gain.linearRampToValueAtTime(0, t + d); o.connect(k).connect(g).connect(this.musiqueGain); o.start(t); o.stop(t + d + .02);
  }
};
document.addEventListener("visibilitychange", () => { Son.regler(); if (document.hidden) Voix.taire(); });

/* ───────── Voix : enregistrements du dossier voix/, sinon voix anglaise de l'appareil ───────── */
const MUET = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
const Voix = {
  index: null, packs: {}, lecteur: new Audio(), url: null, jeton: 0, pret: false, finir: null,
  async preparer() { try { const r = await fetch("voix/index.json"); if (r.ok) this.index = (await r.json()).sons; } catch {} },
  /** iPhone : le lecteur doit être lancé une première fois pendant un toucher */
  debloquer() { if (this.pret) return; this.pret = true; this.lecteur.src = MUET; const p = this.lecteur.play(); if (p) p.catch(() => { this.pret = false; }); },
  pack(n) { return this.packs[n] || (this.packs[n] = fetch("voix/ile" + n + ".bin").then(r => { if (!r.ok) throw 0; return r.blob(); }).catch(e => { delete this.packs[n]; throw e; })); },
  taire() { this.jeton++; this.lecteur.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); if (this.finir) { this.finir(); this.finir = null; } Son.baisser(false); },
  /** dit un texte ; renvoie une promesse tenue à la fin de la lecture */
  async dire(texte, { qui = null, lent = false } = {}) {
    if (!P.reglages.voix || !texte) return; this.taire(); const j = this.jeton; Son.baisser(true);
    const s = this.index && (qui && this.index[qui + "|" + texte] || this.index[texte]);
    if (s) try {
      const b = await this.pack(s[0]); if (j !== this.jeton) return;
      if (this.url) URL.revokeObjectURL(this.url); this.url = URL.createObjectURL(b.slice(s[1], s[1] + s[2], "audio/mpeg"));
      const a = this.lecteur; a.src = this.url; a.preservesPitch = a.webkitPreservesPitch = true; a.defaultPlaybackRate = a.playbackRate = lent ? .68 : 1;
      await new Promise((ok, ko) => { this.finir = ok; a.onended = ok; a.onerror = ko; a.play().catch(ko); setTimeout(ok, 15000); });
      if (j === this.jeton) { this.finir = null; Son.baisser(false); } return;
    } catch { if (j !== this.jeton) return; }
    await this.synthese(texte.replace(/,? ?\{NOM\}/g, ""), lent); if (j === this.jeton) Son.baisser(false);
  },
  synthese(texte, lent) {
    return new Promise(ok => {
      if (!window.speechSynthesis) return ok(); const u = new SpeechSynthesisUtterance(texte), v = speechSynthesis.getVoices().filter(x => /^en/i.test(x.lang));
      const note = x => (/en.GB/i.test(x.lang) ? 4 : 0) + (/premium|enhanced|natural|siri/i.test(x.name) ? 3 : 0) + (/kate|serena|daniel|martha|arthur|google uk/i.test(x.name) ? 2 : 0) - (/eloquence|albert|zarvox|bells|whisper|trinoids|bubbles|jester/i.test(x.name) ? 9 : 0);
      const m = v.sort((a, b) => note(b) - note(a))[0]; if (m) u.voice = m; u.lang = m ? m.lang : "en-GB"; u.rate = lent ? .6 : .88; this.finir = ok; u.onend = u.onerror = ok; setTimeout(ok, 8000); speechSynthesis.speak(u);
    });
  }
};
addEventListener("pointerup", () => { Son.ouvrir(); Voix.debloquer(); }, true);
addEventListener("click", () => { Son.ouvrir(); Voix.debloquer(); }, true);
