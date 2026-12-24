/* Les mini-jeux. Chacun reçoit un contexte {titre, scene, mots, grams…} et renvoie un bilan. */
"use strict";
const app = $("#app");
let partie = null; // partie en cours : permet de la quitter proprement
class Abandon extends Error {}
const nouveauBilan = () => ({ n: 0, premiers: 0, rates: [], meilleurCombo: 0, combo: 0 });
/** attend une promesse, mais s'interrompt si la joueuse quitte */
const suivre = p => { const j = partie; return Promise.resolve(p).then(v => { if (partie !== j || j && j.quitte) throw new Abandon(); return v; }); };
const pause = ms => suivre(attendre(ms));

function compter(bilan, q, r) {
  if (r.passe) return; bilan.n++; if (r.premier) bilan.premiers++;
  if (r.premier) { bilan.combo++; bilan.meilleurCombo = Math.max(bilan.meilleurCombo, bilan.combo); } else { bilan.combo = 0; bilan.rates.push(q); }
  const j = aujourdhui(); j.combo = Math.max(j.combo, bilan.combo);
  if (r.neutre) return; // oublier où est un coffre n'est pas une faute d'anglais
  noter({ mot: q.mot && q.mot.id, gram: q.gram && q.gram.cle, exo: q.exo, dom: q.dom, ok: r.premier, aide: r.aide, vite: r.vite });
}
/** cadre commun : décor en haut (ou à gauche), panneau parchemin en bas (ou à droite) */
function cadre({ titre, scene, classe = "" }) {
  const info = $(".info-volante"); if (info) info.classList.remove("vu");
  app.className = "ecran-jeu " + classe;
  app.innerHTML = `<div class="theatre">${DECORS.scene(scene)}<div class="acteurs"></div><div class="devant"></div></div>
    <div class="barre"><button class="rond b-quitter" aria-label="Quitter">${objet("croix")}</button><b class="titre-jeu">${echap(titre)}</b><div class="infos"></div></div>
    <section class="panneau"></section>`;
  $(".b-quitter").onclick = demanderQuitter;
  return { theatre: $(".theatre"), acteurs: $(".acteurs"), devant: $(".devant"), infos: $(".infos"), panneau: $(".panneau") };
}
function demanderQuitter() {
  if (!partie || $(".voile")) return; const v = el("div", { class: "voile" }, `<div class="carte-papier petite"><h2>Quitter l’étape ?</h2><p>Les mots déjà travaillés sont gardés.</p></div>`);
  const r = el("div", { class: "boutons" }); r.append(el("button", { class: "btn", onclick: () => v.remove() }, "Continuer à jouer"), el("button", { class: "btn clair", onclick: () => { v.remove(); const f = partie && partie.sortie; if (partie) partie.quitte = true; partie = null; Voix.taire(); sauver(); (f || accueil)(); } }, "Quitter")); v.firstChild.append(r); document.body.append(v);
}
function onomatopee(parent, txt, x, y, classe = "") { const o = el("div", { class: "ono " + classe, style: `left:${x}%;top:${y}%` }, echap(txt)); parent.append(o); setTimeout(() => o.remove(), 1100); return o; }
function effet(parent, type, x, y, taille = 40) { const o = el("div", { class: "effet e-" + type, style: `left:${x}%;top:${y}%;width:${taille}%` }, DECORS.effet(type)); parent.append(o); setTimeout(() => o.remove(), 700); }
const secouer = e => { if (CALME) return; e.classList.remove("secousse"); void e.offsetWidth; e.classList.add("secousse"); };

/* ───────── Histoire en bulles ───────── */
async function histoire(bulles, scene, { boss = null } = {}) {
  const info = $(".info-volante"); if (info) info.classList.remove("vu");
  app.className = "ecran-histoire"; app.innerHTML = `<div class="theatre">${DECORS.scene(scene)}</div><div class="qui"></div><div class="bulle-histoire" role="button" tabindex="0"></div><button class="btn clair passer">Passer</button>`;
  const qui = $(".qui"), b = $(".bulle-histoire"); let passe = false, suite = null; $(".passer").onclick = e => { e.stopPropagation(); passe = true; suite && suite(); };
  for (const [i, x] of bulles.entries()) {
    if (passe) break; const humeur = x.expr || (/!/.test(x.en) ? (x.qui === boss ? "colere" : "joie") : /\?/.test(x.en) ? "surprise" : "neutre"), droite = x.qui === boss, visible = niveau("lire") < 2.6;
    qui.className = "qui " + (droite ? "droite" : "gauche"); qui.innerHTML = x.qui === "hero" ? PERSOS.hero(P.look, humeur) : PERSOS.dessin(x.qui, humeur);
    b.className = "bulle-histoire " + (droite ? "droite" : "gauche"); void b.offsetWidth; b.classList.add("entre");
    b.innerHTML = `<b class="nom-qui">${echap(x.qui === "hero" ? P.nom : PERSOS.NOMS[x.qui])}</b><p class="en">${echap(x.en.replace(/\{NOM\}/g, P.nom))} ${boutonSon(x.en, x.qui)}</p><p class="fr${visible ? "" : " cache"}">${visible ? echap(x.fr.replace(/\{NOM\}/g, P.nom)) : "Voir en français"}</p><span class="suite">${i + 1}/${bulles.length} ▸</span>`;
    const f = $(".fr", b); f.onclick = e => { if (f.classList.contains("cache")) { e.stopPropagation(); f.classList.remove("cache"); f.textContent = x.fr.replace(/\{NOM\}/g, P.nom); } };
    Voix.dire(x.en, { qui: x.qui }); await suivre(new Promise(ok => { suite = ok; const t = Date.now(); b.onclick = () => { if (Date.now() - t > 250) ok(); }; $(".theatre").onclick = b.onclick; }));
    Son.toc();
  }
  Voix.taire();
}

