/* Écrans : titre, création, carte, îles, équipage, boutique, carnet, trésors, parents. Et le déroulé des étapes. */
"use strict";
/* ───────── Les 16 étapes d'une île ───────── */
const ICONES = { combat: "porte_voix", canonnade: "canon", plongee: "poisson3", coffres: "coffre", pont: "planche", taverne: "bulle", bouteille: "bouteille", boss: "feu", grammaire: "livre" };
const NOMS_JEU = { combat: "Abordage", canonnade: "Canonnade", plongee: "Plongée", coffres: "Coffres jumeaux", pont: "Le pont", taverne: "Rencontre", bouteille: "Message", boss: "Chef ennemi", grammaire: "Leçon et abordage" };
function etapesDe(ile) {
  const moitie = (k, h) => { const l = ile.lots[k].mots.map(m => m.id), c = Math.ceil(l.length / 2); return h ? l.slice(c) : l.slice(0, c); };
  const V = (jeu, k, h) => ({ jeu, mots: moitie(k, h), nom: ile.lots[k].nom + (h ? " (2)" : " (1)") }), g = ile.grammaire;
  return [V("combat", 0, 0), V("coffres", 0, 1), { jeu: "pont", gram: g[0], nom: g[0].nom }, { jeu: "taverne", dialogue: ile.dialogues[0], nom: ile.dialogues[0].titre },
    V("canonnade", 1, 0), V("plongee", 1, 1), { jeu: "bouteille", texte: ile.textes[0], nom: ile.textes[0].titre }, { jeu: "grammaire", gram: g[1], nom: g[1].nom },
    V("coffres", 2, 0), V("canonnade", 2, 1), { jeu: "taverne", dialogue: ile.dialogues[1], nom: ile.dialogues[1].titre }, { jeu: "pont", gram: g[2], nom: g[2].nom },
    V("plongee", 3, 0), V("combat", 3, 1), { jeu: "bouteille", texte: ile.textes[1], nom: ile.textes[1].titre }, { jeu: "boss", nom: PERSOS.NOMS[ile.boss.id] }
  ].map((e, i) => ({ ...e, i, ile, id: ile.id + "-" + (i + 1) }));
}
const etoiles = id => P.etapes[id] || 0;
const ileOuverte = n => P.reglages.toutouvrir || n === 1 || etoiles(ARCHIPEL[n - 2].id + "-16") > 0;
const ileFinie = ile => etoiles(ile.id + "-16") > 0;
const etapeOuverte = e => e.i === 0 || etoiles(e.ile.id + "-" + e.i) > 0;
const totalEtoiles = () => Object.values(P.etapes).reduce((a, b) => a + b, 0);

