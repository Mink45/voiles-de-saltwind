/* Questions : choix du prochain exercice selon la mémoire et le niveau, puis affichage. */
"use strict";
const norme = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?,]/g, "").replace(/\s+/g, " ").trim();
const regEn = m => new RegExp("(^|[^A-Za-z])(" + m.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z])", "i");
/* « don't » et « do not » sont la même réponse : on compare les formes longues */
const longue = s => norme(s).replace(/\bcan't\b|\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not").replace(/\b(i)'m\b/g, "$1 am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will").replace(/\b(i|you|he|she|it|we|they)'d\b/g, "$1 would").replace(/\b(he|she|it|that|there|here|what|where|who|how|when|why)'s\b/g, "$1 is").trim();
/** anglais juste, mais ce n'est pas la tournure travaillée : on le dit, sans compter d'erreur */
function justeAussi(t, s) {
  if (!t) return false; const v = norme(s), r = norme(t.r);
  if ({ "have got": ["have"], "has got": ["has"], "haven't got": ["don't have", "do not have"], "hasn't got": ["doesn't have", "does not have"] }[r]?.includes(v)) return "C’est juste aussi ! Ici, entraîne-toi avec <b class='en'>got</b>.";
  if (/\?/.test(t.q) && ["some", "any"].includes(r) && ["some", "any"].includes(v)) return r === "any" ? "Dans une question, <b class='en'>some</b> s’entend aussi. Ici, entraîne-toi avec <b class='en'>any</b>." : "<b class='en'>Any</b> s’entend aussi. Mais quand on propose quelque chose, on préfère <b class='en'>some</b>.";
  if (/ing$/.test(r) && /\b(like|love|hate)s?\b/.test(t.q) && /^to [a-z]+$/.test(v) && distance(v.slice(3), r.slice(0, -3)) <= 1) return "C’est juste aussi ! Ici, entraîne-toi avec <b class='en'>-ing</b>.";
  return false;
}
/* sens français d'un mot, un par un : « gros, grand (en hauteur) » → gros · grand */
const sensFr = (m, nu) => m.fr.toLowerCase().split(/[,;]/).map(x => (nu ? x.replace(/\(.*?\)/g, "") : x).trim()).filter(Boolean);
/** vrai si les deux mots pourraient être justes tous les deux ; dans une phrase, les précisions entre parenthèses ne se voient pas */
function memeSens(a, b, phrase) {
  if (phrase) { const s = sensFr(b, true); return sensFr(a, true).some(x => s.includes(x)); }
  const pre = m => sensFr(m).map(x => [x.replace(/\(.*?\)/g, "").trim(), /\(/.test(x)]), s = pre(b); return pre(a).some(([x, p]) => s.some(([y, q]) => x === y && !(p && q)));
}
/* images qu'on peut confondre à l'oreille (« bird » : 🐦 ou 🦜 ?) : jamais proposées ensemble en réponse */
const IMAGES_PROCHES = ["🐦🦜", "⛄❄️🥶", "⛈️🌧️🌩️", "☀️🌞🥵", "🏖️🏝️🌊", "📖📓", "🖊️✏️✍️", "🚆🚇🚋", "🚌🚏", "🕰️⏰", "🥩🍗", "😃😂🤗", "🙁😭", "😮😱", "👩‍⚕️👩‍🔬", "🌉🏢", "🧃🥛", "🏠🏫"];
const imageNette = mot => m => !!m.e && !IMAGES_PROCHES.some(g => g.includes(m.e) && g.includes(mot.e));
const nbChoix = n => n < 1.3 ? 2 : n < 2.6 ? 3 : 4;

/** mauvaises réponses : éloignées quand c'est difficile pour elle, proches quand elle est à l'aise */
function leurres(mot, n, niv, filtre = () => true) {
  const ile = ARCHIPEL[mot.ile - 1], prises = new Set([mot.fr.toLowerCase(), mot.en.toLowerCase()]), r = [];
  const bons = l => l.filter(m => m.id !== mot.id && filtre(m) && !(m.alt || []).includes(mot.en) && !(mot.alt || []).includes(m.en) && !memeSens(mot, m) && (!m.e || m.e !== mot.e));
  const lot = bons(ile.lots[mot.rangLot].mots), proche = m => distance(m.en, mot.en) / Math.max(m.en.length, mot.en.length) - (m.en[0] === mot.en[0] ? .25 : 0);
  let ordre = niv >= 3 ? [...lot].sort((a, b) => proche(a) - proche(b)).slice(0, n + 3) : melange(lot);
  if (niv >= 3) ordre = melange(ordre).concat(melange(lot));
  ordre = ordre.concat(melange(bons(ile.lots.flatMap(l => l.mots))));
  for (const m of ordre) { const f = m.fr.toLowerCase(), e = m.en.toLowerCase(); if (prises.has(f) || prises.has(e)) continue; prises.add(f); prises.add(e); r.push(m); if (r.length >= n) break; }
  return r;
}

const TYPES_MOT = {
  image: { dom: "mots", ok: () => true },
  sens: { dom: "mots", ok: () => true },
  ecoute: { dom: "ecoute", ok: () => P.reglages.voix },
  phrase: { dom: "lire", ok: m => m.ph && regEn(m).test(m.ph) },
  lettres: { dom: "ecrire", ok: m => /^[a-z' -]+$/i.test(m.en) && m.en.length > 1 && m.en.replace(/[^a-z]/gi, "").length <= 11 },
  dictee: { dom: "ecrire", ok: m => /^[a-z' -]+$/i.test(m.en) && m.en.length <= 14 }
};
function typePour(mot, facile) {
  const b = etatMot(mot.id).b, ne = niveau("ecrire");
  let l = facile ? ["image", "sens"] : b === 0 ? ["image", "sens", "sens"] : b === 1 ? ["sens", "ecoute", "image", "phrase", "ecoute"] : b === 2 ? ["ecoute", "phrase", "lettres", "lettres"] : b === 3 ? ["lettres", "phrase", "ecoute", "lettres"] : ["lettres", "phrase", "ecoute", "dictee"];
  if (!facile && b >= 3 && ne >= 3) l.push("dictee", "dictee");
  l = l.filter(t => TYPES_MOT[t].ok(mot)); return hasard(l.length ? l : ["sens"]);
}
/** fabrique une question sur un mot */
function questionMot(mot, type) {
  const q = { genre: "mot", type, mot, dom: TYPES_MOT[type].dom, dit: mot.en }, niv = niveau(q.dom);
  if (["image", "sens", "ecoute", "phrase"].includes(type)) {
    let faux = leurres(mot, nbChoix(niv) - 1, niv, type === "phrase" ? m => !memeSens(mot, m, true) : undefined);
    if (type === "ecoute" && mot.e && Math.random() < .6) { const f = leurres(mot, nbChoix(niv) - 1, niv, imageNette(mot)); if (f.length) { faux = f; q.images = true; } }
    q.choix = melange([mot, ...faux]).map(m => ({ mot: m, ok: m === mot }));
  }
  return q;
}
function choisirExo(liste, cle, champ, dom) {
  const n = niveau(dom), nMax = n < 2 ? 1 : n < 3.3 ? 2 : 3, x = (P.gram[cle] || { x: {} }).x;
  const note = (e, i) => (P.vus[cle + champ + i] || 0) * 2 + (x[champ + i] || 0) * .8 + (e.n > nMax ? (e.n - nMax) * 6 : 0) + (nMax === 3 && e.n === 1 ? 1.5 : 0) + Math.random();
  const i = liste.map((e, i) => [note(e, i), i]).sort((a, b) => a[0] - b[0])[0][1]; P.vus[cle + champ + i] = (P.vus[cle + champ + i] || 0) + 1; return i;
}
function questionGram(g, type, forcer) {
  const n = niveau("grammaire"); type = type || hasard(n < 1.6 ? ["trou", "trou", "ordre"] : n < 3 ? ["trou", "trou", "ordre", "juste"] : ["trou", "ordre", "juste", "ecrire"]);
  if (type === "ordre") {
    const i = forcer != null ? forcer : choisirExo(g.ordres, g.cle, "o", "grammaire"), o = g.ordres[i]; return { genre: "gram", type, gram: g, exo: "o" + i, no: i, dom: "grammaire", ...prepOrdre(o, n), dit: o.en, fr: o.fr };
  }
  const i = forcer != null ? forcer : choisirExo(g.trous, g.cle, "t", "grammaire"), t = g.trous[i], q = { genre: "gram", type, gram: g, exo: "t" + i, no: i, dom: "grammaire", trou: t, fr: t.fr, dit: t.q.replace("___", t.r).replace(/\s+/g, " "), pourquoi: t.pourquoi };
  if (type === "ecrire" && (t.r.length > 12 || /[^A-Za-z' -]/.test(t.r))) q.type = type = "trou";
  if (type !== "ecrire") q.choix = melange([t.r, ...melange(t.faux).slice(0, Math.max(1, nbChoix(n) - 1))]).map(x => ({ txt: type === "juste" ? t.q.replace("___", x).replace(/ ([.,?!])/g, "$1") : x, ok: x === t.r }));
  return q;
}
const COMMUNS = new Set("the a an my your his her our their it he she we you they this that these those there here is are am was were do does did don't can can't have has what where who when why how which please there's it's he's she's we're they're you're what's where's some no yes".split(" "));
/** découpe une phrase en étiquettes ; à bon niveau, la majuscule et le point ne trahissent plus l'ordre (sauf There : « behind us there were… » serait juste aussi) */
function prepOrdre(o, niv) {
  let mots = o.en.split(" ");
  if (niv >= 2.8) { const d = mots[0].toLowerCase(); if (COMMUNS.has(d) && !(d === "there" && !o.en.endsWith("?"))) mots[0] = d; mots[mots.length - 1] = mots[mots.length - 1].replace(/[.!]$/, ""); }
  let etiq = mots.map((t, i) => ({ t, i })), g = 0; do etiq = melange(etiq); while (mots.length > 2 && etiq.every((x, i) => x.t === mots[i]) && g++ < 9);
  return { mots, etiq };
}

/** Réserve de questions d'une étape : fait revenir les erreurs, alterne nouveautés et révisions. */
class Reserve {
  constructor({ mots = [], grams = [], partGram = null, revision = .2, types = null, typesGram = null }) {
    this.mots = mots.map(id => MOTS[id]).filter(Boolean); this.grams = grams; this.types = types; this.typesGram = typesGram;
    this.partGram = partGram == null ? (grams.length ? (this.mots.length ? .5 : 1) : 0) : partGram; this.revision = revision; this.compte = {}; this.retour = []; this.dernier = null; this.dette = 0;
  }
  suivante() {
    this.retour.forEach(r => r.t--);
    if (flux.ko >= 2 && this.dette < 1) { // deux erreurs de suite : une question de confiance
      this.dette = 3; const surs = motsVus().filter(id => etatMot(id).b >= 2 && etatMot(id).ko < etatMot(id).ok && id !== this.dernier); if (surs.length) return this.marquer(questionMot(MOTS[hasard(surs)], "image"), true);
    }
    this.dette--;
    const k = this.retour.findIndex(r => r.t <= 0);
    if (k >= 0) { const r = this.retour.splice(k, 1)[0]; return this.marquer(r.mot ? questionMot(r.mot, this.filtrer(r.mot, r.dur ? typePour(r.mot) : typePour(r.mot, true))) : questionGram(r.gram, ["ordre", "juste", "ecrire"].includes(r.type) && r.type !== "ecrire" ? r.type : "trou", r.no)); }
    if (this.grams.length && Math.random() < this.partGram) { const g = [...this.grams].sort((a, b) => (this.compte[a.cle] || 0) - (this.compte[b.cle] || 0) + Math.random() - .5)[0]; return this.marquer(questionGram(g, this.typesGram && hasard(this.typesGram))); }
    let l = this.mots; const vieux = Math.random() < this.revision ? aRevoir().filter(id => id !== this.dernier && !this.mots.some(m => m.id === id)) : [];
    if (vieux.length) { const m = MOTS[hasard(vieux.slice(0, 12))]; return this.marquer(questionMot(m, this.filtrer(m, typePour(m)))); }
    if (!l.length) l = motsVus().map(id => MOTS[id]); if (!l.length) l = ARCHIPEL[0].lots[0].mots;
    const note = m => (this.compte[m.id] || 0) * 3 + etatMot(m.id).b * .6 + (m.id === this.dernier ? 50 : 0) + Math.random() * 1.5; const m = l.map(m => [note(m), m]).sort((a, b) => a[0] - b[0])[0][1];
    return this.marquer(questionMot(m, this.filtrer(m, typePour(m))));
  }
  filtrer(m, t) { if (!this.types || this.types.includes(t)) return t; const l = this.types.filter(x => TYPES_MOT[x].ok(m)); return l.length ? hasard(l) : t; }
  marquer(q, confiance) { const c = q.mot ? q.mot.id : q.gram.cle; this.compte[c] = (this.compte[c] || 0) + 1; this.dernier = c; q.confiance = confiance; return q; }
  resultat(q, ok) { if (!ok) this.retour.push({ t: 3, mot: q.mot, gram: q.mot ? null : q.gram, no: q.no, type: q.type }); }
}

/* ───────── Affichage ───────── */
const objet = (id, c = "") => `<span class="ico ${c}">${DECORS.objet(id)}</span>`;
const boutonSon = (txt, qui, c = "") => `<button class="b-son ${c}" data-dire="${echap(txt)}"${qui ? ` data-qui="${qui}"` : ""} aria-label="Écouter">${objet("haut_parleur")}</button>`;
const boutonLent = (txt, qui) => `<button class="b-son petit" data-dire="${echap(txt)}" data-lent="1"${qui ? ` data-qui="${qui}"` : ""} aria-label="Écouter lentement">${objet("tortue_lente")}</button>`;
document.addEventListener("click", e => { const b = e.target.closest("[data-dire]"); if (b) { e.stopPropagation(); b.classList.remove("bat"); void b.offsetWidth; b.classList.add("bat"); Voix.dire(b.dataset.dire, { qui: b.dataset.qui, lent: !!b.dataset.lent }); } });
const visuel = m => m.e ? `<span class="visuel${/^[0-9]+$/.test(m.e) ? " chiffre" : ""}">${m.e}</span>` : "";

const CONSIGNES = { image: "Comment dit-on en anglais ?", sens: "Que veut dire ce mot ?", ecoute: "Écoute bien. C’est quoi ?", phrase: "Quel mot manque ?", lettres: "Écris le mot en anglais", dictee: "Écris le mot en anglais", trou: "Complète la phrase", ordre: "Remets les mots dans l’ordre", juste: "Quelle phrase traduit bien le français ?", ecrire: "Écris ce qui manque" };

/** clavier dessiné par le jeu : pas de correction automatique qui donnerait la réponse */
function clavier(surTouche, attendu) {
  const c = el("div", { class: "clavier" }), extra = (/ /.test(attendu) ? ["␣"] : []).concat(/'/.test(attendu) ? ["'"] : [], /-/.test(attendu) ? ["-"] : []);
  for (const r of ["azertyuiop", "qsdfghjklm", "wxcvbn"]) { const l = el("div", { class: "rang" }); [...r].forEach(x => l.append(el("button", { class: "touche", onclick: () => surTouche(x) }, x))); if (r[0] === "w") { extra.forEach(x => l.append(el("button", { class: "touche", onclick: () => surTouche(x === "␣" ? " " : x) }, x))); l.append(el("button", { class: "touche large", "aria-label": "Effacer", onclick: () => surTouche("eff") }, "⌫")); } c.append(l); }
  const phys = e => { if (!c.isConnected) return removeEventListener("keydown", phys); if (/^[a-z' -]$/i.test(e.key)) { e.preventDefault(); surTouche(e.key.toLowerCase()); } else if (e.key === "Backspace") surTouche("eff"); else if (e.key === "Enter") surTouche("ok"); };
  addEventListener("keydown", phys); return c;
}

/**
 * Pose une question dans un panneau. Première erreur : on élimine, on donne un indice, elle retente.
 * Deuxième erreur : la réponse est montrée et expliquée. Renvoie {ok, premier, aide, vite}.
 * `prise` reçoit les actions d'aide utilisables par les pouvoirs.
 */
function poser(panneau, q, { prise = {}, pendant = () => {} } = {}) {
  return new Promise(fini => {
    poser.courante = q; const m = q.mot, t0 = Date.now(), niv = niveau(q.dom); let essais = 0, aide = false, clos = false, protege = false;
    let haut = "", dessous = "";
    if (q.type === "image") haut = `${visuel(m)}<b class="grand">${echap(m.fr)}</b>`;
    if (q.type === "sens") haut = `<b class="grand en">${echap(m.en)}</b>${boutonSon(m.en)}`;
    if (q.type === "ecoute") haut = `${boutonSon(m.en, null, "enorme")}${boutonLent(m.en)}`;
    if (q.type === "phrase") { haut = `<p class="phrase en">${echap(m.ph).replace(regEn(m), "$1<i class='trou'></i>")}</p>`; dessous = `<p class="fr">${echap(m.phfr)}</p>`; }
    if (q.type === "lettres" || q.type === "dictee") haut = `${visuel(m)}<b class="grand">${echap(m.fr)}</b>${niv < 3.4 ? boutonSon(m.en) : ""}`;
    if (q.type === "trou" || q.type === "ecrire") { haut = `<p class="phrase en">${echap(q.trou.q).replace("___", "<i class='trou'></i>")}</p>`; dessous = `<p class="fr">${echap(q.fr)}</p>`; }
    if (q.type === "ordre" || q.type === "juste") haut = `<p class="fr fort">${echap(q.fr)}</p>`;
    panneau.innerHTML = `<div class="q q-${q.type}"><p class="consigne">${q.confiance ? "Une que tu connais ! " : ""}${CONSIGNES[q.type]}</p><div class="enonce">${haut}</div>${dessous}<div class="zone"></div><div class="retour" aria-live="polite"></div></div>`;
    panneau.scrollTop = 0;
    const zone = $(".zone", panneau), retour = $(".retour", panneau), trou = $(".trou", panneau);
    const bonne = m ? m.en : q.type === "trou" || q.type === "ecrire" ? q.trou.r : q.dit;

    const indice = () => {
      if (q.type === "ecoute") { Voix.dire(m.en, { lent: true }); return "Réécoute, plus lentement."; }
      if (q.type === "sens") return m.astuce ? echap(m.astuce) : m.ph ? `Dans une phrase : <i class="en">${echap(m.ph)}</i>` : "Prononce-le à voix haute.";
      if (q.type === "image" || q.type === "phrase") return `Le mot commence par <b class="en">${echap(m.en.slice(0, m.en.length > 5 ? 2 : 1))}…</b>`;
      if (q.type === "lettres" || q.type === "dictee") return m.astuce ? echap(m.astuce) : `Écoute chaque son. Il y a ${m.en.replace(/[^a-z]/gi, "").length} lettres.`;
      return `<b>${echap(q.gram.nom)}.</b> ${echap(q.gram.lecon.piege)}`;
    };
    const terminer = async ok => {
      if (clos) return; clos = true; const premier = ok && essais === 0, vite = premier && !aide && Date.now() - t0 < 5000; panneau.classList.add("fige");
      if (trou) { trou.textContent = bonne; trou.classList.add("plein"); }
      $$(".choix button", zone).forEach(b => b.dataset.ok ? b.classList.add("bon") : b.classList.add("pale"));
      const rep = { ok, premier, aide, vite, protege: !ok && protege };
      pendant(rep); const parole = Voix.dire(q.type === "phrase" ? m.ph : q.dit);
      if (ok) { Son.juste(); await Promise.race([Promise.all([attendre(900), parole]), attendre(3800)]); fin(rep); }
      else {
        Son.faux(); const exp = m ? `<p><b class="en">${echap(m.en)}</b> = ${echap(m.fr)} ${boutonSon(m.en)}</p>${m.astuce ? `<p class="petit">${echap(m.astuce)}</p>` : m.ph ? `<p class="petit en">${echap(m.ph)}</p>` : ""}` : `<p><b class="en">${echap(q.dit)}</b> ${boutonSon(q.dit)}</p><p class="petit">${echap(q.pourquoi || q.gram.lecon.piege)}</p>`;
        retour.innerHTML = `<div class="correction"><p class="titre">La réponse :</p>${exp}</div>`; const b = el("button", { class: "btn", onclick: () => fin(rep) }, "J’ai compris"); retour.append(b); b.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    };
    const fin = r => { panneau.classList.remove("fige"); fini(r); };
    const rate = precision => {
      essais++; if (essais >= 2) return terminer(false);
      Son.faux(); retour.innerHTML = `<div class="indice"><b>Pas tout à fait. Essaie encore !</b> ${precision || indice()}</div>`; retour.firstChild.scrollIntoView({ block: "nearest", behavior: "smooth" });
    };

    /* choix */
    if (q.choix) {
      const c = el("div", { class: "choix n" + q.choix.length + (q.images ? " images" : "") + (q.type === "juste" ? " longs" : "") });
      q.choix.forEach(x => {
        const enAnglais = q.type !== "sens" && q.type !== "ecoute", txt = x.mot ? (q.images ? visuel(x.mot) : enAnglais ? x.mot.en : x.mot.fr) : x.txt;
        const b = el("button", { class: "rep" + (enAnglais ? " en" : ""), onclick: () => { if (clos || b.disabled) return; if (x.ok) terminer(true); else { b.disabled = true; b.classList.add("mauvais"); if (q.choix.length === 2) essais = 1; rate(); } } }, x.mot && q.images ? txt : echap(txt));
        if (x.ok) b.dataset.ok = "1"; c.append(b);
      });
      zone.append(c);
      prise.retirer = () => { const f = melange($$("button:not([data-ok]):not(:disabled)", c)); if (f.length < 2 && q.choix.length > 2 && !f.length) return false; if (!f.length) return false; f.slice(0, 2).forEach(b => { b.disabled = true; b.classList.add("retire"); }); aide = true; return true; };
    }
    /* lettres mélangées */
    if (q.type === "lettres") {
      const cible = m.en, cases = [...cible].map(x => ({ x, fixe: !/[a-z]/i.test(x), v: null })), n = niv; if (n < 1.7) { cases[0].fixe = true; }
      const manque = cases.filter(k => !k.fixe).map(k => k.x), nbPlus = n < 2.2 ? 0 : n < 3.2 ? 2 : 3, plus = melange([..."aeiourstlnmpcdhgbky"].filter(x => !manque.includes(x))).slice(0, nbPlus);
      const tuiles = melange([...manque, ...plus]).map(t => ({ t, pris: false })), ligne = el("div", { class: "cases" }), bac = el("div", { class: "tuiles" });
      const dessine = () => {
        ligne.innerHTML = ""; cases.forEach(k => { const b = el("button", { class: "case" + (k.fixe ? " fixe" : k.v ? " pleine" : "") + (k.x === " " ? " espace" : ""), onclick: () => { if (clos || k.fixe || !k.v || k.bloque) return; k.v.pris = false; k.v = null; dessine(); } }, k.fixe ? k.x : k.v ? k.v.t : ""); ligne.append(b); });
        bac.innerHTML = ""; tuiles.forEach(t => bac.append(el("button", { class: "tuile" + (t.pris ? " pris" : ""), disabled: t.pris ? "" : null, onclick: () => mettre(t) }, t.t)));
      };
      const mettre = t => {
        if (clos) return; const k = cases.find(k => !k.fixe && !k.v); if (!k) return; Son.toc(); k.v = t; t.pris = true; dessine();
        if (cases.every(k => k.fixe || k.v)) {
          if (cases.every(k => k.fixe || k.v.t.toLowerCase() === k.x.toLowerCase())) return terminer(true);
          const justes = cases.filter(k => !k.fixe && k.v.t.toLowerCase() === k.x.toLowerCase()).length; rate(`Les lettres bien placées restent. ${justes ? "" : indice()}`);
          if (!clos) { cases.forEach(k => { if (k.fixe) return; if (k.v.t.toLowerCase() === k.x.toLowerCase()) k.bloque = true; else { k.v.pris = false; k.v = null; } }); setTimeout(dessine, 350); }
        }
      };
      zone.append(ligne, bac); dessine();
      prise.lettre = (nb = 1) => { aide = true; for (let i = 0; i < nb; i++) { const k = cases.find(k => !k.fixe && !(k.v && k.v.t.toLowerCase() === k.x.toLowerCase())); if (!k || clos) break; if (k.v) { k.v.pris = false; k.v = null; } let t = tuiles.find(t => !t.pris && t.t.toLowerCase() === k.x.toLowerCase()); if (!t) { const o = cases.find(o => o !== k && !o.fixe && o.v && o.v.t.toLowerCase() === k.x.toLowerCase() && o.x.toLowerCase() !== k.x.toLowerCase()); if (!o) break; t = o.v; o.v = null; } k.v = t; t.pris = true; k.bloque = true; } dessine(); if (cases.every(k => k.fixe || k.v && k.v.t.toLowerCase() === k.x.toLowerCase())) terminer(true); return true; };
    }
    /* écriture libre */
    if (q.type === "dictee" || q.type === "ecrire") {
      let s = ""; const bon = [bonne, ...((m ? m.alt : q.trou.aussi) || [])].map(norme), vue = el("div", { class: "saisie en" }), ok = el("button", { class: "btn valider", onclick: () => touche("ok") }, "Valider");
      const montre = () => { vue.innerHTML = echap(s).replace(/ /g, "&nbsp;") + "<i></i>" + `<em aria-hidden="true">${echap(bonne.slice(s.length).replace(/[a-z]/gi, "·")).replace(/ /g, "&nbsp;&nbsp;")}</em>`; ok.disabled = !s.trim(); };
      const touche = x => { if (clos) return; if (x === "eff") s = s.slice(0, -1); else if (x === "ok") { if (!s.trim()) return; if (bon.includes(norme(s)) || bon.map(longue).includes(longue(s))) return terminer(true); const autre = justeAussi(q.trou, s); if (autre) { retour.innerHTML = `<div class="indice">${autre}</div>`; s = ""; return montre(); } const d = Math.min(...bon.map(b => distance(norme(s), b))); return rate(d === 1 ? "Presque ! Il y a une seule lettre à changer." : `Ça commence par <b class="en">${echap(bonne.slice(0, bonne.length > 4 ? 2 : 1))}…</b> (${bonne.length} signes)`); } else if (s.length < 30) { s += x; Son.toc(); } montre(); };
      zone.append(vue, clavier(touche, m ? bon.join("") : " '"), ok); montre();
      prise.lettre = (nb = 1) => { aide = true; let k = 0; while (k < s.length && s[k].toLowerCase() === (bonne[k] || "").toLowerCase()) k++; s = bonne.slice(0, k + nb).toLowerCase(); montre(); return true; };
    }
    /* phrase à reconstruire */
    if (q.type === "ordre") {
      const pose = [], ligne = el("div", { class: "ligne-mots" }), bac = el("div", { class: "bac-mots" }); let bloque = 0;
      const dessine = () => {
        ligne.innerHTML = ""; pose.forEach((x, i) => ligne.append(el("button", { class: "etiq en" + (i < bloque ? " juste" : ""), onclick: () => { if (clos || i < bloque) return; pose.splice(i, 1); dessine(); } }, echap(x.t))));
        bac.innerHTML = ""; q.etiq.forEach(x => bac.append(el("button", { class: "etiq en" + (pose.includes(x) ? " pris" : ""), disabled: pose.includes(x) ? "" : null, onclick: () => { if (clos) return; Son.toc(); pose.push(x); dessine(); verifier(); } }, echap(x.t))));
      };
      const verifier = () => {
        if (pose.length < q.mots.length) return; if (pose.every((x, i) => x.t === q.mots[i])) return terminer(true);
        let k = 0; while (pose[k].t === q.mots[k]) k++; rate(k ? `Le début est bon jusqu’à « <b class="en">${echap(q.mots[k - 1])}</b> ».` : indice()); if (!clos) { bloque = k; pose.length = k; setTimeout(dessine, 350); }
      };
      zone.append(ligne, bac); dessine();
      prise.lettre = () => { aide = true; let k = 0; while (k < pose.length && pose[k].t === q.mots[k]) k++; pose.length = k; const x = q.etiq.find(x => !pose.includes(x) && x.t === q.mots[k]); if (x) pose.push(x); bloque = Math.max(bloque, pose.length); dessine(); verifier(); return true; };
    }
    prise.question = q; prise.proteger = () => { if (protege) return false; protege = true; return true; };
    prise.lent = () => { if (["image", "phrase", "trou", "ordre", "juste", "ecrire", "dictee"].includes(q.type)) { aide = true; } Voix.dire(q.dit, { lent: true }); return true; };
    prise.eclairer = () => {
      aide = true; if (q.type === "ecoute") retour.innerHTML = `<div class="indice">En anglais, ça s’écrit <b class="en">${echap(m.en)}</b></div>`;
      else if (q.type === "sens") retour.innerHTML = `<div class="indice">${m.e ? visuel(m) : `En français, le mot commence par <b>${echap(m.fr.slice(0, 2))}…</b>`}</div>`;
      else if (prise.lettre) return prise.lettre(1); else retour.innerHTML = `<div class="indice">Ça commence par <b class="en">${echap(bonne.slice(0, q.type === "juste" ? Math.ceil(bonne.length / 2) : 1))}…</b></div>`; return true;
    };
    prise.indice = () => { aide = true; retour.innerHTML = `<div class="indice">${indice()}</div>`; retour.firstChild.scrollIntoView({ block: "nearest", behavior: "smooth" }); return true; };
    prise.changer = () => { if (clos) return false; clos = true; fin({ passe: true }); return true; };
    if (q.type === "sens" || q.type === "ecoute") setTimeout(() => { if (panneau.isConnected && !clos) Voix.dire(m.en); }, 250);
  });
}