/* ───────── Découverte des mots nouveaux ───────── */
async function decouverte(mots, titre) {
  const neufs = mots.filter(id => !estVu(id)).map(id => MOTS[id]); if (!neufs.length) return;
  app.className = "ecran-cartes papier"; const lots = []; for (let i = 0; i < neufs.length; i += 4) lots.push(neufs.slice(i, i + 4));
  let fait = 0;
  for (const lot of lots) {
    const inconnus = [];
    for (const m of lot) {
      app.innerHTML = `<div class="barre"><button class="rond b-quitter" aria-label="Quitter">${objet("croix")}</button><b class="titre-jeu">${echap(titre)}</b><div class="infos">${fait + 1}/${neufs.length}</div></div>
        <div class="centre"><article class="carte-mot">${m.e ? visuel(m) : `<span class="embleme">${objet("bouteille")}</span>`}<h2 class="en">${echap(m.en)} ${boutonSon(m.en)}</h2><p class="fr">${echap(m.fr)}</p>${m.ph ? `<div class="exemple"><p class="en">${echap(m.ph).replace(regEn(m), "$1<b>$2</b>")} ${boutonSon(m.ph)}</p><p class="fr">${echap(m.phfr)}</p></div>` : ""}${m.astuce ? `<p class="astuce">${objet("ampoule")}<span>${echap(m.astuce)}</span></p>` : ""}</article><p class="invite">Répète-le à voix haute, comme dans ton porte-voix !</p><div class="boutons"></div></div>`;
      $(".b-quitter").onclick = demanderQuitter; Voix.dire(m.en);
      const connu = await suivre(new Promise(ok => { $(".boutons").append(el("button", { class: "btn clair", onclick: () => ok(true) }, "Je le connais"), el("button", { class: "btn", onclick: () => ok(false) }, "J’ai retenu")); }));
      Son.toc(); fait++; P.items[m.id] = { b: connu ? 2 : 0, d: Date.now(), ok: 0, ko: 0 }; if (!connu) inconnus.push(m);
    }
    for (const m of melange(inconnus)) { // vérification immédiate, sans enjeu
      app.innerHTML = `<div class="barre"><button class="rond b-quitter" aria-label="Quitter">${objet("croix")}</button><b class="titre-jeu">Tu t’en souviens ?</b><div class="infos"></div></div><section class="panneau seul"></section>`; $(".b-quitter").onclick = demanderQuitter;
      const q = questionMot(m, "sens"); q.choix = melange(lot.map(x => ({ mot: x, ok: x === m }))); if (q.choix.length < 2) continue; const r = await suivre(poser($(".panneau"), q)); if (r.premier) noterMot(m.id, true, false);
    }
  }
  sauver();
}

/* ───────── Leçon de Pip ───────── */
async function lecon(g, revoir = false) {
  app.className = "ecran-cartes papier"; const L = g.lecon;
  app.innerHTML = `<div class="barre"><button class="rond b-quitter" aria-label="Quitter">${objet("croix")}</button><b class="titre-jeu">La leçon de Pip</b><div class="infos"></div></div><div class="centre"><div class="lecon"><div class="prof">${PERSOS.buste("pip", "joie")}</div><h2>${echap(g.nom)}</h2><p class="regle">${L.regle}</p><ul>${L.exemples.map(e => `<li><p class="en">${echap(e.en)} ${boutonSon(e.en)}</p><p class="fr">${echap(e.fr)}</p></li>`).join("")}</ul><p class="astuce">${objet("ampoule")}<span><b>Le piège.</b> ${echap(L.piege)}</span></p></div><div class="boutons"></div></div>`;
  return new Promise(ok => { $(".b-quitter").onclick = () => revoir ? ok() : demanderQuitter(); $(".boutons").append(el("button", { class: "btn", onclick: () => ok() }, revoir ? "Fermer" : "Je suis prête")); }).then(v => revoir ? v : suivre(v));
}

/* ───────── Combat au porte-voix ───────── */
const POUVOIRS = {
  tess: { nom: "Ressorts !", quoi: "Retire deux mauvaises réponses, ou place deux lettres", agir: p => p.retirer ? p.retirer() : p.lettre ? p.lettre(2) : false },
  moss: { nom: "Carapace !", quoi: "Te protège si tu te trompes", agir: p => p.proteger() },
  juno: { nom: "Batterie !", quoi: "Réécoute lente et coup plus fort", agir: (p, c) => { c.force++; return p.lent(); } },
  rook: { nom: "Origami !", quoi: "Change la question", agir: p => p.changer() },
  odette: { nom: "Lanterne !", quoi: "Éclaire un indice", agir: p => p.eclairer() },
  bolt: { nom: "Orage !", quoi: "Ton prochain mot frappe deux fois", agir: (p, c) => { c.force++; return true; } },
  nana: { nom: "Maille !", quoi: "Te rend un cœur", agir: (p, c) => { if (c.coeurs >= 5) return false; c.coeurs++; return true; } }
};
const trioActif = () => { const l = P.trio.filter(x => P.recrues.includes(x) && POUVOIRS[x]); for (const r of [...P.recrues].reverse()) if (l.length < 3 && POUVOIRS[r] && !l.includes(r)) l.push(r); return l.slice(0, 3); };
const RATES_SONS = ["Pschit !", "Chuuut !", "Mmmf !"], COUPS = ["BAM!", "POW!", "WHAM!", "SPLASH!", "BOOM!", "ZONK!"];