/* ───────── Déroulé d'une étape ───────── */
async function jouerEtape(e) {
  const ile = e.ile, ctx = { titre: e.nom, scene: ile.id, ...e }; partie = { sortie: () => ecranIle(ile) }; flux.ok = flux.ko = 0; let bilan;
  try {
    if (e.mots) await decouverte(e.mots, e.nom);
    if (e.gram && !P.gram[e.gram.cle] || e.gram && (P.gram[e.gram.cle].r.slice(-8).filter(Boolean).length < 5)) await lecon(e.gram);
    if (!P.vus["tuto-" + e.jeu]) { await tutoriel(e.jeu); P.vus["tuto-" + e.jeu] = 1; }
    const anciens = motsVus().filter(id => MOTS[id].ile < ile.num);
    if (e.jeu === "combat") bilan = await combat({ ...ctx, reserve: new Reserve({ mots: e.mots, revision: anciens.length ? .2 : .1 }), ennemis: [{ id: "bouchon", pv: 3 }, { id: "bouchon2", pv: 4 }, { id: "bouchon3", pv: 5 }], max: 20 });
    if (e.jeu === "grammaire") bilan = await combat({ ...ctx, reserve: new Reserve({ mots: motsVus().filter(id => MOTS[id].ile === ile.num), grams: [e.gram], partGram: .85, revision: .1 }), ennemis: [{ id: "bouchon2", pv: 3 }, { id: "bouchon", pv: 4 }, { id: "bouchon3", pv: 5 }], max: 20 });
    if (e.jeu === "canonnade") bilan = await canonnade({ ...ctx, reserve: new Reserve({ mots: e.mots, revision: .2 }) });
    if (e.jeu === "plongee") bilan = await plongee(ctx);
    if (e.jeu === "coffres") bilan = await coffres(ctx);
    if (e.jeu === "pont") bilan = await pont(ctx);
    if (e.jeu === "taverne") bilan = await taverne(ctx);
    if (e.jeu === "bouteille") bilan = await bouteille(ctx);
    if (e.jeu === "boss") {
      if (!etoiles(e.id)) await histoire(ile.boss.avant, ile.id, { boss: ile.boss.id });
      bilan = await combat({ ...ctx, reserve: new Reserve({ mots: ile.lots.flatMap(l => l.mots.map(m => m.id)).filter(estVu), grams: ile.grammaire, partGram: .4, revision: .1 }), piques: ile.boss.piques, ennemis: [{ id: ile.boss.id, pv: 14, boss: true }], max: 26 });
      if (!etoiles(e.id)) { await histoire(ile.boss.apres, ile.id, { boss: ile.boss.id }); if (ile.recrue) { await histoire(ile.recrue.scene, ile.id); } if (ile.epilogue) await histoire(ile.epilogue, "pont"); }
    }
    await finEtape(e, bilan);
  } catch (x) { if (!(x instanceof Abandon)) { console.error(x); partie = null; bulleInfo("Un souci est arrivé, retour à la carte."); accueil(); } }
}
const TUTOS = {
  combat: ["Abordage !", "Réponds en anglais : ton mot sort du porte-voix et frappe l’ennemi.", "Trois bonnes réponses de suite rechargent ton souffle. Le souffle sert à appeler l’équipage (les portraits). Pip, lui, donne des indices gratuits.", "Si tu te trompes, tu as toujours un deuxième essai avec un indice."],
  grammaire: ["Abordage !", "Même combat, mais avec les phrases de la leçon de Pip.", "Tu peux relire une leçon quand tu veux dans le Carnet."],
  canonnade: ["Canonnade !", "Écoute le mot anglais, puis touche le navire qui porte la bonne voile avant qu’il n’arrive.", "La petite tortue répète plus lentement."],
  plongee: ["Plongée !", "Glisse ton doigt pour nager. Attrape les lettres du mot, dans l’ordre.", "Évite les méduses, elles t’engourdissent."],
  coffres: ["Coffres jumeaux", "Ouvre deux coffres : un mot anglais et son image ou sa traduction.", "Prononce chaque mot en l’ouvrant, ta mémoire adore ça."],
  pont: ["Le pont", "Touche les mots dans le bon ordre : chaque planche te fait avancer.", "Bloquée ? Le coup de pouce montre la planche suivante."],
  taverne: ["Rencontre", "Écoute l’habitant et choisis la réponse qui convient.", "Touche « Traduire » si tu en as besoin."],
  bouteille: ["Message dans une bouteille", "Lis le message, puis réponds aux questions.", "Pas besoin de comprendre chaque mot : cherche les indices."],
  boss: ["Chef ennemi !", "Tous les mots et toutes les règles de l’île sont mélangés.", "À mi-combat, le Grand Cri : remets une phrase dans l’ordre pour frapper double."]
};
function tutoriel(jeu) {
  const t = TUTOS[jeu]; app.className = "ecran-cartes papier"; app.innerHTML = `<div class="centre"><div class="lecon tuto"><div class="prof">${PERSOS.buste("pip", "joie")}</div><h2>${t[0]}</h2><div class="gros-ico">${objet(ICONES[jeu])}</div>${t.slice(1).map(x => `<p>${x}</p>`).join("")}</div><div class="boutons"></div></div>`;
  return suivre(new Promise(ok => $(".boutons").append(el("button", { class: "btn", onclick: ok }, "C’est parti !"))));
}
async function finEtape(e, bilan) {
  const taux = bilan.n ? bilan.premiers / bilan.n : 1, nb = bilan.secours ? 1 : taux >= .88 ? 3 : taux >= .65 ? 2 : 1, avant = etoiles(e.id), premiere = !avant, ile = e.ile;
  P.etapes[e.id] = Math.max(avant, nb); const gain = nb * 4 + (premiere ? 10 : 0); P.pieces += gain; aujourdhui().etapes++; const gains = [];
  if (premiere && [4, 10, 15].includes(e.i)) { const T = DECORS.TRESORS[(ile.num - 1) * 3 + [4, 10, 15].indexOf(e.i)]; if (T && !P.tresors.includes(T.id)) { P.tresors.push(T.id); gains.push({ titre: "Trésor trouvé !", img: DECORS.objet(T.id), nom: T.nom, texte: T.texte }); } }
  if (premiere && e.jeu === "boss") { P.coquillages.push(ile.id); gains.push({ titre: "Coquillage-écho !", img: DECORS.objet("coquillage"), nom: ile.nom, texte: P.coquillages.length < 8 ? `Il en reste ${8 - P.coquillages.length} à trouver.` : "Tu as réuni les huit coquillages. L’archipel chante à nouveau !" }); if (ile.recrue) { P.recrues.push(ile.recrue.id); if (P.trio.length < 3) P.trio.push(ile.recrue.id); gains.push({ titre: "Nouvelle recrue !", img: PERSOS.dessin(ile.recrue.id, "joie"), nom: PERSOS.NOMS[ile.recrue.id], texte: POUVOIRS[ile.recrue.id].quoi + "." }); } }
  gains.push(...verifierRang()); sauver();
  const suivante = etapesDe(ile)[e.i + 1];
  await bilanFin({ titre: nb === 3 ? "Magistral !" : nb === 2 ? "Bien joué !" : "Étape franchie !", nb, gain, bilan, gains, suite: suivante ? () => jouerEtape(suivante) : null, sortie: () => e.jeu === "boss" ? accueil() : ecranIle(ile) });
}
function verifierRang() { const r = rang(); if (r > P.rang) { P.rang = r; P.pieces += 30; return [{ titre: "Nouveau grade !", img: DECORS.pavillon(P.bateau.pavillon), nom: RANGS[r][1], texte: `${motsSus().length} mots appris pour de bon. Voici 30 pièces.` }]; } return []; }
async function bilanFin({ titre, nb, gain, bilan, gains, suite, sortie }) {
  Son.musique(null); Son.victoire(); partie = null; const vus = new Set(), rates = bilan.rates.filter(q => { const k = q.mot ? q.mot.id : q.gram ? q.gram.cle : q.texte.en; return !vus.has(k) && vus.add(k); }).slice(0, 5);
  app.className = "ecran-cartes papier"; app.innerHTML = `<div class="centre"><div class="lecon bilan"><div class="hero-bilan">${PERSOS.hero(P.look, "joie")}</div><h2>${titre}</h2>${nb == null ? "" : `<div class="etoiles-fin">${[1, 2, 3].map(i => `<span style="--i:${i}">${DECORS.objet(i <= nb ? "etoile" : "etoile_vide")}</span>`).join("")}</div>`}<p class="ligne-bilan"><b>${bilan.premiers}/${bilan.n}</b> du premier coup · <b>${bilan.meilleurCombo}</b> d’affilée au mieux</p><p class="gain">${objet("piece")} +${gain}</p>${bilan.extra || ""}${rates.length ? `<div class="arevoir"><h3>À revoir</h3>${rates.map(q => q.mot ? `<p><b class="en">${echap(q.mot.en)}</b> ${echap(q.mot.fr)} ${boutonSon(q.mot.en)}</p>` : q.gram ? `<p><b>${echap(q.gram.nom)}</b> <button class="lien" data-lecon="${q.gram.cle}">Relire</button></p>` : `<p><b class="en">${echap(q.texte.en)}</b></p>`).join("")}<p class="petit">Pas grave : ils reviendront bientôt, plus faciles.</p></div>` : ""}</div><div class="boutons"></div></div>`;
  $$("[data-lecon]").forEach(b => b.onclick = () => fenetreLecon(GRAM[b.dataset.lecon]));
  const B = $(".boutons"); B.append(el("button", { class: "btn clair", onclick: sortie }, "Retour")); if (suite) B.append(el("button", { class: "btn", onclick: suite }, "Étape suivante")); for (const g of gains) await fenetreGain(g); pauseDouce();
}
function fenetreGain(g) { return new Promise(ok => { Son.coffre(); const v = el("div", { class: "voile" }, `<div class="carte-papier gain-grand"><div class="rayons">${DECORS.effet("lignes")}</div><h2>${g.titre}</h2><div class="img-gain">${g.img}</div><h3>${echap(g.nom)}</h3><p>${echap(g.texte)}</p></div>`); v.firstChild.append(el("button", { class: "btn", onclick: () => { v.remove(); ok(); } }, "Super !")); document.body.append(v); }); }
function fenetreLecon(g) { const v = el("div", { class: "voile" }, `<div class="carte-papier"><h2>${echap(g.nom)}</h2><p class="regle">${g.lecon.regle}</p><ul class="ex">${g.lecon.exemples.map(e => `<li><p class="en">${echap(e.en)} ${boutonSon(e.en)}</p><p class="fr">${echap(e.fr)}</p></li>`).join("")}</ul><p class="astuce">${objet("ampoule")}<span><b>Le piège.</b> ${echap(g.lecon.piege)}</span></p></div>`); v.firstChild.append(el("button", { class: "btn", onclick: () => { Voix.taire(); v.remove(); } }, "Fermer")); document.body.append(v); }
let pauseDite = false; function pauseDouce() { if (!pauseDite && aujourdhui().s > 30 * 60) { pauseDite = true; bulleInfo("Pip : « Belle journée en mer ! Une petite pause, et on reprend demain ? »"); } }

/* ───────── Titre et création ───────── */
function ecranTitre() {
  app.className = "ecran-titre"; app.innerHTML = `<div class="theatre">${DECORS.scene("titre")}</div><h1><span class="t1">Les Voiles de</span><span class="t2">Saltwind</span></h1><div class="boutons"></div>`;
  $(".boutons").append(el("button", { class: "btn enorme", onclick: () => { Son.musique("mer"); P.nom ? accueil() : creation(); } }, P.nom ? "Reprendre la mer" : "Partir à l’aventure"));
}
const choixCouleurs = (liste, sel, prend, possede = () => true) => { const d = el("div", { class: "pastilles" }); liste.forEach((o, i) => { if (!possede(i)) return; d.append(el("button", { class: "pastille" + (i === sel() ? " sel" : "") + (o.couleur ? "" : " texte"), style: o.couleur ? `background:${o.couleur}` : null, "aria-label": o.nom, onclick: () => { prend(i); Son.toc(); $$(".pastille", d).forEach(b => b.classList.remove("sel")); [...d.children].find(b => b.getAttribute("aria-label") === o.nom).classList.add("sel"); } }, o.couleur ? "" : echap(o.nom))); }); return d; };
function creation(modif = false) {
  app.className = "ecran-creation papier"; app.innerHTML = `<div class="barre"><b class="titre-jeu">${modif ? "Mon personnage" : "Qui est la capitaine ?"}</b></div><div class="creation"><div class="apercu"></div><div class="reglages-perso"><label class="champ">Ton prénom<input maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" value="${echap(P.nom)}"></label></div></div><div class="boutons"></div>`;
  const A = $(".apercu"), R = $(".reglages-perso"), voir = () => { A.innerHTML = PERSOS.hero(P.look, "joie"); }, O = PERSOS.OPTIONS; voir();
  for (const [k, t] of [["peau", "Peau"], ["coiffure", "Coiffure"], ["cheveux", "Cheveux"], ["tenue", "Tenue"], ["coiffe", "Sur la tête"]]) { R.append(el("h3", {}, t), choixCouleurs(O[k], () => P.look[k], i => { P.look[k] = i; voir(); }, i => !P.achats[k] || P.achats[k].includes(i))); }
  if (modif) R.append(el("p", { class: "petit" }, "D’autres tenues attendent à la boutique."));
  $(".boutons").append(el("button", { class: "btn", onclick: () => { const n = $("input").value.replace(/[<>|{}]/g, "").trim(); if (!n) { bulleInfo("Écris ton prénom, capitaine !"); $("input").focus(); return; } P.nom = n; sauver(); modif ? ecranEquipage() : creationPavillon(); } }, modif ? "Enregistrer" : "Continuer"));
}
function creationPavillon(modif = false) {
  app.className = "ecran-creation papier"; app.innerHTML = `<div class="barre"><b class="titre-jeu">Mon bateau, le Marmalade</b></div><div class="creation"><div class="apercu bateau"></div><div class="reglages-perso"></div></div><div class="boutons"></div>`; const A = $(".apercu"), R = $(".reglages-perso"), b = P.bateau, voir = () => { A.innerHTML = `<div class="bat">${DECORS.bateau(b)}</div><div class="pav">${DECORS.pavillon(b.pavillon)}</div>`; }; voir();
  const l = [["Emblème", DECORS.EMBLEMES, "embleme", b.pavillon], ["Fond du pavillon", DECORS.FONDS, "fond", b.pavillon]]; if (modif) l.push(["Voile", DECORS.VOILES, "voile", b], ["Coque", DECORS.COQUES, "coque", b]);
  for (const [t, L, k, o] of l) R.append(el("h3", {}, t), choixCouleurs(L, () => o[k], i => { o[k] = i; voir(); }, i => !P.achats[k] || P.achats[k].includes(i)));
  $(".boutons").append(el("button", { class: "btn", onclick: async () => { sauver(); if (modif) return ecranEquipage(); await ouvrirIle(ARCHIPEL[0], true); } }, modif ? "Enregistrer" : "Hisser le pavillon !"));
}