async function combat(ctx) {
  const bilan = nouveauBilan(), res = ctx.reserve, c = { coeurs: 5, force: 0, souffle: 1 }, U = cadre({ titre: ctx.titre, scene: ctx.scene, classe: "combat" });
  Son.musique("combat"); let vague = 0, secours = 0, questions = 0;
  U.acteurs.innerHTML = `<div class="acteur heros"></div><div class="acteur ennemi"></div><div class="vie-ennemi"></div>`;
  const H = $(".heros"), E = $(".ennemi"), vie = $(".vie-ennemi"); const pose = (e, html) => { e.innerHTML = html; };
  const moi = x => pose(H, PERSOS.hero(P.look, x));
  const infos = () => { U.infos.innerHTML = `<span class="coeurs" aria-label="${c.coeurs} cœurs">${Array.from({ length: 5 }, (_, i) => objet(i < c.coeurs ? "coeur" : "coeur_vide")).join("")}</span>`; };
  const pouvoirs = el("div", { class: "pouvoirs" }); app.append(pouvoirs); let prise = {};
  const montrerPouvoirs = () => {
    pouvoirs.innerHTML = `<div class="souffle" aria-label="Souffle : ${c.souffle} sur 3">${[0, 1, 2].map(i => `<i class="${i < c.souffle ? "on" : ""}"></i>`).join("")}</div>`;
    const b = (id, fn, gratuit) => { const x = el("button", { class: "pouvoir" + (gratuit || c.souffle > 0 ? "" : " vide"), title: id === "pip" ? "Un indice" : POUVOIRS[id].quoi, "aria-label": PERSOS.NOMS[id] + " : " + (id === "pip" ? "un indice" : POUVOIRS[id].quoi) }, PERSOS.buste(id, "neutre")); x.onclick = fn; pouvoirs.append(x); };
    b("pip", () => { if (prise.indice && !U.panneau.classList.contains("fige")) { prise.indice(); onomatopee(U.theatre, "Psst…", 22, 40, "doux"); } }, true);
    trioActif().forEach(id => b(id, () => {
      if (U.panneau.classList.contains("fige") || !prise.question) return; if (c.souffle < 1) { bulleInfo("Trois bonnes réponses d’affilée rechargent ton souffle."); return; }
      if (POUVOIRS[id].agir(prise, c)) { c.souffle--; Son.pouvoir(); onomatopee(U.theatre, POUVOIRS[id].nom, 30, 30, "pouvoir-nom"); montrerPouvoirs(); infos(); } else bulleInfo("Ce pouvoir ne sert à rien ici, garde-le.");
    }));
  };
  infos(); moi("neutre"); montrerPouvoirs();
  for (const en of ctx.ennemis) {
    vague++; let pv = en.pv, crie = false; const jauge = () => { vie.innerHTML = `<b>${echap(PERSOS.NOMS[en.id] || "")}</b><div class="jauge"><i style="width:${Math.max(0, pv) / en.pv * 100}%"></i></div>`; };
    pose(E, PERSOS.dessin(en.id, "neutre")); E.className = "acteur ennemi arrive" + (en.boss ? " boss" : ""); jauge(); await pause(550);
    while (pv > 0) {
      let q; if (en.boss && !crie && pv <= en.pv / 2) { crie = true; const pq = hasard(ctx.piques); await replique(U, en.id, pq); q = res.grams.length ? questionGram(hasard(res.grams), "ordre") : res.suivante(); onomatopee(U.theatre, "GRAND CRI !", 50, 25, "pouvoir-nom"); c.force++; }
      else q = res.suivante();
      if (ctx.max && ++questions > ctx.max) pv = 1; prise = {};
      const r = await suivre(poser(U.panneau, q, { prise, pendant: r => {
        if (r.ok) {
          const fort = c.force > 0 || bilan.combo >= 4; const degats = 1 + (c.force > 0 ? 1 : 0); c.force = 0; if (r.premier && (bilan.combo + 1) % 3 === 0 && c.souffle < 3) { c.souffle++; montrerPouvoirs(); }
          moi("attaque"); H.classList.add("tire"); const mot = q.mot ? q.mot.en : hasard(["YES", "RIGHT", "GREAT", "AHOY"]); const cri = el("div", { class: "cri" + (fort ? " fort" : ""), style: `--l:${Math.max(5, mot.length)}` }, echap(mot.toUpperCase()) + "!"); U.devant.append(cri); setTimeout(() => cri.remove(), 900);
          setTimeout(() => { pv -= degats; jauge(); Son.coup(fort); if (fort) effet(U.devant, "lignes", 50, 50, 130); effet(U.devant, "impact", 75, en.boss ? 50 : 68, fort ? 60 : 42); onomatopee(U.devant, hasard(COUPS), 72, en.boss ? 30 : 44); secouer(U.theatre); pose(E, PERSOS.dessin(en.id, pv <= 0 ? "ko" : hasard(["surprise", "triste"]))); E.classList.add("touche-coup"); if (bilan.combo >= 2) onomatopee(U.theatre, "Combo x" + bilan.combo, 24, 24, "combo"); }, 380);
          setTimeout(() => { H.classList.remove("tire"); E.classList.remove("touche-coup"); if (pv > 0) pose(E, PERSOS.dessin(en.id, "neutre")); moi("joie"); }, 1100);
        } else {
          pose(E, PERSOS.dessin(en.id, "attaque")); E.classList.add("frappe"); onomatopee(U.devant, hasard(RATES_SONS), 34, 36, "silence");
          setTimeout(() => { if (r.protege) { onomatopee(U.devant, "Protégée !", 28, 50, "doux"); Son.toc(); } else { c.coeurs--; infos(); moi("triste"); secouer(H); } E.classList.remove("frappe"); }, 420);
        }
      } }));
      if (r.passe) continue; compter(bilan, q, r); res.resultat(q, r.premier); if (!r.ok) { moi("neutre"); pose(E, PERSOS.dessin(en.id, "neutre")); }
      if (c.coeurs <= 0) { secours++; c.coeurs = 4; c.souffle = 3; pv = Math.min(pv, Math.ceil(en.pv / 2)); infos(); montrerPouvoirs(); jauge(); U.panneau.innerHTML = ""; await replique(U, "pip", { en: "Deep breath, Captain! We are a crew!", fr: "Respire, capitaine ! On est un équipage ! L’équipage t’aide : ton souffle est rechargé et l’ennemi est fatigué." }); flux.ko = 2; }
    }
    pose(E, PERSOS.dessin(en.id, "ko")); E.classList.add("vaincu"); effet(U.devant, "fumee", 74, 60, 45); await pause(850); P.pieces += en.boss ? 15 : 3; Son.piece();
  }
  moi("joie"); await pause(400); bilan.secours = secours; return bilan;
}
/** une réplique affichée dans le panneau pendant un combat */
async function replique(U, qui, x) {
  U.panneau.innerHTML = `<div class="replique"><div class="tete">${PERSOS.buste(qui, "colere" === x.expr ? "colere" : "joie")}</div><div><b>${echap(PERSOS.NOMS[qui])}</b><p class="en">${echap(x.en)} ${boutonSon(x.en, qui)}</p><p class="fr">${echap(x.fr)}</p></div></div>`; const p = Voix.dire(x.en, { qui });
  await suivre(new Promise(ok => { U.panneau.append(el("button", { class: "btn", onclick: ok }, "À l’attaque !")); })); return p && undefined;
}
let minuteurInfo = 0;
function bulleInfo(txt) { let b = $(".info-volante"); if (!b) { b = el("div", { class: "info-volante", role: "status" }); document.body.append(b); } b.textContent = txt; b.classList.add("vu"); clearTimeout(minuteurInfo); minuteurInfo = setTimeout(() => b.classList.remove("vu"), 2800); }