/* ───────── Accueil : la carte de l'archipel ───────── */
const nav = actif => { const n = el("nav", { class: "nav" }); [["carte", "Carte", accueil], ["equipage", "Équipage", ecranEquipage], ["livre", "Carnet", ecranCarnet], ["album", "Trésors", ecranTresors], ["piece", "Boutique", ecranBoutique]].forEach(([i, t, f]) => n.append(el("button", { class: t === actif ? "actif" : "", onclick: () => { Son.toc(); f(); } }, objet(i) + `<span>${t}</span>`))); return n; };
const entete = () => { const e = el("header", { class: "entete" }, `<div class="tete-hero">${PERSOS.buste("hero", "joie", P.look)}</div><div class="identite"><b>${echap(P.nom)}</b><span>${RANGS[rang()][1]}</span></div><span class="compteur">${objet("etoile")}${totalEtoiles()}</span><span class="compteur">${objet("piece")}${P.pieces}</span>`); e.append(el("button", { class: "rond", "aria-label": "Réglages et parents", onclick: ecranReglages }, objet("reglages"))); return e; };
function objectifs() { const j = aujourdhui(); return [{ k: "peche", t: "Pêcher 10 mots", v: j.peche, m: 10, p: 15 }, { k: "etapes", t: "Finir 2 étapes", v: j.etapes, m: 2, p: 15 }, { k: "combo", t: "Réussir 8 réponses d’affilée", v: j.combo, m: 8, p: 15 }]; }
function accueil() {
  partie = null; Voix.taire(); Son.musique("mer"); if (!P.nom) return ecranTitre(); app.className = "ecran-carte"; app.innerHTML = ""; const du = motsVus().length >= 6 ? aRevoir().length : 0, courante = ARCHIPEL.filter(i => ileOuverte(i.num)).reduce((a, i) => ileFinie(a) ? i : a, ARCHIPEL[0]);
  const gagnes = []; objectifs().forEach(o => { const j = aujourdhui(); if (o.v >= o.m && !j.paye.includes(o.k)) { j.paye.push(o.k); P.pieces += o.p; gagnes.push(o); } });
  const M = el("main", { class: "mer" }), jour = el("section", { class: "jour" }, `<h2>Aujourd’hui</h2><ul>${objectifs().map(o => `<li class="${o.v >= o.m ? "fait" : ""}"><span>${o.t}</span><i style="--v:${Math.min(1, o.v / o.m)}"></i><b>${Math.min(o.v, o.m)}/${o.m}</b></li>`).join("")}</ul>`);
  const bp = el("button", { class: "btn peche-btn", onclick: lancerPeche }, objet("poisson2") + `<span>La pêche aux mots<small>${motsVus().length < 6 ? "S’ouvre après ta première étape" : du ? `${du} mot${du > 1 ? "s" : ""} à réviser` : "Tout est à jour, bravo !"}</small></span>`); if (motsVus().length < 6) bp.disabled = true; jour.append(bp); M.append(jour);
  const C = el("div", { class: "archipel" }); ARCHIPEL.forEach((ile, i) => {
    const o = ileOuverte(ile.num), f = ileFinie(ile), n = etapesDe(ile).reduce((a, e) => a + etoiles(e.id), 0); const b = el("button", { class: "ile-carte " + (o ? "" : "fermee ") + (ile === courante ? "courante" : ""), onclick: () => o ? ouvrirIle(ile) : bulleInfo(`Libère d’abord ${ARCHIPEL[i - 1].nom}.`) }, `<span class="ile-dessin">${DECORS.ile(ile.id, f ? "finie" : o ? "ouverte" : "fermee")}</span>${ile === courante ? `<span class="ici">${DECORS.bateau(P.bateau)}</span>` : ""}<span class="cartouche"><b>${ile.num}. ${echap(ile.nom)}</b><small>${o ? echap(ile.theme) : "Dans la brume"}</small>${o ? `<em>${objet("etoile")}${n}/48</em>` : ""}</span>`); C.append(b);
  });
  const large = ileFinie(ARCHIPEL[0]) || P.reglages.toutouvrir && motsVus().length >= 6; C.append(el("button", { class: "ile-carte" + (large ? "" : " fermee"), onclick: () => large ? expedition() : bulleInfo("Libère Hello Harbour pour prendre le large.") }, `<span class="ile-dessin">${DECORS.ile("large", large ? "ouverte" : "fermee")}</span><span class="cartouche"><b>Le Grand Large</b><small>${large ? "Expédition sans fin, avec tous tes mots" : "Dans la brume"}</small>${P.record ? `<em>Record : ${P.record} ennemis</em>` : ""}</span>`)); M.append(C);
  app.append(entete(), M, nav("Carte")); const c = $(".courante"); if (c && totalEtoiles() > 3) c.scrollIntoView({ block: "center" }); if (gagnes.length) { Son.piece(); bulleInfo(`Objectif réussi : ${gagnes.map(g => g.t.toLowerCase()).join(", ")}. +${gagnes.length * 15} pièces !`); sauver(); }
}
async function lancerPeche() { partie = { sortie: accueil }; flux.ok = flux.ko = 0; try { if (!P.vus["tuto-peche"]) { TUTOS.peche = ["La pêche aux mots", "Les mots que tu risques d’oublier remontent à la surface. Attrape-les !", "Plus tu retrouves un mot après plusieurs jours, plus le poisson est beau. Dix mots par jour, c’est l’idéal."]; ICONES.peche = "poisson2"; await tutoriel("peche"); P.vus["tuto-peche"] = 1; } const b = await peche(); b.extra = `<div class="seau">${b.peche.map(p => objet(p)).join("")}</div>`; const gains = verifierRang(); sauver(); await bilanFin({ titre: "Belle pêche !", nb: null, gain: b.peche.reduce((a, p) => a + (p === "poisson_or" ? 5 : p === "poisson3" ? 3 : 2), 0), bilan: b, gains, suite: null, sortie: accueil }); } catch (x) { if (!(x instanceof Abandon)) { console.error(x); accueil(); } } }
/** combats enchaînés de plus en plus longs, avec tous les mots et règles déjà rencontrés */
async function expedition() {
  let vaincus = 0; const scenes = ARCHIPEL.filter(i => ileOuverte(i.num)).map(i => i.id).concat("pont"), grams = Object.keys(P.gram).map(k => GRAM[k]).filter(Boolean), boss = ARCHIPEL.filter(ileFinie).map(i => i.boss), total = nouveauBilan(); flux.ok = flux.ko = 0; const fini = async gain => { if (vaincus > P.record) { P.record = vaincus; } sauver(); await bilanFin({ titre: `${vaincus} ennemis repoussés`, nb: null, gain, bilan: total, gains: verifierRang(), suite: null, sortie: accueil }); };
  try {
    for (let v = 1; ; v++) {
      partie = { sortie: () => { if (vaincus) { P.pieces += vaincus * 2; fini(vaincus * 2); } else accueil(); } }; const gros = v % 3 === 0 && boss.length ? hasard(boss) : null;
      const en = gros ? [{ id: gros.id, pv: 10, boss: true }] : [{ id: "bouchon", pv: 3 + Math.min(3, v >> 1) }, { id: "bouchon3", pv: 4 + Math.min(3, v >> 1) }];
      const b = await combat({ titre: `Expédition, vague ${v}`, scene: hasard(scenes), reserve: new Reserve({ mots: melange(motsVus()).slice(0, 16), grams, partGram: grams.length ? .35 : 0, revision: .5 }), piques: gros && gros.piques, ennemis: en }); vaincus += en.length; total.n += b.n; total.premiers += b.premiers; total.rates.push(...b.rates); total.meilleurCombo = Math.max(total.meilleurCombo, b.meilleurCombo);
      if (b.secours) { P.pieces += vaincus * 2; return fini(vaincus * 2); }
      const continuer = await suivre(new Promise(ok => { const w = el("div", { class: "voile" }, `<div class="carte-papier petite"><h2>Vague ${v} repoussée !</h2><p>${vaincus} ennemis au total. Record : ${P.record}.</p></div>`), r = el("div", { class: "boutons" }); r.append(el("button", { class: "btn clair", onclick: () => { w.remove(); ok(false); } }, "Rentrer au port"), el("button", { class: "btn", onclick: () => { w.remove(); ok(true); } }, "Encore !")); w.firstChild.append(r); document.body.append(w); })); if (!continuer) { P.pieces += vaincus * 2; return fini(vaincus * 2); }
    }
  } catch (x) { if (!(x instanceof Abandon)) { console.error(x); accueil(); } }
}