/* ───────── Canonnade : écouter et viser la bonne voile ───────── */
async function canonnade(ctx) {
  const bilan = nouveauBilan(), res = ctx.reserve, U = cadre({ titre: ctx.titre, scene: "mer", classe: "plein" }); Son.musique("combat");
  U.panneau.remove(); U.acteurs.innerHTML = `<div class="tireur">${DECORS.bateau(P.bateau)}</div>`; const vises = el("div", { class: "consigne-jeu" }); U.theatre.append(vises); const TOTAL = ctx.total || 12;
  for (let i = 0; i < TOTAL; i++) {
    U.infos.textContent = `${i + 1}/${TOTAL}`; const base = res.suivante(), m = poser.courante = base.mot, ne = niveau("ecoute"), n = borne(nbChoix(ne) + (ne > 3.8 ? 1 : 0), 2, innerHeight < 480 ? 4 : 5);
    const inverse = P.reglages.voix ? Math.random() < .3 : true, dom = inverse ? "mots" : "ecoute"; // inversé : on lit le français, on vise l'anglais
    let f = leurres(m, n - 1, ne), mode = inverse ? "en" : ne < 2 ? "en" : m.e && f.every(imageNette(m)) ? "image" : hasard(["fr", "en"]); if (mode === "image" || (!inverse && ne < 2.4 && m.e)) { const g = leurres(m, n - 1, ne, imageNette(m)); if (g.length === n - 1) { f = g; mode = ne < 2 ? "double" : "image"; } else if (mode === "image") mode = "fr"; }
    vises.innerHTML = inverse ? `<span>Vise : <b>${echap(m.fr)}</b></span>` : `${boutonSon(m.en)}<span>Écoute et vise la bonne voile</span>${boutonLent(m.en)}`; if (!inverse) Voix.dire(m.en);
    const Z = DECORS.ZONE_VOILE, duree = (16 - ne * 2.1) * 1000 * (flux.ko >= 2 ? 1.4 : 1), cibles = melange([m, ...f]), t0 = performance.now(); let essais = 0, visible = true;
    const r = await suivre(new Promise(fini => {
      const navires = cibles.map((x, k) => {
        const texte = mode === "image" ? visuel(x) : mode === "fr" ? echap(x.fr) : mode === "double" ? visuel(x) + `<small>${echap(x.en)}</small>` : echap(x.en); const lg = mode === "fr" ? x.fr.length : x.en.length;
        const b = el("button", { class: "cible", style: `top:${20 + (k + .5) * (76 / cibles.length)}%;--dec:${(k % 2) * 9 + Math.random() * 5}%`, "aria-label": mode === "image" ? x.fr : "" }, DECORS.navireEnnemi(k % 3) + `<span class="mot-voile" style="left:${Z.x / 2.6}%;top:${Z.y / 2.4}%;width:${Z.w / 2.6}%;height:${Z.h / 2.4}%;--l:${Math.max(6, lg)}">${texte}</span>`);
        b.dataset.id = x.id; b.onclick = () => { if (!visible || b.disabled) return; tirer(b, x === m); }; U.acteurs.append(b); return { b, x };
      });
      const total = navires.length; let pauseT = 0, dernier = performance.now(), avance = 0;
      const anime = t => { if (!visible) return; const dt = Math.min(60, t - dernier); dernier = t; if (!(partie && !partie.quitte)) { visible = false; return; } if (t > pauseT && !$(".voile")) avance += dt / duree; navires.forEach(n => { n.b.style.setProperty("--p", avance); }); if (avance >= 1) return finir(false); requestAnimationFrame(anime); };
      requestAnimationFrame(anime);
      const tirer = (b, juste) => {
        Son.canon(); const boite = U.theatre.getBoundingClientRect(), bb = b.getBoundingClientRect(), x = (bb.left + bb.width / 2 - boite.left) / boite.width * 100, y = (bb.top + bb.height / 2 - boite.top) / boite.height * 100;
        const boulet = el("div", { class: "boulet", style: `--x:${x}%;--y:${y}%` }, DECORS.objet("boulet")); U.devant.append(boulet); setTimeout(() => boulet.remove(), 380); pauseT = performance.now() + 700;
        setTimeout(() => { if (juste) { Son.coup(true); effet(U.devant, "impact", x, y, 30); onomatopee(U.devant, hasard(COUPS), x, y - 8); b.classList.add("coule"); finir(true); } else { b.disabled = true; Son.plouf(); effet(U.devant, "plouf", x, y, 24); b.classList.add("rate"); essais++; if (essais >= 2 || total === 2) finir(false); else { bulleInfo("Raté ! Réécoute bien."); Voix.dire(m.en, { lent: true }); } } }, 340);
      };
      const finir = ok => {
        if (!visible) return; visible = false; navires.forEach(n => { if (n.x === m) n.b.classList.add("solution"); else n.b.classList.add("fuit"); });
        if (!ok) { Son.faux(); vises.innerHTML = `<span><b class="en">${echap(m.en)}</b> = <b>${echap(m.fr)}</b></span>${boutonSon(m.en)}`; Voix.dire(m.en); }
        setTimeout(() => { navires.forEach(n => n.b.remove()); fini({ ok, premier: ok && !essais, aide: false, vite: performance.now() - t0 < 4500 }); }, ok ? 1000 : 2600);
      };
    }));
    const q = { ...base, dom }; compter(bilan, q, r); res.resultat({ ...q, type: "sens" }, r.premier); if (r.premier && bilan.combo >= 3) onomatopee(U.theatre, "Combo x" + bilan.combo, 30, 40, "combo");
  }
  return bilan;
}

/* ───────── Plongée : attraper les lettres dans l'ordre ───────── */
async function plongee(ctx) {
  const bilan = nouveauBilan(), U = cadre({ titre: ctx.titre, scene: "plongee", classe: "plein sous-eau" }); U.panneau.remove(); Son.musique("mer");
  const bandeau = el("div", { class: "consigne-jeu plongee" }), D = el("div", { class: "plongeuse" }, `${PERSOS.hero(P.look, "joie")}<div class="bulle-air"></div>`); U.theatre.append(bandeau); U.acteurs.append(D);
  let x = 50, y = 55, cx = 50, cy = 55; const boite = () => U.theatre.getBoundingClientRect(), bouge = e => { const b = boite(); cx = borne((e.clientX - b.left) / b.width * 100, 6, 94); cy = borne((e.clientY - b.top) / b.height * 100, 26, 92); };
  let tenu = false; U.theatre.addEventListener("pointerdown", e => { if (e.target.closest("button")) return; tenu = true; bouge(e); }); U.theatre.addEventListener("pointermove", e => { if (tenu || e.pointerType === "mouse") bouge(e); }); addEventListener("pointerup", () => { tenu = false; });
  const bons = ctx.mots.map(id => MOTS[id]).filter(m => TYPES_MOT.lettres.ok(m) && m.en.length <= 9); let file = melange(bons).sort((a, b) => etatMot(a.id).b - etatMot(b.id).b); const TOTAL = Math.min(6, Math.max(4, file.length)); if (!file.length) file = [MOTS[ctx.mots[0]]];
  for (let i = 0; i < TOTAL; i++) {
    const m = poser.courante = file[i % file.length], n = niveau("ecrire"), lettres = [...m.en], cache = n >= 2, dernierCache = n >= 3.6; let k = 0, fautes = 0; const saute = () => { while (k < lettres.length && !/[a-z]/i.test(lettres[k])) k++; }; saute(); U.infos.textContent = `${i + 1}/${TOTAL}`;
    const montre = () => { bandeau.innerHTML = `${dernierCache ? "" : visuel(m)}<div><small>${echap(m.fr)}</small><div class="lettres-cible en">${lettres.map((c, j) => `<i class="${j < k ? "ok" : j === k ? "la" : ""}">${j < k || !/[a-z]/i.test(c) ? c : cache && !(fautes >= 2 && j === k) ? "" : c}</i>`).join("")}</div></div>${boutonSon(m.en)}`; };
    montre(); Voix.dire(m.en);
    const r = await suivre(new Promise(fini => {
      const obj = []; let dernier = performance.now(), prochain = 0, actif = true, etourdi = 0, sansBonne = 0;
      const lancer = t => {
        const presentes = obj.filter(o => !o.fin).map(o => o.c), besoin = lettres[k], suite = lettres[k + 1]; let c, meduse = false; const maxi = n < 2 ? 4 : n < 3.5 ? 6 : 7; if (presentes.length >= maxi) return;
        if (!presentes.includes(besoin)) c = besoin; else if (n > 2.4 && Math.random() < .14) { meduse = true; c = ""; } else c = Math.random() < .35 && suite && /[a-z]/i.test(suite) ? suite : hasard([..."aeioustrnlmdcph"]);
        const o = { c, meduse, x: 10 + Math.random() * 80, y: 104, v: (5 + n * 2.1 + Math.random() * 3) * (flux.ko >= 2 ? .75 : 1), o: Math.random() * 6 }; let g = 0; while (obj.some(p => !p.fin && Math.abs(p.x - o.x) < 15 && p.y > 82) && g++ < 12) o.x = 10 + Math.random() * 80;
        o.e = el("div", { class: "lettre-eau en" + (meduse ? " meduse" : "") }, meduse ? DECORS.objet("meduse") : `<span class="rond-eau"></span><b>${c}</b>`); U.acteurs.append(o.e); obj.push(o);
      };
      const anime = t => {
        if (!actif) return; if (!partie || partie.quitte) { actif = false; return; } const dt = Math.min(50, t - dernier) / 1000; dernier = t; if ($(".voile")) return requestAnimationFrame(anime); const b = boite(), px = b.width / 100, py = b.height / 100;
        const vit = t < etourdi ? 1.2 : 7; x += (cx - x) * Math.min(1, dt * vit); y += (cy - y) * Math.min(1, dt * vit); D.style.transform = `translate(${x * px}px,${y * py}px) translate(-50%,-50%) rotate(${borne((cx - x) * .8, -18, 18)}deg)`;
        if (t > prochain) { lancer(t); prochain = t + 650 - n * 40; }
        for (const o of obj) {
          if (o.fin) continue; o.y -= o.v * dt; const ox = o.x + Math.sin(t / 700 + o.o) * 3; o.e.style.transform = `translate(${ox * px}px,${o.y * py}px) translate(-50%,-50%)`; if (o.y < 20) { o.fin = true; o.e.remove(); continue; }
          if (Math.hypot((ox - x) * px, (o.y - y) * py) < 44) {
            if (o.meduse) { if (t > etourdi) { etourdi = t + 1500; Son.faux(); D.classList.add("pique"); setTimeout(() => D.classList.remove("pique"), 900); o.fin = true; o.e.remove(); } continue; }
            if (o.pris && t < o.pris) continue;
            if (o.c.toLowerCase() === lettres[k].toLowerCase()) { o.fin = true; o.e.remove(); Son.bulle(); Son.note(520 + k * 70, 0, .14, "triangle", .3); k++; saute(); montre(); if (k >= lettres.length) return finir(); }
            else { o.pris = t + 1500; fautes++; Son.toc(); o.e.classList.add("non"); o.v += 22; montre(); if (fautes === 2) bulleInfo("La prochaine lettre s’affiche en haut."); }
          }
        }
        requestAnimationFrame(anime);
      };
      const finir = () => { actif = false; obj.forEach(o => o.e.remove()); D.classList.add("bravo"); onomatopee(U.theatre, m.en.toUpperCase() + "!", 50, 45, "pouvoir-nom"); Son.juste(); Voix.dire(m.en); setTimeout(() => { D.classList.remove("bravo"); fini({ ok: true, premier: fautes <= (n < 2 ? 1 : 2), aide: !cache, vite: false }); }, 1500); };
      requestAnimationFrame(anime);
    }));
    compter(bilan, { mot: m, dom: "ecrire", type: "lettres" }, r);
  }
  return bilan;
}