/* ───────── Une île ───────── */
async function ouvrirIle(ile, premiere) { Voix.index && Voix.pack(ile.num).catch(() => {}); if (!P.arrivees[ile.id]) { partie = { sortie: accueil }; try { await histoire(ile.arrivee, ile.id); } catch (x) { if (!(x instanceof Abandon)) throw x; return; } P.arrivees[ile.id] = 1; sauver(); partie = null; } if (premiere) return jouerEtape(etapesDe(ile)[0]); ecranIle(ile); }
function ecranIle(ile) {
  partie = null; Voix.taire(); Son.musique("mer"); app.className = "ecran-ile"; app.innerHTML = `<div class="theatre">${DECORS.scene(ile.id)}</div><div class="barre"><button class="rond b-retour" aria-label="Retour à la carte">${objet("retour")}</button><b class="titre-jeu">${echap(ile.nom)}<small>${echap(ile.sousTitre)}</small></b><div class="infos"></div></div><main class="parcours"></main>`; $(".b-retour").onclick = accueil;
  const E = etapesDe(ile), Z = $(".parcours"), n = E.reduce((a, e) => a + etoiles(e.id), 0); $(".infos").innerHTML = `${objet("etoile")} ${n}/48`; const suivante = E.find(e => !etoiles(e.id));
  const dessine = () => { if (!Z.isConnected) return removeEventListener("resize", dessine); Z.innerHTML = ""; const W = Z.clientWidth, cols = W > 760 ? 8 : W > 520 ? 5 : 4, h = 116, pts = E.map((e, i) => { const r = Math.floor(i / cols), c = r % 2 ? cols - 1 - i % cols : i % cols; return [(c + .5) * W / cols, 62 + r * h + (c % 2 ? 14 : 0)]; }), Ht = Math.ceil(16 / cols) * h + 40; const z = el("div", { class: "piste", style: `height:${Ht}px` }, `<svg viewBox="0 0 ${W} ${Ht}" width="${W}" height="${Ht}"><polyline points="${pts.map(p => p.join()).join(" ")}" /></svg>`); E.forEach((e, i) => { const o = etapeOuverte(e), s = etoiles(e.id), b = el("button", { class: "noeud" + (o ? "" : " ferme") + (e === suivante && o ? " prochain" : "") + (e.jeu === "boss" ? " chef" : ""), style: `left:${pts[i][0]}px;top:${pts[i][1]}px`, "aria-label": `Étape ${i + 1}, ${NOMS_JEU[e.jeu]}, ${e.nom}`, onclick: () => o ? fiche(e) : bulleInfo("Termine d’abord l’étape précédente.") }, `<span class="medaillon">${e.jeu === "boss" ? PERSOS.buste(ile.boss.id, o ? "colere" : "neutre") : o ? DECORS.objet(ICONES[e.jeu]) : DECORS.objet("cadenas")}</span><span class="mini-etoiles">${[1, 2, 3].map(k => `<i class="${k <= s ? "on" : ""}"></i>`).join("")}</span>`); z.append(b); }); Z.append(z); };
  dessine(); addEventListener("resize", dessine);
}
function fiche(e) { Son.toc(); const v = el("div", { class: "voile", onclick: x => { if (x.target === v) v.remove(); } }, `<div class="carte-papier petite"><div class="gros-ico">${objet(ICONES[e.jeu])}</div><p class="consigne">Étape ${e.i + 1} · ${NOMS_JEU[e.jeu]}</p><h2${e.dialogue || e.texte ? ' class="titre-long"' : ""}>${echap(e.nom)}</h2>${e.mots ? `<p>${e.mots.filter(estVu).length ? `${e.mots.filter(estSu).length} mots appris sur ${e.mots.length}` : `${e.mots.length} mots à découvrir`}</p>` : ""}</div>`), r = el("div", { class: "boutons" }); r.append(el("button", { class: "btn clair", onclick: () => v.remove() }, "Fermer"), el("button", { class: "btn", onclick: () => { v.remove(); jouerEtape(e); } }, etoiles(e.id) ? "Rejouer" : "Jouer")); v.firstChild.append(r); document.body.append(v); }

/* ───────── Équipage, carnet, trésors, boutique ───────── */
const page = (titre, actif, html = "") => { partie = null; Voix.taire(); app.className = "ecran-page papier"; app.innerHTML = ""; const m = el("main", { class: "contenu" }, `<h1>${titre}</h1>${html}`); app.append(entete(), m, nav(actif)); return m; };
const TOUS = ["tess", "moss", "juno", "rook", "odette", "bolt", "nana"];
function ecranEquipage() {
  const m = page("L’équipage", "Équipage"), d = el("div", { class: "duo" }, `<div class="moi">${PERSOS.hero(P.look, "joie")}</div><div class="moi bat">${DECORS.bateau(P.bateau)}</div>`), b = el("div", { class: "boutons" }); b.append(el("button", { class: "btn clair", onclick: () => creation(true) }, "Changer de look"), el("button", { class: "btn clair", onclick: () => creationPavillon(true) }, "Décorer le bateau")); m.append(d, b, el("p", { class: "intro" }, "Choisis les trois équipiers qui t’aident pendant les abordages. Pip vient toujours."));
  const g = el("div", { class: "grille-equipage" }); TOUS.forEach(id => { const la = P.recrues.includes(id), trio = trioActif().includes(id), ile = ARCHIPEL.find(i => i.recrue && i.recrue.id === id); g.append(el("button", { class: "fiche-perso" + (la ? trio ? " choisi" : "" : " absent"), onclick: () => { if (!la) return bulleInfo(`Cette personne t’attend à ${ile.nom}.`); let t = trioActif(); if (t.includes(id)) { if (P.recrues.length > 4) bulleInfo("Choisis quelqu’un d’autre pour prendre sa place."); return; } P.trio = [...t.slice(-2), id]; sauver(); Son.toc(); ecranEquipage(); } }, `<span class="img">${PERSOS.dessin(id, la ? "joie" : "neutre")}</span><b>${la ? echap(PERSOS.NOMS[id]) : "???"}</b><small>${la ? POUVOIRS[id].quoi : ile ? echap(ile.nom) : ""}</small>`)); }); m.append(g);
}
function ecranCarnet(ouvert) {
  const m = page("Le carnet de bord", "Carnet", `<p class="intro"><b>${motsSus().length}</b> mots appris, <b>${motsVus().length}</b> rencontrés sur ${Object.keys(MOTS).length}. Un mot est appris quand tu le retrouves un autre jour.</p>`);
  ARCHIPEL.filter(i => ileOuverte(i.num)).forEach(ile => {
    const d = el("details", { class: "chapitre" }, `<summary><span class="mini-ile">${DECORS.ile(ile.id, "ouverte")}</span><b>${echap(ile.nom)}</b></summary>`); if (ouvert === ile.num) d.open = true;
    const remplir = () => { if (d.dataset.p) return; d.dataset.p = 1; const G = el("div", { class: "lecons" }, "<h3>Les leçons de Pip</h3>"); ile.grammaire.forEach(g => G.append(el("button", { class: "btn clair", onclick: () => fenetreLecon(g) }, echap(g.nom)))); d.append(G); ile.lots.forEach(l => { const s = el("section", {}, `<h3>${echap(l.nom)}</h3>`), u = el("ul", { class: "mots" }); l.mots.forEach(w => { const v = estVu(w.id), b = etatMot(w.id).b; u.append(el("li", { class: v ? "" : "inconnu" }, v ? `<span class="voile-mot" aria-label="Maîtrise ${Math.min(5, b)} sur 5">${[1, 2, 3, 4, 5].map(k => `<i class="${b >= k ? "on" : ""}"></i>`).join("")}</span><b class="en">${echap(w.en)}</b><span>${echap(w.fr)}</span>${boutonSon(w.en)}` : `<span class="voile-mot"></span><b>• • •</b><span>à découvrir</span>`)); }); s.append(u); d.append(s); }); };
    d.addEventListener("toggle", () => d.open && remplir()); if (d.open) remplir(); m.append(d);
  });
}
function ecranTresors() {
  const m = page("La malle aux trésors", "Trésors", `<div class="coquillages">${ARCHIPEL.map(i => `<span class="${P.coquillages.includes(i.id) ? "" : "absent"}">${DECORS.objet("coquillage")}</span>`).join("")}</div><p class="intro">${P.coquillages.length} coquillages-échos sur 8, ${P.tresors.length} trésors sur ${DECORS.TRESORS.length}.</p>`), g = el("div", { class: "grille-tresors" });
  DECORS.TRESORS.forEach(t => { const a = P.tresors.includes(t.id); g.append(el("button", { class: a ? "" : "absent", "aria-label": a ? t.nom : "Trésor inconnu", onclick: () => a ? fenetreGain({ titre: "Mon trésor", img: DECORS.objet(t.id), nom: t.nom, texte: t.texte }) : bulleInfo("Ce trésor se cache encore sur une île.") }, DECORS.objet(t.id) + `<small>${a ? echap(t.nom) : "?"}</small>`)); }); m.append(g);
}
function ecranBoutique() {
  const m = page("La boutique du port", "Boutique", `<p class="intro">Tes pièces : ${objet("piece")} <b>${P.pieces}</b></p>`), O = PERSOS.OPTIONS;
  const R = [["Tenues", "tenue", O.tenue, 60, i => PERSOS.hero({ ...P.look, tenue: i }, "joie"), i => { P.look.tenue = i; }], ["Sur la tête", "coiffe", O.coiffe, 40, i => PERSOS.buste("hero", "joie", { ...P.look, coiffe: i }), i => { P.look.coiffe = i; }], ["Voiles", "voile", DECORS.VOILES, 50, i => DECORS.bateau({ ...P.bateau, voile: i }), i => { P.bateau.voile = i; }], ["Coques", "coque", DECORS.COQUES, 70, i => DECORS.bateau({ ...P.bateau, coque: i }), i => { P.bateau.coque = i; }], ["Emblèmes", "embleme", DECORS.EMBLEMES, 30, i => DECORS.pavillon({ ...P.bateau.pavillon, embleme: i }), i => { P.bateau.pavillon.embleme = i; }]];
  for (const [t, k, L, prix, img, mettre] of R) { const reste = L.map((o, i) => [o, i]).filter(([, i]) => !P.achats[k].includes(i)); if (!reste.length) continue; m.append(el("h2", {}, t)); const g = el("div", { class: "rayon" }); reste.forEach(([o, i], n) => { const c = prix + n * 15; g.append(el("button", { class: "article" + (P.pieces < c ? " cher" : ""), onclick: () => { if (P.pieces < c) return bulleInfo(`Il te manque ${c - P.pieces} pièces.`); const v = el("div", { class: "voile" }, `<div class="carte-papier petite"><div class="img-gain">${img(i)}</div><h2>${echap(o.nom)}</h2><p>${objet("piece")} ${c} pièces</p></div>`), r = el("div", { class: "boutons" }); r.append(el("button", { class: "btn clair", onclick: () => v.remove() }, "Non merci"), el("button", { class: "btn", onclick: () => { P.pieces -= c; P.achats[k].push(i); mettre(i); sauver(); Son.coffre(); v.remove(); ecranBoutique(); bulleInfo(o.nom + " : c’est à toi, et déjà en place !"); } }, "Acheter")); v.firstChild.append(r); document.body.append(v); } }, `<span class="img">${img(i)}</span><b>${echap(o.nom)}</b><small>${objet("piece")} ${c}</small>`)); }); m.append(g); }
  if (m.children.length <= 2) m.append(el("p", {}, "Tu as tout acheté. La marchande n’en revient pas !"));
}