/* ───────── Pont de planches : construire des phrases ───────── */
async function pont(ctx) {
  const bilan = nouveauBilan(), g = ctx.gram, U = cadre({ titre: ctx.titre, scene: ctx.scene, classe: "pont" }), TOTAL = ctx.total || 8; Son.musique("mer");
  U.acteurs.innerHTML = `<div class="eau-pont"></div><div class="tablier"></div><div class="marcheur"></div>`; const T = $(".tablier"), M = $(".marcheur"); let reprise = [];
  for (let i = 0; i < TOTAL; i++) {
    U.infos.textContent = `${i + 1}/${TOTAL}`; const n = niveau("grammaire"); let no = reprise.length && i % 3 === 2 ? reprise.shift() : choisirExo(g.ordres, g.cle, "o", "grammaire"); const o = g.ordres[no], pr = prepOrdre(o, n); let etiq = pr.etiq.map(x => ({ ...x }));
    if (n >= 3) { const t = hasard(g.trous), f = t.faux.find(f => !/ /.test(f) && f !== "" && f.length > 1 && !pr.mots.some(w => norme(w) === norme(f))); if (f) etiq = melange([...etiq, { t: f, i: -1 }]); }
    poser.courante = pr; let k = 0, fautes = 0, aide = false; const L = pr.mots.length, montrerFr = n < 3.8;
    T.innerHTML = pr.mots.map(() => `<span class="trou-planche"></span>`).join(""); M.innerHTML = PERSOS.hero(P.look, "neutre"); M.style.left = "3%"; M.className = "marcheur";
    U.panneau.innerHTML = `<div class="q"><p class="consigne">${montrerFr ? "Pose les planches dans l’ordre" : "Écoute, puis construis la phrase"}</p><div class="enonce">${montrerFr ? `<p class="fr fort">${echap(o.fr)}</p>` : boutonSon(o.en, null, "enorme") + boutonLent(o.en)}</div><div class="zone"><div class="bac-mots"></div></div><div class="retour" aria-live="polite"></div><button class="lien aide-pont">Un coup de pouce</button></div>`;
    if (!montrerFr) Voix.dire(o.en); const bac = $(".bac-mots", U.panneau), retour = $(".retour", U.panneau);
    const r = await suivre(new Promise(fini => {
      const poserMot = (x, b) => {
        if (x.t === pr.mots[k]) { const s = T.children[k]; s.className = "planche-posee en"; s.textContent = x.t; b.disabled = true; b.classList.add("pris"); Son.toc(); Son.note(330 + k * 55, 0, .12, "triangle", .25); k++; M.style.left = 3 + k / L * 82 + "%"; M.classList.remove("saute"); void M.offsetWidth; M.classList.add("saute"); if (k === L) finir(); }
        else { fautes++; Son.plouf(); b.classList.add("casse"); setTimeout(() => b.classList.remove("casse"), 500); M.innerHTML = PERSOS.hero(P.look, "surprise"); if (fautes === 1) retour.innerHTML = `<div class="indice">${k ? `Après « <b class="en">${echap(pr.mots[k - 1])}</b> », que faut-il ?` : "Cherche d’abord qui fait l’action, ou le mot de question."}</div>`; if (fautes === 3) retour.innerHTML = `<div class="indice"><b>${echap(g.nom)}.</b> ${echap(g.lecon.piege)}</div>`; if (fautes >= 4) souffler(); }
      };
      const souffler = () => { aide = true; const b = [...bac.children].find(b => !b.disabled && b.textContent === pr.mots[k]); if (b) { b.classList.remove("brille"); void b.offsetWidth; b.classList.add("brille"); } };
      etiq.forEach(x => { const b = el("button", { class: "etiq planche en" }, echap(x.t)); b.onclick = () => { if (!b.disabled) poserMot(x, b); }; bac.append(b); }); $(".aide-pont", U.panneau).onclick = souffler;
      const finir = async () => { M.innerHTML = PERSOS.hero(P.look, "joie"); M.style.left = "88%"; Son.juste(); $(".aide-pont", U.panneau).remove(); retour.innerHTML = `<div class="correction ok"><p><b class="en">${echap(o.en)}</b></p>${montrerFr ? "" : `<p class="petit">${echap(o.fr)}</p>`}</div>`; await Promise.race([Promise.all([Voix.dire(o.en), attendre(1300)]), attendre(4500)]); fini({ ok: true, premier: fautes === 0, aide, vite: false }); };
    }));
    compter(bilan, { gram: g, exo: "o" + no, dom: "grammaire", type: "ordre" }, r); if (!r.premier) reprise.push(no);
  }
  return bilan;
}