/* ───────── Réglages et parents ───────── */
function ecranReglages() {
  const m = page("Réglages", ""); const bascule = (t, k) => { const b = el("button", { class: "bascule" + (P.reglages[k] ? " on" : ""), role: "switch", "aria-checked": !!P.reglages[k], onclick: () => { P.reglages[k] = !P.reglages[k]; b.classList.toggle("on"); b.setAttribute("aria-checked", P.reglages[k]); Son.regler(); sauver(); } }, `<span>${t}</span><i></i>`); return b; }; m.append(bascule("Bruitages", "bruits"), bascule("Musique", "musique"), bascule("Voix anglaise", "voix"));
  m.append(el("h2", {}, "Coin des parents"), el("p", { class: "intro" }, "Progrès, difficulté, îles ouvertes et sauvegarde.")); const a = Math.floor(Math.random() * 5) + 13, b = Math.floor(Math.random() * 4) + 6, f = el("form", { class: "porte", onsubmit: e => { e.preventDefault(); if (+$("input", f).value === a * b) ecranParents(); else bulleInfo("Ce n’est pas ça."); } }, `<label class="champ">Combien font ${a} × ${b} ?<input inputmode="numeric" pattern="[0-9]*" autocomplete="off"></label><button class="btn clair">Entrer</button>`); m.append(f);
}
function ecranParents() {
  const m = page("Coin des parents", ""), jours = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return [d, P.jours[jourDe(d)]]; }), max = Math.max(10, ...jours.map(([, j]) => j ? j.s / 60 : 0)), sem = jours.slice(7).reduce((a, [, j]) => a + (j ? j.s : 0), 0), N = jours.slice(7).reduce((a, [, j]) => j ? [a[0] + j.n, a[1] + j.ok] : a, [0, 0]);
  const durs = motsVus().map(id => [id, etatMot(id)]).filter(([, s]) => s.ko >= 2 && s.b < 3).sort((a, b) => b[1].ko - a[1].ko).slice(0, 12), gr = Object.entries(P.gram).filter(([k, g]) => GRAM[k] && g.r.length >= 4).map(([k, g]) => [GRAM[k], g.r.filter(Boolean).length / g.r.length]).sort((a, b) => a[1] - b[1]);
  m.innerHTML += `<div class="chiffres"><div><b>${Math.round(sem / 60)} min</b><span>ces 7 jours</span></div><div><b>${N[0] ? Math.round(N[1] / N[0] * 100) + " %" : "–"}</b><span>réussite au 1er essai</span></div><div><b>${motsSus().length}</b><span>mots appris</span></div><div><b>${motsVus().length}</b><span>mots rencontrés</span></div></div>
  <h2>Minutes par jour</h2><div class="barres">${jours.map(([d, j]) => { const v = j ? Math.round(j.s / 60) : 0; return `<div title="${v} min"><em>${v || ""}</em><i style="height:${v / max * 100}%"></i><span>${"DLMMJVS"[d.getDay()]}</span></div>`; }).join("")}</div>
  <h2>Niveau par compétence</h2><div class="niveaux">${Object.entries(DOMAINES).map(([k, n]) => `<div><span>${n}</span><i style="--v:${(P.niveaux[k] - 1) / 4}"></i></div>`).join("")}</div><p class="petit">Le jeu règle ces niveaux seul, réponse après réponse. Il vise environ 80 à 85 % de réussite.</p>
  ${durs.length ? `<h2>Mots difficiles</h2><p>${durs.map(([id]) => `<b class="en">${echap(MOTS[id].en)}</b> (${echap(MOTS[id].fr)})`).join(", ")}</p>` : ""}${gr.length ? `<h2>Grammaire</h2><ul class="gram-parents">${gr.map(([g, t]) => `<li><span>${echap(g.nom)}</span><b>${Math.round(t * 100)} %</b></li>`).join("")}</ul>` : ""}<h2>Difficulté</h2>`;
  const d = el("div", { class: "segments" }); [["Plus facile", -1], ["Automatique", 0], ["Plus difficile", 1]].forEach(([t, v]) => d.append(el("button", { class: P.reglages.aide === v ? "sel" : "", onclick: e => { P.reglages.aide = v; sauver(); $$("button", d).forEach(b => b.classList.toggle("sel", b === e.currentTarget)); } }, t))); m.append(d, el("p", { class: "petit" }, "Le jeu continue de s’adapter ; ce réglage décale seulement son point de départ."));
  const t = el("button", { class: "bascule" + (P.reglages.toutouvrir ? " on" : ""), role: "switch", "aria-checked": P.reglages.toutouvrir, onclick: () => { P.reglages.toutouvrir = !P.reglages.toutouvrir; t.classList.toggle("on"); t.setAttribute("aria-checked", P.reglages.toutouvrir); sauver(); } }, "<span>Ouvrir toutes les îles</span><i></i>"); m.append(el("h2", {}, "Suivre le programme de la classe"), el("p", {}, "Pratique pour préparer un contrôle sur un thème précis :"), el("ul", { class: "themes" }, ARCHIPEL.map(i => `<li><b>${echap(i.nom)}</b> ${echap(i.theme)}</li>`).join("")), t);
  m.append(el("h2", {}, "Sauvegarde"), el("p", {}, "La progression reste sur cet appareil. Copiez ce code pour la garder ou la transférer.")); const z = el("textarea", { rows: 3, "aria-label": "Code de sauvegarde", spellcheck: "false" }), r = el("div", { class: "boutons" }); r.append(el("button", { class: "btn clair", onclick: async () => { z.value = exporter(); z.select(); try { await navigator.clipboard.writeText(z.value); bulleInfo("Code copié."); } catch { bulleInfo("Sélectionnez le code pour le copier."); } } }, "Copier le code"), el("button", { class: "btn clair", onclick: () => { const c = z.value.trim(); if (!c) return bulleInfo("Collez d’abord un code dans la case."); confirmer("Remplacer la partie ?", "La progression de cet appareil sera remplacée par celle du code.", "Remplacer", () => importer(c) ? (bulleInfo("Partie restaurée."), accueil()) : bulleInfo("Ce code n’est pas valide.")); } }, "Restaurer un code")); m.append(z, r, el("button", { class: "lien danger", onclick: () => confirmer("Tout effacer ?", "La partie sera perdue définitivement.", "Effacer", () => { P = NEUF(); sauver(); ecranTitre(); }) }, "Recommencer à zéro"));
}
function confirmer(t, p, oui, fn) { const v = el("div", { class: "voile" }, `<div class="carte-papier petite"><h2>${t}</h2><p>${p}</p></div>`), r = el("div", { class: "boutons" }); r.append(el("button", { class: "btn clair", onclick: () => v.remove() }, "Annuler"), el("button", { class: "btn", onclick: () => { v.remove(); fn(); } }, oui)); v.firstChild.append(r); document.body.append(v); }

/* ───────── Démarrage ───────── */
(async function demarrer() {
  charger(); indexer(); await Voix.preparer(); ecranTitre();
  history.pushState({}, ""); addEventListener("popstate", () => { history.pushState({}, ""); if (partie) demanderQuitter(); else if (P.nom && !$(".voile")) accueil(); });
  if ("serviceWorker" in navigator && location.protocol === "https:") { navigator.serviceWorker.register("sw.js").catch(() => {}); }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if (Voix.index) setTimeout(async () => { for (const i of ARCHIPEL) { try { await fetch("voix/ile" + i.num + ".bin").then(r => r.blob()); } catch {} } }, 15000); // met les voix de côté pour jouer sans internet
})();