/* ───────── Coffres : retrouver les paires ───────── */
async function coffres(ctx) {
  const bilan = nouveauBilan(), n = niveau("mots"), nb = Math.min(ctx.mots.length, n < 1.6 ? 5 : n < 3 ? 6 : 8), U = cadre({ titre: ctx.titre, scene: ctx.scene, classe: "coffres" }); Son.musique("mer");
  let reste = melange(ctx.mots.map(id => MOTS[id])).sort((a, b) => etatMot(a.id).b - etatMot(b.id).b), manche = 0; const lots = [reste.slice(0, nb)]; if (reste.length > nb && reste.length - nb >= 3) lots.push(reste.slice(nb)); else if (nb < 7) lots.push(melange(reste).slice(0, nb));
  U.acteurs.innerHTML = `<div class="acteur heros">${PERSOS.hero(P.look, "joie")}</div><div class="acteur compagnon">${PERSOS.dessin(hasard(P.recrues), "joie")}</div>`;
  for (const lot of lots) {
    manche++; U.infos.textContent = `${manche}/${lots.length}`; const cartes = melange(lot.flatMap(m => [{ m, en: true }, { m, en: false }])), vues = {}, ratees = new Set();
    U.panneau.innerHTML = `<div class="q"><p class="consigne">Retrouve les paires. Dis chaque mot à voix haute !</p><div class="grille-coffres n${cartes.length}"></div></div>`; const G = $(".grille-coffres"); let ouverte = null, bloque = false, trouvees = 0;
    await suivre(new Promise(fini => cartes.forEach((c, i) => {
      const b = el("button", { class: "carte-coffre", "aria-label": "Coffre " + (i + 1) }, `<span class="dos">${DECORS.objet("coffre")}</span><span class="face${c.en ? " en" : ""}" style="--l:${Math.max(5, (c.en ? c.m.en : c.m.fr).length)}">${c.en ? echap(c.m.en) : c.m.e ? visuel(c.m) : echap(c.m.fr)}</span>`); G.append(b);
      b.onclick = () => {
        if (bloque || b.classList.contains("ouvert")) return; b.classList.add("ouvert"); Son.toc(); if (c.en) Voix.dire(c.m.en);
        const deja = vues[i]; vues[i] = true; if (!ouverte) { ouverte = { c, b, i }; return; } const a = ouverte; ouverte = null;
        if (a.c.m === c.m) { trouvees++; Son.juste(); [a.b, b].forEach(x => x.classList.add("gagne")); if (!c.en) Voix.dire(c.m.en); compter(bilan, { mot: c.m, dom: "mots", type: "sens" }, { ok: true, premier: !ratees.has(c.m.id), neutre: ratees.has(c.m.id), aide: true, vite: false }); if (trouvees === lot.length) { Son.coffre(); setTimeout(fini, 1300); } }
        else { bloque = true; const p = cartes.findIndex((x, j) => x.m === a.c.m && j !== a.i); if (vues[p] && deja) ratees.add(a.c.m.id); setTimeout(() => { [a.b, b].forEach(x => x.classList.remove("ouvert")); bloque = false; }, 1100); }
      };
    })));
  }
  return bilan;
}

/* ───────── Taverne : dialogue avec un habitant ───────── */
async function taverne(ctx) {
  const bilan = nouveauBilan(), d = ctx.dialogue, U = cadre({ titre: d.titre, scene: ctx.scene, classe: "taverne" }); Son.musique("mer");
  U.acteurs.innerHTML = `<div class="acteur heros">${PERSOS.hero(P.look, "neutre")}</div><div class="acteur ennemi retourne">${PERSOS.dessin(d.qui, "joie")}</div>`; const [H, E] = $$(".acteur"); U.panneau.innerHTML = `<div class="fil"></div><div class="choix-dialogue"></div>`; const fil = $(".fil"), zone = $(".choix-dialogue"); const visible = niveau("lire") < 2.2;
  const dire = (qui, en, fr, moi) => { const b = el("div", { class: "msg" + (moi ? " moi" : "") }, `<p class="en">${echap(en)} ${boutonSon(en, moi ? null : qui)}</p>${fr ? `<p class="fr${visible || moi ? "" : " cache"}">${visible || moi ? echap(fr) : "Traduire"}</p>` : ""}`); const f = $(".fr.cache", b); if (f) f.onclick = () => { f.classList.remove("cache"); f.textContent = fr; }; fil.append(b); U.panneau.scrollTo({ top: 1e6, behavior: "smooth" }); };
  for (const t of d.tours) {
    if (t.en) { E.innerHTML = PERSOS.dessin(t.qui, /[!?]/.test(t.en) ? "joie" : "neutre"); dire(t.qui, t.en, t.fr); await suivre(Promise.race([Promise.all([Voix.dire(t.en, { qui: t.qui }), attendre(700)]), attendre(6000)])); continue; }
    let fautes = 0; zone.innerHTML = `<p class="consigne">${echap(t.consigne)}</p>`; const pq = el("div", { class: "indice", hidden: "" }); let choix = melange(t.choix); if (niveau("lire") < 1.4 && choix.length > 2) { const f = choix.filter(c => !c.ok); choix = melange([choix.find(c => c.ok), f[0]]); }
    const r = await suivre(new Promise(fini => { choix.forEach(c => { const b = el("button", { class: "rep en long" }, echap(c.en)); b.onclick = () => { if (b.disabled) return; if (c.ok) { Son.juste(); dire("hero", c.en, c.fr, true); H.innerHTML = PERSOS.hero(P.look, "joie"); zone.innerHTML = ""; Voix.dire(c.en).then(() => fini({ ok: true, premier: !fautes, aide: false, vite: false })); } else { fautes++; Son.faux(); b.disabled = true; b.classList.add("mauvais"); E.innerHTML = PERSOS.dessin(d.qui, "surprise"); pq.hidden = false; pq.textContent = c.pourquoi || "Pas tout à fait, essaie encore."; pq.scrollIntoView({ block: "nearest", behavior: "smooth" }); } }; zone.append(b); }); zone.append(pq); U.panneau.scrollTo({ top: 1e6, behavior: "smooth" }); }));
    bilan.n++; if (r.premier) bilan.premiers++; else bilan.rates.push({ texte: t.choix.find(c => c.ok) }); noter({ dom: "lire", ok: r.premier });
  }
  zone.innerHTML = ""; await suivre(new Promise(ok => { zone.append(el("button", { class: "btn", onclick: ok }, "Au revoir !")); U.panneau.scrollTo({ top: 1e6, behavior: "smooth" }); })); return bilan;
}

/* ───────── Message dans une bouteille : lire et comprendre ───────── */
async function bouteille(ctx) {
  const bilan = nouveauBilan(), t = ctx.texte; app.className = "ecran-cartes papier lecture"; Son.musique("mer");
  app.innerHTML = `<div class="barre"><button class="rond b-quitter" aria-label="Quitter">${objet("croix")}</button><b class="titre-jeu">Message dans une bouteille</b><div class="infos"></div></div><div class="deux"><article class="lettre"><h2 class="en">${echap(t.titre)}</h2><p class="astuce-lecture">Touche une phrase pour l’écouter, deux fois pour la traduire.</p><div class="phrases en"></div></article><section class="panneau seul"></section></div>`; $(".b-quitter").onclick = demanderQuitter;
  const Z = $(".phrases"), pan = $(".panneau"); let traduites = 0; const spans = t.phrases.map(p => { let n = 0; const s = el("button", { class: "phrase-texte", onclick: () => { n++; Voix.dire(p.en); if (n === 2) { traduites++; s.append(el("small", {}, echap(p.fr))); } } }, echap(p.en)); Z.append(s); return s; });
  await suivre(new Promise(ok => { pan.innerHTML = `<div class="q"><p class="consigne">Lis d’abord tout le message.</p></div>`; pan.append(el("button", { class: "btn clair", onclick: async () => { for (const [i, p] of t.phrases.entries()) { if (!spans[i].isConnected || !pan.querySelector(".pret")) break; spans.forEach(s => s.classList.remove("lue")); spans[i].classList.add("lue"); const j = Voix.jeton + 1; await Voix.dire(p.en); if (Voix.jeton !== j) break; await attendre(250); } spans.forEach(s => s.classList.remove("lue")); } }, "Tout écouter"), el("button", { class: "btn pret", onclick: ok }, "J’ai lu")); }));
  Voix.taire(); let i = 0;
  for (const q of t.questions) {
    i++; $(".infos").textContent = `${i}/${t.questions.length}`; const fr = niveau("lire") < 2.4; let fautes = 0; pan.innerHTML = `<div class="q"><p class="phrase en">${echap(q.q)} ${boutonSon(q.q)}</p>${fr ? `<p class="fr">${echap(q.qfr)}</p>` : `<button class="lien">Traduire la question</button>`}<div class="choix longs"></div><div class="retour"></div></div>`; const tr = $(".lien", pan); if (tr) tr.onclick = () => { tr.outerHTML = `<p class="fr">${echap(q.qfr)}</p>`; };
    const c = $(".choix", pan), ret = $(".retour", pan), faux = melange(q.faux).slice(0, Math.max(1, nbChoix(niveau("lire")) - 1));
    const r = await suivre(new Promise(fini => melange([q.r, ...faux]).forEach(x => { const b = el("button", { class: "rep en" }, echap(x)); b.onclick = () => { if (b.disabled || pan.classList.contains("fige")) return; if (x === q.r) { pan.classList.add("fige"); b.classList.add("bon"); spans[q.preuve] && spans[q.preuve].classList.add("preuve"); Son.juste(); Voix.dire(x); setTimeout(() => { pan.classList.remove("fige"); spans.forEach(s => s.classList.remove("preuve")); fini({ ok: true, premier: !fautes }); }, 1500); } else { fautes++; Son.faux(); b.disabled = true; b.classList.add("mauvais"); if (fautes === 1) { ret.innerHTML = `<div class="indice">Relis bien le message, la réponse est dedans.</div>`; } if (spans[q.preuve] && (fautes >= 2 || faux.length === 1)) { spans[q.preuve].classList.add("preuve"); ret.innerHTML = `<div class="indice">Regarde la phrase surlignée. ${echap(q.pourquoi || "")}</div>`; spans[q.preuve].scrollIntoView({ block: "center", behavior: "smooth" }); } } }; c.append(b); })));
    bilan.n++; if (r.premier) bilan.premiers++; else bilan.rates.push({ texte: { en: q.q, fr: q.qfr } }); noter({ dom: "lire", ok: r.premier, aide: traduites > t.phrases.length / 2 });
  }
  return bilan;
}

/* ───────── Pêche du jour : révision espacée, sans perdre ───────── */
async function peche() {
  const bilan = nouveauBilan(), du = aRevoir(), choisis = (du.length >= 6 ? du : du.concat(melange(motsVus().filter(id => !du.includes(id))))).slice(0, 10), U = cadre({ titre: "La pêche aux mots", scene: "mer", classe: "peche" }); Son.musique("mer");
  U.acteurs.innerHTML = `<div class="bateau-peche">${DECORS.bateau(P.bateau)}</div><div class="fil-peche"></div><div class="prise"></div>`; const prise = $(".prise"), seau = []; const res = new Reserve({ mots: choisis, revision: 0 }); let file = choisis.map(id => questionMot(MOTS[id], typePour(MOTS[id]))), i = 0; const total = file.length;
  while (file.length) {
    const q = file.shift(); i++; U.infos.innerHTML = `${objet("poisson1")} ${seau.length}`; prise.innerHTML = ""; $(".fil-peche").className = "fil-peche"; const r = await suivre(poser(U.panneau, q)); if (r.passe) continue; compter(bilan, q, r);
    if (r.ok) { const p = r.premier ? (etatMot(q.mot.id).b >= 5 ? "poisson_or" : etatMot(q.mot.id).b >= 3 ? "poisson3" : "poisson2") : "poisson1"; seau.push(p); $(".fil-peche").classList.add("remonte"); prise.innerHTML = `<div class="poisson-saute">${DECORS.objet(p)}</div>`; Son.plouf(); P.pieces += p === "poisson_or" ? 5 : p === "poisson3" ? 3 : 2; await pause(750); }
    else if (i < total + 4) file.splice(3, 0, questionMot(q.mot, "sens"));
  }
  aujourdhui().peche += choisis.length; bilan.peche = seau; return bilan;
}
