/* Les Voiles de Saltwind — décors, bateaux et îles, entièrement dessinés en SVG par des fonctions.
   Tout renvoie des chaînes ; ids uniques à chaque appel. Animations : voir art/decors.css.
   art/objets.js (chargé après) complète DECORS avec objets, trésors et effets. */
(function () {
'use strict';

/* ───────── Encre, plumes et trames ───────── */
const INK = '#1d1a2b', PAPIER = '#fff6e0', SOLEIL = '#ffc531', CORAIL = '#ff5a45',
      TURQ = '#19b5b0', MER = '#0d4a73', PRUNE = '#6b3fa0', FEUILLE = '#5fb548';
let compteur = 0;
const uid = () => 'dk' + (compteur++).toString(36);
const f = n => String(Math.round(n * 10) / 10);
/* hasard reproductible : un même lieu garde toujours le même dessin */
function alea(graine) {
  let a = graine >>> 0;
  return (min = 0, max = 1) => {
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return min + ((t ^ t >>> 14) >>> 0) / 4294967296 * (max - min);
  };
}
const boucle = (n, fn) => { let s = ''; for (let i = 0; i < n; i++) s += fn(i, n); return s; };

/* courbe lisse passant par une liste plate [x,y,x,y…] */
function courbe(p, ferme) {
  const n = p.length / 2, X = i => p[2 * i], Y = i => p[2 * i + 1];
  const g = i => ferme ? (i + n) % n : Math.max(0, Math.min(n - 1, i));
  let d = 'M' + f(X(0)) + ',' + f(Y(0));
  for (let i = 0; i < (ferme ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
    d += 'C' + f(X(b) + (X(c) - X(a)) / 6) + ',' + f(Y(b) + (Y(c) - Y(a)) / 6) + ' ' +
         f(X(c) - (X(e) - X(b)) / 6) + ',' + f(Y(c) - (Y(e) - Y(b)) / 6) + ' ' + f(X(c)) + ',' + f(Y(c));
  }
  return d + (ferme ? 'Z' : '');
}
const poly = p => { let d = 'M'; for (let i = 0; i < p.length; i += 2) d += (i ? 'L' : '') + f(p[i]) + ',' + f(p[i + 1]); return d + 'Z'; };
const cercle = (x, y, r, r2) => { r2 = r2 || r; return `M${f(x - r)},${f(y)}a${f(r)},${f(r2)} 0 1 1 ${f(2 * r)},0a${f(r)},${f(r2)} 0 1 1 ${f(-2 * r)},0Z`; };
const boite = (x, y, w, h, r) => r ? `M${f(x + r)},${f(y)}h${f(w - 2 * r)}q${r},0 ${r},${r}v${f(h - 2 * r)}q0,${r} ${-r},${r}h${f(2 * r - w)}q${-r},0 ${-r},${-r}v${f(2 * r - h)}q0,${-r} ${r},${-r}Z` : `M${f(x)},${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;

/* racine : extrémités rondes partout */
const svg = (vb, cls, s, x) => `<svg viewBox="${vb}" class="${cls}" stroke-linejoin="round" stroke-linecap="round"${x ? ' ' + x : ''}>${s}</svg>`;

/* S : silhouette encrée. Le trait est plus gras en bas à droite (la couleur glisse vers la lumière).
   o.w épaisseur · o.ink couleur du trait · o.omb ombre nette · o.od [dx,dy] largeur de l'ombre · o.in dessin découpé dans la forme */
function S(d, fill, o) {
  o = o || {};
  const w = o.w === undefined ? 6 : o.w, ink = o.ink || INK, g = w * .2;
  const tr = w ? ` transform="translate(${f(-g)},${f(-g)})"` : '', long = d.length > 110, id = uid();
  const enc = w ? `fill="${ink}" stroke="${ink}" stroke-width="${f(w)}"` : '';
  /* un tracé long n'est écrit qu'une fois, puis rappelé par <use> */
  const forme = at => long ? `<use href="#${id}" ${at}/>` : `<path d="${d}" ${at}/>`;
  if (!o.omb && !o.in) return w ? (long ? `<g ${enc}><path id="${id}" d="${d}"/></g>` : forme(enc)) + forme(`fill="${fill}"${tr}`) : `<path d="${d}" fill="${fill}"/>`;
  const od = o.od || [w * 1.6 + 2, w * 1.2 + 1];
  let s = `<clipPath id="c${id}"><path${long ? ` id="${id}"` : ''} d="${d}"/></clipPath>` + (w ? forme(enc) : '') + `<g clip-path="url(#c${id})"${tr}>` + forme(`fill="${o.omb || fill}"`);
  if (o.omb) s += forme(`fill="${fill}" transform="translate(${f(-od[0])},${f(-od[1])})"`);
  return s + (o.in || '') + '</g>';
}
/* T : coup de plume effilé. mode 0 = fin-gras-fin, 1 = gras → fin, 2 = fin → gras */
function T(p, w, col, mode) {
  const n = p.length / 2, g = [], d = [];
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
    const dx = p[2 * b] - p[2 * a], dy = p[2 * b + 1] - p[2 * a + 1], l = Math.hypot(dx, dy) || 1, t = i / (n - 1);
    const e = w / 2 * (mode === 1 ? 1 - t : mode === 2 ? t : Math.sin(Math.PI * Math.min(.97, Math.max(.03, t))));
    g.push(p[2 * i] - dy / l * e, p[2 * i + 1] + dx / l * e);
    d.unshift(p[2 * i] + dy / l * e, p[2 * i + 1] - dx / l * e);
  }
  return `<path d="${courbe(g)}L${courbe(d).slice(1)}Z" fill="${col || INK}"/>`;
}
const L = (d, w, col, x) => `<path d="${d}" fill="none" stroke="${col || INK}" stroke-width="${w}"${x ? ' ' + x : ''}/>`;
const A = (d, col, x) => `<path d="${d}" fill="${col}"${x ? ' ' + x : ''}/>`;
/* G : groupe ; placement et animation vont sur deux <g> distincts (le CSS transform écraserait l'attribut) */
const G = (tr, s, cls) => cls && tr ? `<g transform="${tr}"><g class="${cls}">${s}</g></g>` : `<g${tr ? ` transform="${tr}"` : ''}${cls ? ` class="${cls}"` : ''}>${s}</g>`;
/* anneau encré : trait épais bicolore */
const cable = (d, w, col, ink, e) => L(d, w + (e || 5), ink || INK) + L(d, w, col);

/* trame de points régulière */
function trame(col, pas, r, op) {
  const id = uid();
  return { def: `<pattern id="${id}" width="${pas}" height="${pas}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="${pas / 2}" cy="${pas / 2}" r="${r}" fill="${col}"${op ? ` opacity="${op}"` : ''}/></pattern>`, url: `url(#${id})` };
}
/* trame dégradée : points de plus en plus gros de y0 (rien) à y1 (gros) */
function degrade(col, y0, y1, pas, rmax, op) {
  const id = uid(), h = Math.abs(y1 - y0), haut = Math.min(y0, y1), n = Math.floor(h / (pas / 2));
  let s = '';
  for (let i = 0; i <= n; i++) {
    const t = y1 > y0 ? i / n : 1 - i / n, r = rmax * Math.pow(t, .8);
    if (r < .5) continue;
    const y = f(i * pas / 2);
    s += i % 2 ? `<circle cx="${pas / 2}" cy="${y}" r="${f(r)}"/>` : `<circle cy="${y}" r="${f(r)}"/><circle cx="${pas}" cy="${y}" r="${f(r)}"/>`;
  }
  return { def: `<pattern id="${id}" width="${pas}" height="${f(h + pas)}" y="${haut}" patternUnits="userSpaceOnUse"><g fill="${col}"${op ? ` opacity="${op}"` : ''}>${s}</g></pattern>`, url: `url(#${id})` };
}
/* hachures parallèles effilées */
const hachures = (x, y, n, dx, dy, lx, ly, w, col) => boucle(n, i => { const k = .7 + .3 * Math.sin(i * 2.4); return T([x + i * dx, y + i * dy, x + i * dx + lx * .5 * k, y + i * dy + ly * .5 * k, x + i * dx + lx * k, y + i * dy + ly * k], w, col, 1); });

/* lettres-bâtons pour les enseignes (aucune police nécessaire) ; boîte 6×10 */
const GL = { J: 'M5,0V7C5,11 .6,11 0,8', X: 'M0,0L6,10M6,0L0,10', Q: 'M3,0C-1,0 -1,10 3,10S7,0 3,0ZM4,7L6.4,10.6', '0': 'M3,0C-1,0 -1,10 3,10S7,0 3,0Z', '4': 'M4.4,10V0L0,7H6', '8': 'M3,4.8C-.6,4.8 0,0 3,0S6.6,4.8 3,4.8C-1,4.8 -1,10 3,10S7,4.8 3,4.8Z', A: 'M0,10L3,0L6,10M1.2,6.6H4.8', B: 'M0,0V10H3.4C6.6,10 6.6,5 3.4,5H0M3.2,5C6,5 6,0 3.2,0H0', C: 'M5.6,1.6C3.8,-.8 0,0 0,5S3.8,10.8 5.6,8.4', D: 'M0,0V10H2.4C7,10 7,0 2.4,0Z', E: 'M5.4,0H0V10H5.4M0,5H4.4', F: 'M5.4,0H0V10M0,5H4.4', G: 'M5.6,1.6C3.8,-.8 0,0 0,5S5.8,11.2 5.8,5.6H3.4', H: 'M0,0V10M6,0V10M0,5H6', I: 'M2,0V10', K: 'M0,0V10M5.6,0L0,5.4L5.8,10', L: 'M0,0V10H5.2', M: 'M0,10V0L3.4,5.6L6.8,0V10', N: 'M0,10V0L6,10V0', O: 'M3,0C-1,0 -1,10 3,10S7,0 3,0Z', P: 'M0,10V0H3.2C6.8,0 6.8,5.6 3.2,5.6H0', R: 'M0,10V0H3.2C6.6,0 6.6,5.2 3.2,5.2H0M3,5.2L6,10', S: 'M5.6,1.4C4,-.8 .2,-.2 .4,2.6S5.8,4.8 5.8,7.6S1.4,10.8 0,8.4', T: 'M0,0H6M3,0V10', U: 'M0,0V6.4C0,11.2 6,11.2 6,6.4V0', V: 'M0,0L3,10L6,0', W: 'M0,0L1.8,10L3.6,3L5.4,10L7.2,0', Y: 'M0,0L3,5L6,0M3,5V10', Z: 'M0,0H5.8L0,10H5.8', '!': 'M2,0V6.4M2,9.8V10', '?': 'M.4,2C.4,-1 5.8,-1 5.4,2.6C5,4.6 3,4.4 3,6.8M3,9.8V10', '1': 'M.8,2L3,0V10', '2': 'M.4,2C.6,-1 5.6,-.6 5.2,2.8C5,5 1.6,7 .2,10H5.6', '3': 'M.4,.8C2,-.8 5.4,0 5,2.6C4.8,4.6 3,4.8 2.2,4.8C6.4,4.8 6.6,10 3,10C1.4,10 .4,9.2 0,8.4', '6': 'M5.2,.8C3,-.8 .2,1.6 .2,6.4C.2,11.4 5.8,11 5.8,7.2S1,3.8 .4,6.4', '7': 'M0,0H5.8L2,10', '9': 'M.8,9.2C3,10.8 5.8,8.4 5.8,3.6C5.8,-1.4 .2,-1 .2,2.8S5,6.2 5.6,3.6', '£': 'M5.4,1.8C4.6,-.8 1.4,-.4 1.4,2.6C1.4,5 2.4,7.6 .2,10H5.6M.2,5.4H4', '5': 'M5.2,0H.8L.4,4.4C3,3 6,4.4 5.8,7C5.4,10.6 1.4,10.8 0,8.6', '+': 'M3,2V8M0,5H6', '=': 'M.4,3.4H5.6M.4,6.8H5.6', "'": 'M1.4,0L1,2.4', ' ': '' };
const LG = c => c === 'M' ? 6.8 : c === 'W' ? 7.2 : c === 'I' || c === '!' ? 4 : c === "'" ? 2.4 : c === ' ' ? 3 : 6;
function mots(t, x, y, h, ep, col, bord, eb) {
  const k = h / 10, esp = Math.max(2.4, (ep + (bord ? (eb || 5) * .75 : 0)) / k + .5); let cx = 0, d = '';
  for (const c of t) { if (GL[c]) d += `<path d="${GL[c]}" transform="translate(${f(cx)})"/>`; cx += LG(c) + esp; }
  const tr = `translate(${f(x - (cx - esp) * k / 2)},${y}) scale(${Math.round(k * 1000) / 1000})`, at = 'fill="none"';
  return `<g transform="${tr}" ${at}>` + (bord ? `<g stroke="${bord}" stroke-width="${f((ep + (eb || 5)) / k)}">${d}</g>` : '') + `<g stroke="${col}" stroke-width="${f(ep / k)}">${d}</g></g>`;
}

/* mélange de deux couleurs */
function mix(a, b, t) {
  const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), p = h(a), q = h(b);
  return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
/* voile de brume : ramène toutes les couleurs d'un dessin vers une teinte */
const brumer = (s, teinte, t, contraste) => s.replace(/#[0-9a-f]{6}\b/gi, c => {
  const g = parseInt(c.slice(1, 3), 16) * .3 + parseInt(c.slice(3, 5), 16) * .59 + parseInt(c.slice(5, 7), 16) * .11, v = Math.round(g).toString(16).padStart(2, '0');
  return mix(contraste ? '#' + v + v + v : c, teinte, t);
});

/* ───────── Nuages, vagues, petites choses ───────── */
/* contour bouillonnant passant par des nœuds, chaque intervalle devient un lobe */
function lobes(p, gonfle) {
  let d = `M${f(p[0])},${f(p[1])}`;
  for (let i = 2; i < p.length; i += 2) {
    const r = Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]) * (gonfle || .56);
    d += `A${f(r)},${f(r)} 0 0 1 ${f(p[i])},${f(p[i + 1])}`;
  }
  return d;
}
/* cumulus encré : p = nœuds du dessus de gauche à droite, base plate ; volutes signature aux creux */
function nuage(p, o) {
  o = Object.assign({ c: '#ffffff', omb: '#cfe6ee', ink: '#5b7f9c', w: 4, od: [10, 16] }, o);
  const n = p.length, x0 = p[0], y0 = p[1], x1 = p[n - 2], y1 = p[n - 1], q = x1 - x0;
  const d = lobes(p) + `Q${f(x1 - q * .12)},${f(y1 + q * .035)} ${f(x1 - q * .3)},${f(y1 + q * .01)}T${f(x0 + q * .35)},${f(y0 + q * .02)}T${f(x0)},${f(y0)}Z`;
  let v = '';
  for (let i = 2; i < n - 2; i += 2) {
    if (o.volutes === false) break;
    const x = p[i], y = p[i + 1], g = x < (x0 + x1) / 2 ? 1 : -1, l = Math.min(60, q * .09) * (i % 4 ? 1 : .65);
    v += T([x, y - 2, x + g * l * .5, y + l * .25, x + g * l * .72, y + l * .8, x + g * l * .3, y + l * 1.05, x + g * l * .12, y + l * .72, x + g * l * .36, y + l * .55], o.w * 1.5, o.ink, 1);
  }
  return S(d, o.c, { w: o.w, ink: o.ink, omb: o.omb, od: o.od, in: (o.in || '') + v });
}
/* bande de mer à crêtes pointues, prolongée d'une période de chaque côté pour l'animation */
function houle(y, pas, h, col, ink, w, bas) {
  let d = `M${-pas},${y}`;
  const n = Math.ceil(1200 / pas) + 2;
  for (let i = 0; i < n; i++) d += `c${f(pas * .35)},${f(h * .15)} ${f(pas * .62)},${f(-h * .1)} ${f(pas * .72)},${f(-h)}c${f(pas * .02)},${f(h * .6)} ${f(pas * .12)},${f(h * .95)} ${f(pas * .28)},${f(h)}`;
  return A(d + `V${bas || 910}H${-pas}Z`, col) + (w ? L(d, w, ink) : '');
}
/* éclats de lumière sur l'eau */
const reflets = (al, n, x0, x1, y0, y1, col, w) => boucle(n, () => { const x = al(x0, x1), y = al(y0, y1), l = al(18, 60) * (.5 + (y - y0) / (y1 - y0 || 1)); return T([x, y, x + l * .3, y - 3, x + l * .7, y + 2, x + l, y], w || 5, col); });
const mouette = (x, y, k, ink, c) => G(`translate(${x},${y}) scale(${k})`, S('M0,0C-8,-13 -24,-18 -38,-10C-26,-10 -14,-3 -5,8C-1,12 4,12 8,7C14,-5 26,-14 40,-16C24,-22 8,-14 0,0Z', c || '#fff', { w: 4 / Math.max(k, .6), ink }) );
/* ligne de fanions : corde + triangles */
function fanions(x0, y0, x1, y1, fl, n, cols, o) {
  o = Object.assign({ w: 3.5, ink: INK, h: 34 }, o);
  const P = t => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + fl * 4 * t * (1 - t)];
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + fl * 2, C = cols.map(() => '');
  for (let i = 0; i < n; i++) {
    const a = P((i + .12) / n).map(Math.round), b = P((i + .88) / n).map(Math.round), k = o.h * (i % 3 === 1 ? 1.12 : 1);
    C[i % cols.length] += `M${a}L${b}L${Math.round((a[0] + b[0]) / 2 + 5)},${Math.round((a[1] + b[1]) / 2 + k)}Z`;
  }
  return `<g class="anim-fanion">` + A(C.join(''), o.ink, `stroke="${o.ink}" stroke-width="${o.w}"`) + C.map((d, i) => A(d, cols[i], `transform="translate(${-o.w * .2},${-o.w * .2})"`)).join('') + L(`M${x0},${y0}Q${f(cx)},${f(cy)} ${x1},${y1}`, o.w, o.ink) + '</g>';
}
const etincelle = (x, y, r, col) => A(`M${x},${y - r}Q${x + r * .12},${y - r * .12} ${x + r},${y}Q${x + r * .12},${y + r * .12} ${x},${y + r}Q${x - r * .12},${y + r * .12} ${x - r},${y}Q${x - r * .12},${y - r * .12} ${x},${y - r}Z`, col);
/* rayons de soleil dessinés comme des coins de papier */
const rayons = (x, y, r0, r1, n, col, dep) => { let d = ''; for (let i = 0; i < n; i++) { const a = (dep || 0) + i / n * Math.PI * 2, b = a + Math.PI / n * (i % 2 ? .7 : 1.05); d += `M${f(x + Math.cos(a) * r0)},${f(y + Math.sin(a) * r0)}L${f(x + Math.cos(a) * r1)},${f(y + Math.sin(a) * r1)}L${f(x + Math.cos(b) * r1)},${f(y + Math.sin(b) * r1)}L${f(x + Math.cos(b) * r0)},${f(y + Math.sin(b) * r0)}Z`; } return A(d, col); };

/* ───────── Emblèmes (dessinés dans un carré de ±44 autour de 0,0) ───────── */
const EMBLEMES = [{ nom: 'Étoile de mer' }, { nom: 'Porte-voix' }, { nom: 'Macareux' }, { nom: 'Vague' }, { nom: 'Ancre-cœur' }, { nom: 'Éclair' }, { nom: 'Boussole' }, { nom: 'Plume' }, { nom: 'Chat borgne' }, { nom: 'Tentacule' }];
const FONDS = [{ nom: 'Encre', couleur: '#2b2740' }, { nom: 'Corail', couleur: '#ff5a45' }, { nom: 'Turquoise', couleur: '#19b5b0' }, { nom: 'Soleil', couleur: '#ffc531' }, { nom: 'Prune', couleur: '#6b3fa0' }, { nom: 'Feuille', couleur: '#5fb548' }, { nom: 'Grand large', couleur: '#0d4a73' }, { nom: 'Papier', couleur: '#fff6e0' }];

function emblemeSVG(i, w) {
  w = w || 5;
  switch (((i | 0) + 10) % 10) {
    case 0: { // étoile de mer qui cligne
      const p = [];
      for (let k = 0; k < 5; k++) { const a = -1.5 + k * 1.2566, b = a + .628; p.push(Math.cos(a - .13) * 42, Math.sin(a - .13) * 42, Math.cos(a + .13) * 42, Math.sin(a + .13) * 42, Math.cos(b) * 19, Math.sin(b) * 19); }
      return S(courbe(p, 1), '#ff8a5c', { w, omb: '#e2503f', od: [5, 6], in: A(cercle(-1, -28, 3) + cercle(27, -7, 3) + cercle(-28, -4, 3) + cercle(-17, 26, 3) + cercle(19, 24, 3) + cercle(9, -23, 2) + cercle(-20, 2, 2), '#fff0c9') }) +
        A(cercle(-9, -3, 4.2, 6), INK) + A(cercle(-10.5, -5, 1.6), '#fff') + L('M5,-2Q10,-8 15,-3', 4) + S('M-9,7Q3,11 12,5Q10,19 1,18Q-7,17 -9,7Z', '#8e2440', { w: 3 });
    }
    case 1: // porte-voix qui claironne
      return S('M-36,14L-43,-4L-30,-10L-24,8Z', '#b9772a', { w }) + S('M-20,10Q-16,28 -6,30L4,24Q-4,20 -6,6Z', '#b9772a', { w }) +
        S('M-32,-9L10,-36L26,14L-25,9Z', '#ffc531', { w, omb: '#e08f23', od: [2, 10] }) + S('M10,-36C22,-40 38,12 26,14C16,16 0,-32 10,-36Z', '#8a4a1f', { w }) + T([-22, -9, -6, -18, 6, -27], 5, '#fff6e0') +
        L('M30,-32L38,-40M36,-18L46,-21M37,-3L45,0', 6, INK) + L('M30,-32L38,-40M36,-18L46,-21M37,-3L45,0', 2.6, '#fff6e0');
    case 2: // macareux de profil, sourcil fier
      return S('M-30,42C-40,8 -34,-36 -2,-38C16,-39 26,-28 26,-14L18,16Q14,30 22,42Z', '#2b2740', { w }) +
        S('M4,-26C-14,-26 -20,-8 -12,6C-4,16 12,14 18,8L22,-18Q16,-26 4,-26Z', '#fff6e0', { w: w * .6 }) +
        S('M18,-24C34,-26 46,-10 44,8C36,6 26,10 18,12Q12,-6 18,-24Z', '#ff8a2b', { w, in: A('M10,-30L25,-30Q19,-8 26,20L10,20Z', '#4a6fb0') + A('M25,-30Q19,-8 26,20L30,20Q24,-6 30,-30Z', '#ffd75e') }) +
        L('M20,3Q32,-2 43,6', 3) + A(cercle(3, -8, 5, 6), INK) + A(cercle(1.4, -10, 2), '#fff') + T([-9, -20, 2, -20, 11, -14], 6) + S('M-32,30Q-6,40 18,26L22,42H-31Z', '#ff5a45', { w });
    case 3: // vague qui s'enroule
      return S('M-44,30C-40,-14 -14,-40 14,-38C34,-37 44,-20 40,-6C36,6 20,6 16,-4C28,-2 28,-18 14,-18C-4,-18 -4,10 14,18C26,23 38,20 44,16L42,34Q0,44 -44,30Z', '#33c6d8', { w, omb: '#1887b5', od: [-4, -10], in: L('M-34,26C-30,0 -14,-24 8,-28M-22,30C-22,14 -18,-2 -10,-10', 4, '#d6fbff') }) +
        S(cercle(-24, -30, 5), '#fff', { w: w * .7 }) + S(cercle(-37, -16, 3.5), '#fff', { w: w * .7 }) + T([2, -36, 22, -38, 36, -28, 40, -14], 7, '#fff');
    case 4: // ancre dont les bras forment un cœur
      return S('M0,42C-26,26 -43,8 -41,-14C-39,-38 -8,-40 0,-18C8,-40 39,-38 41,-14C43,8 26,26 0,42Z', '#ff5a45', { w, omb: '#c9304a', od: [6, 5] }) + L('M-31,-14Q-30,-25 -20,-26', 5, '#ffc2b0') +
        cable('M0,-14V22M-10,-7H10M-19,6C-17,24 -6,26 0,26C6,26 17,24 19,6', 6.5, '#fff6e0', INK, w * 1.5) + S('M-19,-4L-10,9L-26,10ZM19,-4L26,10L10,9Z', '#fff6e0', { w: w * .7 }) + cable(cercle(0, -20, 5.5), 4.5, '#fff6e0', INK, w * 1.4) + L('M0,-12V22', 6.5, '#fff6e0');
    case 5:
      return S('M12,-44L-26,4L-6,6L-18,44L28,-10L6,-10L26,-42Z', '#ffd83d', { w: w * 1.2, omb: '#f29a1f', od: [5, 3] }) + T([8, -36, -4, -20, -14, -4], 5, '#fffbe0');
    case 6: // boussole
      return S(cercle(0, 0, 41), '#e8a838', { w, omb: '#b9702a', od: [4, 5] }) + S(cercle(0, 0, 31), '#fff6e0', { w: w * .7 }) + L('M0,-28V-23M0,28V23M-28,0H-23M28,0H23', 4) + G('rotate(28)', S('M0,-27L8,0L-8,0Z', '#ff5a45', { w: w * .7 }) + S('M0,27L8,0L-8,0Z', '#3d6fb5', { w: w * .7 })) + A(cercle(0, 0, 3.4), INK);
    case 7: // plume
      return G('rotate(32)', S('M0,-46C20,-30 24,2 12,20L15,8L6,24L-6,24L-9,14L-12,18C-24,-4 -18,-32 0,-46Z', '#8fe0d4', { w, omb: '#2f9ea6', od: [9, 2], in: L('M0,-6L15,-16M0,8L16,-2M0,-4L-13,-12M0,10L-14,2', 2.4, '#1d6f80') }) + T([0, -36, 1, 0, -2, 46], 6) + S('M-22,-12L-10,-8L-19,-2Z', '#2b2740', { w: 0 }));
    case 8: // chat borgne, oreille croquée
      return S('M-38,-40C-28,-38 -20,-32 -15,-27Q0,-32 14,-27C20,-34 26,-38 32,-41L33,-31L39,-34C40,-20 41,-8 39,4C36,26 18,38 0,38S-38,26 -40,4C-41,-12 -41,-26 -38,-40Z', '#f08a3c', { w, omb: '#c65a28', od: [6, 6], in: A('M-8,-34L-3,-14L0,-32L3,-14L9,-34ZM-44,4L-26,8L-44,12ZM-42,16L-26,16L-38,24ZM44,4L26,8L44,12ZM42,16L26,16L38,24Z', '#a8431f') }) +
        L('M-40,-14Q0,-24 39,2', 5) + S('M6,-14Q18,-18 29,-9Q30,8 17,9Q6,6 6,-14Z', '#2b2740', { w: w * .6 }) + S('M-27,-6Q-17,-15 -6,-5Q-14,7 -27,-6Z', '#eaff7a', { w: w * .7 }) + A(cercle(-15, -4, 2.6, 5), INK) + T([-29, -13, -17, -16, -4, -9], 6) + S('M-6,9H6L0,16Z', '#ff9fae', { w: 3 }) + L('M0,16V20Q-6,28 -14,22M0,20Q6,28 15,20', 3.5) + A('M8,24L14,22L12,32Z', '#fff', `stroke="${INK}" stroke-width="2"`);
    default: { // tentacule enroulé
      return S('M-34,42C-36,8 -30,-26 0,-38C26,-46 44,-26 38,-6C33,12 10,14 4,0C0,-12 14,-20 20,-10C26,-20 14,-28 4,-22C-10,-13 0,18 8,42Z', '#9a5fd0', { w, omb: '#6b3fa0', od: [-6, -3] }) +
        boucle(6, k => { const p = [[-6, 34, 6], [-13, 18, 5.6], [-15, 2, 5], [-10, -13, 4.4], [2, -25, 3.8], [17, -27, 3.2]][k]; return S(cercle(p[0], p[1], p[2]), '#ffc7dd', { w: w * .55 }); }) + T([-29, 30, -27, 0, -14, -24], 4.5, '#d7b4f5');
    }
  }
}

/* étoffe au vent : coin haut-gauche 0,0 ; largeur w, hauteur h */
function etoffe(p, w, h, ep, sans) {
  const fo = FONDS[((((p && p.fond) | 0) % 8) + 8) % 8].couleur, em = p ? (p.embleme !== undefined ? p.embleme : p['emblème']) | 0 : 0;
  const d = `M0,0C${f(w * .22)},${f(-h * .16)} ${f(w * .42)},${f(h * .16)} ${f(w * .66)},${f(h * .03)}S${f(w * .92)},${f(-h * .05)} ${w},${f(h * .06)}L${f(w * .9)},${f(h * .34)}L${f(w * .99)},${f(h * .52)}L${f(w * .88)},${f(h * .7)}L${f(w * .97)},${f(h * 1.04)}C${f(w * .8)},${f(h * .9)} ${f(w * .74)},${f(h * 1.02)} ${f(w * .62)},${f(h * 1.04)}S${f(w * .25)},${f(h * .88)} 0,${h}Z`;
  const s = mix(fo, INK, .28);
  return S(d, fo, { w: ep, in: A(`M${f(w * .7)},${-h}C${f(w * .62)},${f(h * .3)} ${f(w * .82)},${f(h * .6)} ${f(w * .7)},${2 * h}H${f(w * .8)}C${f(w * .92)},${f(h * .6)} ${f(w * .74)},${f(h * .3)} ${f(w * .82)},${-h}Z`, s) + A(`M${f(w * .04)},${-h}C${f(w * .16)},${f(h * .3)} ${f(w * .03)},${f(h * .6)} ${f(w * .1)},${2 * h}H0V${-h}Z`, s) }) + (sans ? '' : G(`translate(${f(w * .43)},${f(h * .53)}) scale(${Math.round(h / 1.04) / 100})`, emblemeSVG(em, Math.max(5, ep * 1.1))));
}
function pavillon(p) {
  return svg('0 0 160 120', 'pavillon', S('M9,8Q14,60 11,118H19Q20,60 17,8Z', '#a8683a', { w: 4 }) + S(cercle(13, 7, 5.5), '#ffc531', { w: 4 }) + G('translate(19,16)', etoffe(p, 132, 88, 5), 'anim-fanion drapeau') + L('M13,24H20M13,98H20', 4));
}

/* ───────── Le Marmalade ───────── */
const VOILES = [{ nom: 'Crème rapiécée', couleur: '#fff0cf' }, { nom: 'Corail', couleur: '#ff7a5e' }, { nom: 'Turquoise', couleur: '#4fcdc4' }, { nom: 'Citron', couleur: '#ffd95a' }, { nom: 'Myrtille', couleur: '#9a78d6' }, { nom: 'Menthe rayée', couleur: '#bff0c4' }];
const COQUES = [{ nom: 'Marmelade', couleur: '#ff8a2b' }, { nom: 'Framboise', couleur: '#e8486e' }, { nom: 'Lagon', couleur: '#1fa9b8' }, { nom: 'Prune', couleur: '#8250bd' }, { nom: 'Pistache', couleur: '#79bd4f' }, { nom: 'Nuit', couleur: '#33568f' }];

function marmalade(o) {
  o = o || {};
  const iv = ((o.voile | 0) + 6) % 6, ic = ((o.coque | 0) + 6) % 6, V = VOILES[iv].couleur, C = COQUES[ic].couleur;
  const Vo = mix(V, '#7a4a8a', .34), Co = mix(C, '#4a1238', .42), Cl = mix(C, '#fff2c0', .5), bois = '#b9743f', boisO = '#7d4526', w = 5;
  let s = '';
  /* mât tordu, nid-de-pie en tasse à thé */
  s += L('M150,60L62,122M152,60L272,132', 2.4) ;
  s += S('M143,190C150,150 139,110 147,70C149,50 145,30 147,10H155C156,40 158,60 156,84C152,120 163,150 160,190Z', bois, { w, omb: boisO, od: [4, 0] });
  s += G('translate(152,6)', etoffe(o.pavillon || { embleme: 2, fond: 0 }, 66, 40, 3.8), 'anim-fanion drapeau');
  /* grand-voile gonflée, rapiécée */
  const voile = 'M93,58C120,50 170,42 203,46C221,66 224,98 208,126C196,120 184,127 172,130C150,137 122,132 101,139C113,112 111,82 93,58Z';
  let dv = '';
  if (iv === 5) dv += A('M114,40C133,70 133,110 120,150H138C151,110 151,70 134,40ZM156,40C172,70 172,110 160,150H178C190,110 190,70 176,40ZM196,40C211,70 211,110 200,150H224V40Z', '#4fb98a');
  if (iv === 1) dv += A('M90,84Q160,70 222,82V98Q160,86 90,102Z', '#fff0cf');
  dv += A('M200,40C214,70 214,100 200,136H232V40ZM93,124C130,118 180,122 215,110V150H90Z', Vo, iv === 5 ? 'opacity=".8"' : '');
  dv += hachures(196, 60, 9, 1, 8, 24, -5, 3, mix(V, INK, .6)) + L('M128,54C140,80 139,108 128,134M170,46C182,74 181,102 172,130', 2, mix(V, INK, .45));
  s += S(voile, V, { w: w + .6, in: dv });
  /* pièces cousues */
  s += G('rotate(-9 122 80)', S('M112,70L134,68L136,88L114,90Z', iv === 1 ? '#4fcdc4' : '#ff7a5e', { w: 2.6, in: A(cercle(118, 75, 2.4) + cercle(127, 75, 2.4) + cercle(118, 84, 2.4) + cercle(127, 84, 2.4), '#fff6e0') })) + L('M110,75H114M110,83H115M133,73H138M134,82H139M118,66V71M127,65V70M120,87V92M129,87V91', 1.8);
  s += S('M178,102L197,98L200,114L182,119Z', '#6fb9e0', { w: 2.6 }) + L('M175,107L181,106M178,115L183,114M196,103L202,102M185,98L186,103M191,97L192,102', 1.8);
  /* la tranche d'orange cousue au centre */
  s += S(cercle(158, 88, 18), '#ff9a2e', { w: 3.4 }) + A(cercle(157.5, 87.5, 14.5), '#fff0c4') + boucle(7, k => { const a = k * .8976 + .2, r = 12.4; return A(`M${f(157.5 + Math.cos(a + .45) * 2.4)},${f(87.5 + Math.sin(a + .45) * 2.4)}L${f(157.5 + Math.cos(a + .1) * r)},${f(87.5 + Math.sin(a + .1) * r)}Q${f(157.5 + Math.cos(a + .45) * r * 1.18)},${f(87.5 + Math.sin(a + .45) * r * 1.18)} ${f(157.5 + Math.cos(a + .8) * r)},${f(87.5 + Math.sin(a + .8) * r)}Z`, '#ff8420'); });
  /* vergue */
  s += S('M84,60C120,44 170,34 210,42L209,49C170,43 122,53 87,67Z', bois, { w: 4 }) + L('M106,53L108,60M140,46L142,54M182,42L183,49', 3.4, PAPIER);
  /* écoutes */
  s += L('M101,139Q104,150 96,160M208,126Q214,150 206,168', 2.4);
  /* tasse-vigie */
  s += G('translate(-34,1) rotate(-8 150 36)', L('M136,27Q124,25 126,33Q128,40 139,38', 6.4) + L('M136,27Q124,25 126,33Q128,40 139,38', 2.6, PAPIER) + S('M134,21H168Q167,44 158,48H144Q135,44 134,21Z', PAPIER, { w: 4, omb: '#d8c7c0', in: A('M130,28H172V34H130Z', '#19b5b0') }));

  /* cabine-bocal de marmelade, posée de guingois sur la poupe */
  s += G('rotate(-7 76 150)',
    S('M94,86V66H106V88Z', '#5b5876', { w: 4 }) + S('M90,60H110V69H90Z', '#7a7796', { w: 4 }) +
    S('M45,104Q42,99 50,99H102Q110,99 107,104C116,118 116,160 108,176H44C36,160 36,118 45,104Z', '#ffa62b', { w: w + .6, omb: '#e0641c', od: [9, 4], in: A(cercle(56, 168, 8) + cercle(96, 122, 6) + cercle(100, 166, 5) + cercle(47, 128, 4), '#ffc85a') + L('M46,152Q54,146 60,153M90,140Q97,134 101,141', 4, '#d9541a') + L('M47,116Q43,138 47,156', 6, '#fff0b8') }) +
    /* étiquette-hublot */
    S('M56,118Q77,110 98,118V156Q77,164 56,156Z', PAPIER, { w: 3.4, omb: '#e9cfa0' }) + S(cercle(77, 137, 12), '#fff3a0', { w: 4, in: A('M62,137H92V152H62Z', '#ffd24a') }) + L('M77,125V149M65,137H89', 2.6) +
    /* couvercle à carreaux */
    S('M38,100C40,82 50,74 76,73C102,74 112,82 114,100L106,96L99,103L91,97L84,104L76,98L68,104L61,97L53,103L46,96Z', '#fff6e0', { w: w, in: A('M30,78H120V84H30ZM30,92H120V98H30ZM46,60H53V110H46ZM60,60H67V110H60ZM74,60H81V110H74ZM88,60H95V110H88ZM102,60H109V110H102Z', '#ff5a45', 'opacity=".72"') }) + L('M45,97Q76,90 107,97', 3, '#19b5b0'));
  /* fumée de cheminée (petite marmelade en route) */
  s += G('', S('M88,52C80,50 80,40 89,40C90,32 102,32 103,40C111,41 110,51 102,52Z', '#fff', { w: 3 }) + S(cercle(76, 34, 5.4), '#fff', { w: 2.8 }), 'anim-nuage');

  /* coque ventrue, étrave relevée */
  const coque = 'M22,146C36,166 58,177 92,182C136,188 186,188 222,176C244,168 258,158 270,142C274,150 276,158 274,168C268,204 248,236 222,252H98C62,236 30,194 22,146Z';
  let dc = A('M10,150C40,190 100,204 150,204S260,190 290,150V130H10Z', Cl) + A('M10,158C40,196 100,210 150,210S260,196 290,158V260H10Z', C) + A('M286,150C262,200 220,226 160,228S70,222 34,186L60,262H280Z', Co);
  const tr = trame(mix(C, INK, .75), 6, 1.5);
  dc += A('M286,150C262,200 220,226 160,228S110,226 84,216L60,262H280Z', tr.url);
  dc += L('M30,176C70,216 110,220 152,220S246,206 270,172M52,214C90,236 120,236 152,236S220,232 250,208', 2.6, mix(C, INK, .7)) + L('M96,206V219M176,205V219M130,221V236M214,196V212M206,214V232', 2.4, mix(C, INK, .7));
  s += tr.def + S(coque, C, { w: w + 1.6, in: dc });
  /* planches de secours clouées */
  s += S('M92,204L132,199L134,214L94,220Z', '#e9c07a', { w: 3 }) + A(cercle(98, 211, 1.8) + cercle(128, 207, 1.8), INK) + S('M196,214L224,200L231,213L203,228Z', '#c9d6dc', { w: 3 }) + A(cercle(202, 216, 1.7) + cercle(222, 206, 1.7) + cercle(206, 222, 1.7) + cercle(226, 212, 1.7), INK);
  s += S('M150,224L166,221L168,235L152,238Z', '#4fcdc4', { w: 2.6 });
  /* hublots */
  s += boucle(3, k => { const x = [66, 152, 184][k], y = [199, 205, 202][k]; return S(cercle(x, y, 8.6), '#e8a838', { w: 3.6 }) + S(cercle(x, y, 4.6), '#fff3a0', { w: 2.4 }); });
  /* lisse et bastingage */
  s += S('M18,142C40,164 66,172 96,176C140,181 184,181 218,170C240,163 254,152 266,136L273,142C262,162 244,172 222,179C186,190 136,190 92,184C58,178 32,168 15,150Z', bois, { w: 4.4, omb: boisO, od: [0, 5] });
  /* bouée + ancre-théière */
  s += cable(cercle(112, 196, 10), 7, '#fff6e0', INK, 5) + L('M104,190L107,193M117,201L120,204M117,191L120,188M107,199L104,202', 6.4, '#ff5a45') + L('M112,184V178', 2.6);

  /* porte-voix géant en laiton sur son affût */
  s += S('M190,176L198,150H214L220,172Z', '#7a7796', { w: 4 });
  s += S('M172,166L166,150L180,142L188,157Z', '#8a4a1f', { w: 4 });
  s += S('M178,143C200,136 218,118 230,84L268,130C240,132 210,142 188,158Z', '#ffc531', { w: w + .4, omb: '#dd8a22', od: [-1, 9], in: A('M196,130L206,150L212,148L202,125ZM208,118L224,144L228,142L213,111Z', '#b9672a') }) + T([188, 144, 208, 132, 224, 112], 5, '#fff6d0');
  s += G('rotate(-39.6 249 107)', S(cercle(249, 107, 13, 32), '#ffd75e', { w: w + .4 }) + S(cercle(251, 107, 8.6, 25), '#7d3a1d', { w: 3, in: A(cercle(247, 100, 8, 22), '#5a2417') }));
  s += S(cercle(206, 152, 5), '#ff5a45', { w: 3 });

  /* figure de proue : le macareux fier */
  s += S('M264,196C250,186 246,164 254,146C262,132 280,130 290,140C298,152 296,166 286,176C282,186 274,192 264,196Z', '#2b2740', { w }) + S('M272,184C284,180 293,166 290,154L280,152C276,164 272,174 272,184Z', '#fff6e0', { w: 2.6 });
  s += S('M262,184C246,184 228,176 218,162C232,168 236,164 242,158C250,156 262,162 268,170Z', '#3a3556', { w: 4, in: L('M232,170Q246,170 254,166M244,178Q254,178 260,172', 2.4, '#6a638f') });
  s += S('M262,138C258,120 268,106 284,106C298,106 304,116 303,126L298,144C286,154 268,150 262,138Z', '#2b2740', { w });
  s += S('M285,113C274,113 270,124 274,134C280,142 292,142 297,138L301,120Q296,113 285,113Z', '#fff6e0', { w: 2.8 });
  s += S('M296,112C308,110 319,122 317,140C311,137 304,141 297,143Q292,128 296,112Z', '#ff8a2b', { w: 4, in: A('M288,106H301Q297,126 303,150H288Z', '#4a6fb0') + A('M301,106Q297,126 303,150H306.500Q301,126 305,106Z', '#ffd75e') }) + L('M298,132Q308,130 317,138', 2.4);
  s += A(cercle(287, 125, 3.6, 4.6), INK) + A(cercle(285.800, 123.500, 1.4), '#fff') + T([276, 117, 285, 115, 294, 121], 5);
  s += S('M256,146Q276,158 300,146L300,154Q278,168 254,155Z', '#ff5a45', { w: 3.4, in: A('M264,140L270,170H276L271,140ZM282,140L286,170H292L289,140Z', '#fff6e0') });
  return s;
}
function bateau(o) {
  const ec = '#ffffff';
  return svg('0 0 320 280', 'bateau', '<g class="anim-flotte">' + marmalade(o) + '</g>' +
    S('M8,262C20,240 34,250 44,246C58,238 70,252 84,247C104,240 120,254 140,247C160,240 176,254 196,247C214,240 226,246 238,236C252,226 266,228 272,238C262,238 262,248 274,248C288,246 300,252 312,264C300,276 270,270 250,274C200,281 100,280 60,274C40,270 16,278 8,262Z', '#2fb3cf', { w: 4.6, omb: '#1679a8', od: [-2, -9] }) +
    T([22, 256, 60, 250, 90, 257, 124, 254], 5, ec) + T([150, 260, 190, 254, 226, 258, 262, 247], 6, ec));
}

/* ───────── Navires de la Compagnie du Silence (vers la gauche) ───────── */
const ZONE_VOILE = { x: 58, y: 48, w: 156, h: 92 };
function navireEnnemi(n) {
  n = ((n | 0) % 3 + 3) % 3;
  const c = ['#8d93ad', '#5d6b8c', '#e9e6ee'][n], co = ['#5d6383', '#3b4666', '#b3aec6'][n], acc = ['#ff5a45', '#ffc531', '#6b3fa0'][n], vo = '#fffdf6', w = 5;
  let s = L('M136,20L20,150M136,20L246,152', 2.4);
  s += S('M129,176V14H141V176Z', '#8a5a46', { w, omb: '#5e3830', od: [4, 0] });
  /* flamme au bouchon barré */
  s += G('translate(135,8)', S('M0,0C-14,-7 -26,8 -46,1L-40,12L-48,24C-28,28 -14,16 0,24Z', acc, { w: 4 }) + S('M-27,6H-15L-17,18H-25Z', '#e0b27a', { w: 2.4 }) + L('M-31,18L-12,5', 3, INK), 'anim-fanion drapeau');
  /* grande voile vide */
  s += S('M46,40C90,34 180,34 226,40C232,70 230,116 220,150C180,144 92,144 52,150C36,120 34,76 46,40Z', vo, { w: w + 1, in: A('M224,30C228,70 226,120 214,156H240V30ZM40,143C90,136 180,136 226,143V160H40Z', '#d9d4e6') });
  s += S('M36,34C90,26 180,26 236,34L235,43C180,36 92,36 37,43Z', '#8a5a46', { w: 4 }) + L('M60,31V41M100,28V38M172,28V38M212,31V41', 3.4, '#f0dcc0');
  s += L('M52,150Q58,166 50,176M220,150Q216,164 224,176', 2.4);
  if (n === 0) { /* patrouilleur-bouteille : la coque est une grosse bouteille bouchée couchée */
    s += S('M50,166L22,170V198L50,204Z', '#7fb8a8', { w }) + S('M22,166L4,164Q-1,184 4,206L22,202Z', '#e0a868', { w, omb: '#b0743f' }) +
      S('M46,164C60,152 76,156 92,156H214C240,156 252,170 250,194C248,214 236,226 214,226H92C74,226 56,224 46,206Z', '#8fd0bd', { w: w + 1, omb: '#4c9388', od: [4, 14], in: A('M60,200H260V230H60Z', '#5b8fae', 'opacity=".6"') + T([70, 170, 120, 165, 200, 166], 7, '#eafff6') }) +
      mots('SHH', 150, 176, 28, 5, PAPIER, INK, 5) + boucle(3, k => S(cercle(88 + k * 62 + (k === 1 ? 200 : 0), 200, 7), '#2b2740', { w: 3 }));
  } else if (n === 1) { /* fer à repasser : étrave massive et canons-bouchons */
    s += S('M10,152C30,166 60,170 92,170H244L252,152L258,156C258,190 246,214 230,230H70C44,214 22,190 10,152Z', c, { w: w + 1, omb: co, od: [6, 16], in: L('M20,184H260M40,206H250', 2.6, INK) }) +
      boucle(3, k => S(boite(74 + k * 50, 180, 24, 20), acc, { w: 3.4 }) + S(cercle(84 + k * 50, 191, 7), '#2b2740', { w: 2 }) + S(`M${70 + k * 50},185L${56 + k * 50},182V201L${70 + k * 50},198Z`, '#e0a868', { w: 3 })) +
      A(boucle(9, k => cercle(40 + k * 24, 176, 2)), INK) + S('M230,152V128H250V152Z', c, { w: 4, omb: co }) + S('M225,120H254V130H225Z', acc, { w: 4 });
  } else { /* corvette porcelaine : proue-cygne sans bec, dorures violettes */
    s += S('M30,176C14,160 10,130 24,116C34,106 50,114 46,128C40,126 36,132 40,144C46,160 70,170 100,170H236C250,166 252,150 246,140C264,150 262,184 248,206C240,222 226,230 210,230H86C56,226 40,204 30,176Z', c, { w: w + 1, omb: co, od: [6, 14], in: A('M20,186Q120,204 262,180V190Q120,216 20,196Z', acc) }) + L('M26,124Q31,121 35,126', 3) + boucle(4, k => S(`M${88 + k * 38},206Q${97 + k * 38},192 ${106 + k * 38},206V216H${88 + k * 38}Z`, '#2b2740', { w: 3 }));
  }
  s = `<g class="anim-flotte">${s}</g>` + S('M2,228C14,214 26,224 40,220C58,212 72,226 92,220C112,212 128,226 148,220C168,212 184,226 204,220C222,212 240,222 256,230C240,240 190,238 130,239S20,240 2,228Z', '#2a86b0', { w: 4, omb: '#155a86', od: [-2, -7] }) + T([20, 228, 60, 223, 100, 229], 5, '#fff') + T([150, 229, 190, 224, 236, 230], 5, '#fff');
  return svg('0 0 260 240', 'navire', s);
}

/* ───────── Pièces de décor réutilisées ───────── */
const f0 = n => Math.round(n), poly0 = p => poly(p.map(f0));
/* façade en perspective libre : q = [bas-gauche, bas-droite, haut-droite, haut-gauche] ; tout est placé en (u,v) dans ce quadrilatère */
function facade(q, o) {
  o = Object.assign({ c: '#fff0cf', cols: 2, rows: 2, w: 4, ink: INK, fen: '#2f6f94', cadre: '#fff6e0', g: 1, prof: 0, haut: .92, bas: .1 }, o);
  const al = alea(o.g * 7919), P = (u, v) => { const a = q[0] + (q[2] - q[0]) * u, b = q[1] + (q[3] - q[1]) * u, c = q[6] + (q[4] - q[6]) * u, d = q[7] + (q[5] - q[7]) * u; return [a + (c - a) * v, b + (d - b) * v]; };
  const Q = (u0, v0, u1, v1) => poly0([].concat(P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)));
  const om = o.omb || mix(o.c, '#3a2a6a', .32);
  let s = '', d = '';
  if (o.prof) { /* mur de côté, dans l'ombre */
    const [px, py] = o.prof, a = px > 0 ? 2 : 0, b = px > 0 ? 4 : 6;
    s += S(poly([q[a], q[a + 1], q[a] + px, q[a + 1] + py, q[b] + px, q[b + 1] + py, q[b], q[b + 1]]), om, { w: o.w, ink: o.ink });
  }
  d += A(Q(.86, 0, 1, 1), om) + A(Q(0, .93, .86, 1), om);
  if (o.tr) d += A(Q(.6, 0, 1, 1), o.tr);
  if (o.colomb) d += L(o.colomb.map(k => { const a = P(k[0], k[1]), b = P(k[2], k[3]); return `M${f0(a[0])},${f0(a[1])}L${f0(b[0])},${f0(b[1])}`; }).join(''), o.w * 1.8, o.poutre || '#8a4b35');
  s += S(poly(q), o.c, { w: o.w, ink: o.ink }) + d;
  const W = 1 / o.cols, H = (o.haut - o.bas) / o.rows, fr = 1.0;
  let dV = '', dF = '', dJ = '', dR = '', dX = '', dB = '', dP = ['', '', ''], sp = '';
  for (let i = 0; i < o.cols; i++) for (let j = 0; j < o.rows; j++) {
    const u = (i + .5) * W, v = o.bas + (j + .5) * H, a = W * (o.volet ? .2 : .28), b = H * .3, k = al();
    if (o.porte !== undefined && j === 0 && i === o.porte) {
      sp += S(Q(u - W * .28, 0, u + W * .28, o.bas + H * .8), o.cporte || '#c94a3a', { w: o.w * .8, ink: o.ink }) + A(cercle(...P(u + W * .16, o.bas * .5 + H * .3), o.w * .7), '#ffd75e'); continue;
    }
    if (o.volet) dV += Q(u - a * 1.95, v - b, u - a, v + b) + Q(u + a, v - b, u + a * 1.95, v + b);
    const q0 = Q(u - a, v - b, u + a, v + b);
    if (k > .62) dJ += q0; else { dF += q0; dR += Q(u - a, v, u, v + b); }
    const m = P(u, v - b), n = P(u, v + b), r = P(u - a, v), t = P(u + a, v);
    dX += `M${f0(m[0])},${f0(m[1])}L${f0(n[0])},${f0(n[1])}M${f0(r[0])},${f0(r[1])}L${f0(t[0])},${f0(t[1])}`;
    if (o.fleurs && al() > .4) { dB += Q(u - a * 1.3, v - b * 1.5, u + a * 1.3, v - b); for (let z = 0; z < 4; z++) { const p = P(u - a + z * a * .66, v - b * .85); dP[(z + i) % 3] += cercle(f0(p[0]), f0(p[1]), o.w * 1.05); } }
  }
  const tw = `stroke="${o.ink}" stroke-width="${f(o.w * .75)}"`;
  if (dV) s += A(dV, o.volet, tw);
  if (dF) s += A(dF, o.fen, tw) + A(dR, mix(o.fen, '#ffffff', .4));
  if (dJ) s += A(dJ, '#ffe27a', tw);
  s += L(dX, f(o.w * .5), o.cadre) + sp;
  if (dB) s += A(dB, '#b9743f', tw) + dP.map((d, i) => d ? A(d, ['#ff5a45', '#ffd75e', '#ff8fb0'][i], tw) : '').join('');
  if (o.socle) s = S(poly([q[0] - 8, q[1] - 3, q[2] + 8 + (o.prof ? o.prof[0] : 0), q[3] - 3, q[2] + 14 + (o.prof ? o.prof[0] : 0), q[3] + o.socle, q[0] - 14, q[1] + o.socle]), o.csocle || '#c9b9a6', { w: o.w, ink: o.ink }) + L(`M${q[0]},${q[1] + 14}h16M${q[0] + 30},${q[1] + 26}h18M${q[2] - 30},${q[3] + 14}h14`, o.w * .6, o.ink) + s;
  if (o.toit) {
    const T0 = P(-.1, 1), T1 = P(1.1, 1), h = o.toit.h, m = P(o.toit.a || .5, 1), dir = [m[0] - P(.5, 0)[0], m[1] - P(.5, 0)[1]], l = Math.hypot(...dir) || 1, ax = m[0] + dir[0] / l * h, ay = m[1] + dir[1] / l * h;
    const b = o.toit.plat || 0, p0 = [ax + (T0[0] - ax) * b, ay + (T0[1] - ay) * b * .1], p1 = [ax + (T1[0] - ax) * b, ay + (T1[1] - ay) * b * .1];
    if (o.toit.chem) { const c = [m[0] + (T1[0] - m[0]) * .45, m[1] + (ay - m[1]) * .35]; s += S(boite(c[0] - h * .12, c[1] - h * .55, h * .24, h * .7), '#a45a48', { w: o.w * .8, ink: o.ink }) + S(boite(c[0] - h * .17, c[1] - h * .64, h * .34, h * .13), '#e9c07a', { w: o.w * .7, ink: o.ink }); }
    let t = '';
    const n = o.toit.n || 3;
    for (let i = 1; i <= n; i++) { const k = i / (n + .4), a = [p0[0] + (T0[0] - p0[0]) * k, p0[1] + (T0[1] - p0[1]) * k], c = [p1[0] + (T1[0] - p1[0]) * k, p1[1] + (T1[1] - p1[1]) * k], z = Math.max(2, Math.round(Math.hypot(c[0] - a[0], c[1] - a[1]) / (h * .34)));
      let dd = `M${f0(a[0])},${f0(a[1])}`; for (let j = 1; j <= z; j++) dd += `Q${f0(a[0] + (c[0] - a[0]) * (j - .5) / z)},${f0(a[1] + (c[1] - a[1]) * (j - .5) / z + h * .17)} ${f0(a[0] + (c[0] - a[0]) * j / z)},${f0(a[1] + (c[1] - a[1]) * j / z)}`;
      t += L(dd, o.w * .5, mix(o.toit.c, o.ink, .55)); }
    s += S(poly0([].concat(T0, p0, p1, T1)), o.toit.c, { w: o.w, ink: o.ink }) + A(poly0([].concat(p1, [T1[0] - 1, T1[1] - 1], [T1[0] - (T1[0] - T0[0]) * .24, T1[1] - (T1[1] - T0[1]) * .24 - 1])), mix(o.toit.c, '#3a1a5a', .38)) + t;
  }
  return s;
}
/* sol en perspective, volontairement pâle : lignes fuyant vers (vx,vy) */
function sol(y0, c, cl, vx, vy, o) {
  o = Object.assign({ n: 15, r: 5, w: 3, bord: 0 }, o);
  let d = '', h = '';
  for (let i = 0; o.n && i <= o.n; i++) { const x = -500 + 2200 * i / o.n, t = (y0 - vy) / (910 - vy); d += `M${f(vx + (x - vx) * t)},${y0}L${f(x)},910`; }
  for (let i = 1; i <= o.r; i++) h += `M0,${f(y0 + (900 - y0) * Math.pow(i / (o.r + .6), 1.5))}H1200`;
  return A(`M0,${y0}H1200V910H0Z`, c) + (d ? L(d, o.w, cl) : '') + (o.r ? L(h, o.w, cl) : '');
}
const tonneau = (x, y, k, c) => G(`translate(${x},${y}) scale(${k})`, S('M-34,-92C-48,-60 -48,-32 -34,0H34C48,-32 48,-60 34,-92Z', c || '#b9743f', { w: 6, omb: '#7d4526', od: [16, 0], in: L('M-14,-92Q-20,-46 -14,0M14,-92Q20,-46 14,0', 3, '#5e3320') + A('M-50,-74H50V-62H-50ZM-50,-28H50V-16H-50Z', '#56536e') }) + S('M-34,-92Q0,-104 34,-92Q0,-80 -34,-92Z', '#d99a5b', { w: 5 }));
const caisse = (x, y, k, c, m) => G(`translate(${x},${y}) scale(${k})`, S('M40,-84L62,-100V-14L40,0Z', mix(c, INK, .4), { w: 5 }) + S('M-44,-84L-20,-100H62L40,-84Z', mix(c, '#ffffff', .35), { w: 5 }) + S('M-44,-84H40V0H-44Z', c, { w: 6, in: L('M-44,-56H40M-44,-28H40', 3, mix(c, INK, .5)) + (m || L('M-40,-80L36,-4', 9, mix(c, INK, .28))) }) + A(cercle(-37, -77, 2.5) + cercle(33, -77, 2.5) + cercle(-37, -7, 2.5) + cercle(33, -7, 2.5), INK));
/* goéland chapardeur, posé, regarde à droite (casquette facultative) */
const goeland = (x, y, k, cap, extra) => G(`translate(${x},${y}) scale(${k})`, L('M-8,-14V0M8,-14V0M-14,0H-2M2,0H14', 5, '#ff9a2e') + S('M-52,-34C-40,-30 -34,-44 -22,-52C-10,-60 0,-62 4,-78C8,-94 32,-94 34,-76C36,-58 30,-16 2,-12C-22,-10 -40,-18 -52,-34Z', '#fff', { w: 6, omb: '#c7d9e8', od: [5, 7] }) + S('M-56,-36C-40,-42 -18,-46 8,-40C0,-24 -24,-20 -56,-36Z', '#8fa6be', { w: 5 }) + S('M33,-80C46,-80 56,-74 58,-66L34,-66Z', '#ffb52e', { w: 5 }) + A(cercle(22, -78, 3.6), INK) + T([12, -88, 22, -87, 30, -82], 5) + (cap ? S('M4,-88C4,-106 34,-108 36,-90L48,-86L34,-84Z', cap, { w: 5 }) : '') + (extra || ''));
const palme = (x, y, l, a, c, ink, w) => { const r = a * Math.PI / 180, X = Math.cos(r), Y = Math.sin(r), pt = (t, n) => [x + X * l * t - Y * n, y + Y * l * t + X * n + l * .5 * t * t]; let p = [], q = []; for (let i = 0; i <= 6; i++) { const t = i / 6, e = Math.sin(Math.PI * Math.min(1, t * .9 + .1)) * l * .17; p.push(...pt(t, -e * .7)); if (i < 6) p.push(...pt(t + .09, -e * .25)); q.unshift(...(i ? pt(t - .07, e * .3) : pt(0, 0)), ...pt(t, e)); } return S(poly(p.concat(q)), c, { w: w || 4, ink: ink || INK, omb: mix(c, '#123a4a', .4), od: [0, l * .07], in: L('M' + pt(0, 0).map(f) + 'Q' + pt(.5, 0).map(f) + ' ' + pt(1, 0).map(f), (w || 4) * .6, ink || INK) }); };
const palmier = (x, y, h, pen, k, ink, w) => { const X = x + pen, Y = y - h, t = [x, y, x + pen * .2, y - h * .4, X, Y]; let c = ''; for (let i = 1; i < 8; i++) { const u = i / 8, cx = x + pen * u * u, cy = y - h * u, r = k * .1 * (1.15 - u * .5); c += `M${f(cx - r)},${f(cy)}Q${f(cx)},${f(cy + r * .7)} ${f(cx + r)},${f(cy - r * .3)}`; }
  const r = k * .11; return S(`M${f(x - r * 1.3)},${y}Q${f(x + pen * .1 - r)},${f(y - h * .5)} ${f(X - r * .6)},${f(Y)}H${f(X + r * .6)}Q${f(x + pen * .1 + r * 1.2)},${f(y - h * .5)} ${f(x + r * 1.3)},${y}Z`, '#c98a4e', { w: w || 4, ink: ink || INK, omb: '#8a5434', in: L(c, (w || 4) * .6, ink || INK) }) + [200, 160, 245, 25, -20, -65].map((a, i) => palme(X, Y, k * (i % 2 ? .95 : 1.1), a, i % 2 ? '#4fae58' : '#79c94f', ink, w)).join('') + S(cercle(X - r * .7, Y + r * .5, r * .75), '#8a5434', { w: w || 4, ink: ink || INK }) + S(cercle(X + r * .8, Y + r * .7, r * .7), '#a86a3e', { w: w || 4, ink: ink || INK }); };
/* haie de feuillage encrée d'un seul tenant ; l = [[x, bas, largeur]…] */
const buissons = (l, c, ink, w) => { let d = '', t = ''; l.forEach(([x, y, k]) => { d += lobes([x - k * .5, y, x - k * .52, y - k * .2, x - k * .3, y - k * .36, x - k * .02, y - k * .46, x + k * .26, y - k * .36, x + k * .5, y - k * .18, x + k * .5, y].map(f0), .58) + 'Z'; t += `M${f0(x - k * .22)},${f0(y - k * .2)}q${f0(k * .05)},${f0(-k * .08)} ${f0(k * .1)},0M${f0(x + k * .08)},${f0(y - k * .27)}q${f0(k * .05)},${f0(-k * .08)} ${f0(k * .1)},0`; });
  const m = l[0][2]; return S(d, c, { w: w || 4, ink: ink || INK, omb: mix(c, '#123a5a', .4), od: [m * .07, m * .08], in: L(t, (w || 4) * .7, ink || INK) }); };
/* banc de brume au pinceau : trois coups effilés et une volute */
const brume = (x, y, l, h, c, op) => `<g${op ? ` opacity="${op}"` : ''}>` + T([x, y + h * .5, x + l * .3, y + h * .34, x + l * .65, y + h * .6, x + l, y + h * .4], h, c) + T([x + l * .2, y + h * 1.05, x + l * .5, y + h * .95, x + l * .8, y + h * 1.1, x + l * 1.12, y + h * .98], h * .6, c) + T([x + l * .5, y + h * .2, x + l * .74, y - h * .1, x + l * .9, y - h * .5, x + l * .84, y - h * .85, x + l * .76, y - h * .6, x + l * .82, y - h * .4], h * .42, c) + '</g>';
const ciel = (bandes) => bandes.map((b, i) => i ? A(`M0,${b[1]}C200,${b[1] - 26} 360,${b[1] + 22} 600,${b[1]}S1000,${b[1] - 24} 1200,${b[1]}V910H0Z`, b[0]) : A('M0,0H1200V910H0Z', b[0])).join('');
/* ───────── Les scènes (1200×900 ; seuls x 392→808 se voient en portrait ; sol des personnages : y 720→880) ───────── */
const SC = {};

SC.titre = () => {
  const tr = degrade('#ff7a4a', 330, 0, 22, 8, .38), t2 = degrade('#0b3d63', 640, 900, 20, 9, .5), al = alea(5);
  let s = tr.def + t2.def;
  s += ciel([['#ff9c4d', 0], ['#ffb653', 210], ['#ffcf62', 340], ['#ffe58c', 450]]) + rayons(600, 470, 200, 1100, 18, '#ffe9a0', .1) + A('M0,0H1200V330H0Z', tr.url);
  s += A(cercle(600, 470, 262), '#fff3b8') + A(cercle(600, 470, 236), '#fffdf0');
  const n = { c: '#fff4e2', omb: '#ffb98c', ink: '#b5503f', w: 5 };
  s += G('', nuage([-60, 610, -30, 520, 40, 480, 60, 390, 150, 350, 235, 380, 262, 450, 330, 470, 350, 540, 430, 570, 470, 620], n) + nuage([760, 630, 790, 570, 860, 550, 880, 470, 960, 440, 990, 350, 1090, 330, 1150, 390, 1220, 400, 1270, 620], n), 'anim-nuage');
  s += nuage([300, 240, 330, 205, 385, 200, 410, 225, 450, 240], { ...n, w: 4, volutes: false, od: [6, 9] }) + nuage([800, 180, 835, 150, 880, 160, 905, 135, 960, 150, 1000, 185], { ...n, w: 4, volutes: false, od: [6, 9] }) + nuage([90, 150, 130, 115, 190, 125, 215, 105, 262, 130, 290, 155], { ...n, w: 4, volutes: false, od: [6, 9] });
  /* îles au loin */
  s += S('M40,640L70,560L96,580L120,500L150,560L190,545L240,640Z', '#f08a6a', { w: 4, ink: '#b5503f', omb: '#d9665c' }) + S('M960,650L1000,590L1030,600L1060,520L1072,470L1086,520L1120,590L1180,650Z', '#f08a6a', { w: 4, ink: '#b5503f', omb: '#d9665c' });
  /* mer du fond */
  s += A('M0,632C200,612 300,650 600,630S1000,612 1200,636V910H0Z', '#1f9fc2') + reflets(al, 16, 0, 1150, 645, 690, '#fff0b0', 6);
  /* la grande vague : deux griffes d'eau qui s'ouvrent devant l'étrave */
  const f1 = 'M720,860C760,720 800,640 850,560C900,470 990,420 1070,440C1130,456 1160,510 1136,556C1120,590 1070,590 1058,560C1050,536 1074,520 1090,534C1080,500 1030,496 1004,530C970,576 980,660 1060,720C1110,756 1160,770 1230,770V910H700Z';
  s += '<g transform="translate(-46,-198) scale(1.06,1.225)">' + S(f1, '#22b8cf', { w: 8, omb: '#0f7fae', od: [-14, -30], in: [0, 1, 2, 3, 4].map(i => T([770 + i * 34, 880, 812 + i * 34, 740, 880 + i * 28, 600 + i * 18, 960 + i * 20, 500 + i * 20], 15 - i, i % 2 ? '#7fe6ea' : '#0d6f9f')).join('') });
  s += S(lobes([842, 566, 870, 512, 912, 470, 960, 440, 1012, 424, 1066, 424, 1112, 440, 1146, 474, 1160, 516, 1150, 556], .62) + 'C1140,500 1090,462 1030,470C960,478 890,530 842,566Z', '#ffffff', { w: 7, omb: '#a8e6ee', od: [-4, -9] }) + '</g>';
  const f2 = 'M500,880C440,760 400,690 340,640C280,590 190,580 140,620C100,654 116,706 156,704C186,702 190,672 170,664C200,650 240,676 250,712C262,760 200,800 -20,790V910H500Z';
  s += S(f2, '#22b8cf', { w: 8, omb: '#0f7fae', od: [16, -26], in: [0, 1, 2, 3].map(i => T([470 - i * 40, 890, 420 - i * 36, 770, 350 - i * 26, 690 + i * 6, 262 - i * 14, 640 + i * 10], 14 - i, i % 2 ? '#7fe6ea' : '#0d6f9f')).join('') });
  s += S(lobes([110, 660, 112, 622, 146, 592, 190, 574, 240, 570, 290, 584, 334, 614, 372, 654], .62) + 'C320,626 270,604 220,606C170,608 130,626 110,660Z', '#ffffff', { w: 7, omb: '#a8e6ee', od: [4, -8] });
  /* le Marmalade bondit */
  s += G('translate(600,565) rotate(-13) scale(1.4) translate(-168,-160)', G('', marmalade({ voile: 0, coque: 0, pavillon: { embleme: 1, fond: 1 } }), 'anim-flotte'));
  /* gerbe d'étrave et masse d'eau du premier plan */
  s += S('M-20,800C80,770 150,800 240,790C330,782 350,740 420,742C480,744 500,790 560,776C620,762 640,700 700,690C760,682 790,720 780,756C840,730 900,760 960,780C1040,806 1120,780 1230,800V920H-20Z', '#1598bd', { w: 8, omb: '#0d5f90', od: [0, -34] }) + A('M0,640H1200V910H0Z', t2.url);
  s += S(lobes([392, 772, 384, 734, 410, 704, 446, 700, 470, 722, 500, 716, 524, 740, 516, 770]) + 'C470,762 440,756 392,772Z', '#fff', { w: 6, omb: '#a8e6ee', od: [4, 8] });
  s += S(lobes([610, 776, 622, 736, 654, 722, 664, 680, 706, 652, 748, 656, 766, 690, 800, 692, 820, 724, 806, 760]) + 'C760,744 700,742 610,776Z', '#fff', { w: 7, omb: '#a8e6ee', od: [5, 9] });
  s += [[836, 640, 13], [790, 610, 9], [868, 690, 8], [752, 618, 6], [366, 676, 11], [402, 650, 7], [340, 712, 6], [1186, 600, 12], [1190, 640, 7], [84, 600, 10], [60, 640, 6], [812, 570, 6]].map(p => S(`M${p[0]},${p[1] - p[2] * 1.5}C${p[0] + p[2] * 1.3},${p[1]} ${p[0] + p[2]},${p[1] + p[2]} ${p[0]},${p[1] + p[2]}S${p[0] - p[2] * 1.3},${p[1]} ${p[0]},${p[1] - p[2] * 1.5}Z`, '#e8fdff', { w: 5 })).join('');
  s += G('', houle(850, 150, 20, '#1184ab', '#0a3f66', 5), 'anim-vague')+ T([80, 832, 200, 820, 320, 834, 420, 826], 9, '#d8fbff') + T([620, 812, 720, 798, 830, 812, 960, 826], 10, '#d8fbff') + T([980, 846, 1060, 838, 1150, 850], 7, '#d8fbff');
  s += mouette(330, 330, 1, '#8a3a3a') + mouette(420, 390, .6, '#8a3a3a') + mouette(884, 300, .8, '#8a3a3a');
  return s;
};

SC.hello = () => {
  const al = alea(11), tr = degrade('#1f9fc9', 330, 0, 20, 8, .5), th = trame('#2b2a55', 9, 2.4, .5), far = '#4f86a0';
  let s = tr.def + th.def + ciel([['#3cc3e4', 0], ['#77dcec', 250], ['#b9f0ea', 400], ['#fff2c2', 520]]) + rayons(600, 330, 60, 1100, 20, '#ffffff" opacity=".22', .05) + A('M0,0H1200V330H0Z', tr.url);
  s += G('', nuage([-80, 470, -50, 380, 10, 350, 20, 250, 110, 200, 210, 220, 240, 300, 310, 320, 330, 400, 420, 420, 460, 475], {}) + nuage([730, 470, 760, 420, 830, 400, 850, 320, 930, 290, 960, 190, 1060, 160, 1140, 200, 1160, 270, 1250, 290, 1290, 470], {}), 'anim-nuage');
  /* horizon, îlots, voiles */
  s += A('M0,560H1200V760H0Z', '#25b3c9') + reflets(al, 14, 300, 900, 570, 640, '#d9fbff', 4) + S('M330,562C350,530 380,536 400,520C430,500 450,540 480,562Z', '#7fc9b0', { w: 3, ink: far, omb: '#58a89a' }) + S('M740,562C760,540 800,548 830,530C850,520 880,545 900,562Z', '#7fc9b0', { w: 3, ink: far, omb: '#58a89a' });
  s += [[440, 588, .5, '#ff7a5e'], [776, 596, .6, '#ffd75e'], [488, 566, .3, '#fff']].map(b => G(`translate(${b[0]},${b[1]}) scale(${b[2]})`, S('M0,-70C24,-50 30,-26 26,-10H0Z', b[3], { w: 6, ink: '#2c5d78' }) + S('M-34,-6H40L28,14H-22Z', '#c9764a', { w: 6, ink: '#2c5d78' }))).join('');

  /* quartier de gauche : maisons empilées qui se penchent vers la rade */
  const mk = '#33506e', col = ['#ff8f6b', '#ffd36b', '#7fd6c4', '#ffb3bd', '#fff0cf', '#8fb7ea', '#f2a65a', '#c9a0e6'];
  const m = (q, c, o) => facade(q, Object.assign({ c, ink: mk, w: 3.4, socle: 46 }, o));
  s += S('M-20,720V330C60,310 90,350 160,350C230,356 260,420 320,440C370,470 420,560 452,720Z', '#74b86a', { w: 4, ink: mk, omb: '#4a9070', od: [20, 0] });
  s += m([10, 400, 90, 396, 96, 270, 22, 268], col[4], { g: 1, volet: '#6fb5d8', toit: { c: '#e8604a', h: 50, chem: 1 } }) + m([110, 420, 190, 418, 190, 320, 116, 318], col[5], { g: 2, toit: { c: '#5a5f9a', h: 46 } }) + m([212, 460, 282, 460, 282, 372, 216, 370], col[1], { g: 3, volet: '#e8604a', toit: { c: '#c85a4a', h: 40, chem: 1 } });
  s += m([-30, 560, 80, 552, 90, 392, -16, 384], col[0], { g: 4, rows: 2, volet: '#fff6e0', toit: { c: '#7d4a8a', h: 60 } }) + m([92, 566, 186, 562, 192, 430, 104, 426], col[6], { g: 5, volet: '#3f8f8a', fleurs: 1, toit: { c: '#fff0cf', h: 48, chem: 1 } }) + m([200, 580, 290, 580, 288, 462, 208, 458], col[3], { g: 6, volet: '#fff', toit: { c: '#3f8f9a', h: 50 } }) + m([304, 620, 372, 620, 368, 520, 306, 516], col[2], { g: 7, toit: { c: '#e8604a', h: 40 } });
  const bu = l => buissons(l.slice(0, 5), '#6fbb62', mk, 3.4) + buissons(l.slice(5), '#5fae5c', mk, 3.4);
  s += bu([[100, 610, 90], [196, 640, 80], [8, 622, 110], [292, 640, 90], [390, 664, 90], [300, 672, 130], [170, 676, 150], [40, 680, 170]]);
  /* quartier de droite */
  s += S('M1220,720V300C1150,300 1110,330 1050,350C980,380 950,430 900,460C840,500 790,590 762,720Z', '#74b86a', { w: 4, ink: mk, omb: '#4a9070', od: [-20, 0] });
  s += m([1120, 390, 1210, 394, 1200, 256, 1118, 262], col[7], { g: 8, volet: '#fff6e0', toit: { c: '#3f6f9a', h: 54, chem: 1 } }) + m([1010, 420, 1090, 422, 1086, 322, 1012, 322], col[4], { g: 9, toit: { c: '#e8604a', h: 46 } }) + m([916, 480, 990, 480, 988, 392, 920, 394], col[2], { g: 10, volet: '#e88a3a', toit: { c: '#7d4a8a', h: 40, chem: 1 } });
  s += m([1116, 560, 1230, 566, 1216, 398, 1110, 404], col[1], { g: 12, volet: '#3f8f8a', fleurs: 1, toit: { c: '#d9524a', h: 58 } }) + m([1000, 576, 1100, 578, 1094, 440, 1002, 442], col[3], { g: 13, volet: '#8250bd', fleurs: 1, toit: { c: '#fff0cf', h: 48, chem: 1 } }) + m([904, 596, 988, 598, 984, 484, 908, 486], col[5], { g: 14, volet: '#fff', toit: { c: '#e8604a', h: 46 } }) + m([826, 630, 890, 630, 888, 532, 830, 534], col[0], { g: 15, toit: { c: '#5a5f9a', h: 40 } });

  s += bu([[1010, 630, 90], [900, 648, 90], [1112, 628, 100], [1200, 640, 110], [812, 664, 80], [880, 676, 130], [1010, 680, 150], [1150, 682, 170]]);
  /* le Grand Coucou : le phare qui salue */
  s += S('M420,716C440,660 480,652 500,620H706C730,650 770,660 786,716Z', '#a98f86', { w: 5, omb: '#6f5f78', od: [26, 4], in: L('M470,690L510,660L540,690M600,700L640,664L700,690M720,690L740,664', 4, '#5a4c66') });
  const tour = 'M482,668C520,560 536,420 540,292H662C668,420 690,560 730,668Q606,700 482,668Z';
  let bandes = '';
  for (let i = 0; i < 5; i++) { const y = 300 + i * 82 + i * i * 2; bandes += i % 2 ? '' : A(`M440,${y + 14}Q604,${y - 26} 770,${y + 14}V${y + 60 + i * 4}Q604,${y + 20 + i * 4} 440,${y + 60 + i * 4}Z`, '#ff5a45'); }
  s += S(tour, '#fff6e0', { w: 8, in: bandes + A('M630,280C640,420 664,560 690,700H760V280Z', '#2a2350', 'opacity=".28"') + A('M600,280C610,420 620,560 640,700H760V280Z', th.url) + T([552, 310, 546, 440, 520, 580], 9, '#fffdf4') });
  /* visage : hublots-yeux, volets-sourcils, balcon-sourire */
  s += [[570, -1], [636, 1]].map(e => S(cercle(e[0], 384, 24, 27), '#e8a838', { w: 5 }) + S(cercle(e[0], 384, 17, 20), '#eafcff', { w: 3.5 }) + A(cercle(e[0] + 4, 387, 9, 11), INK) + A(cercle(e[0] + 1, 382, 3.6), '#fff') + S(`M${e[0] - 26},${354 - e[1] * 3}Q${e[0]},${334 - e[1] * 2} ${e[0] + 26},${354 + e[1] * 3}L${e[0] + 24},${362 + e[1] * 3}Q${e[0]},${346} ${e[0] - 24},${362 - e[1] * 3}Z`, '#19b5b0', { w: 4 })).join('');
  s += S('M548,436Q604,452 660,436Q664,498 606,502Q546,500 548,436Z', '#7a2440', { w: 5, in: A('M540,430H670V450Q604,466 540,450Z', '#fff6e0') + A(cercle(606, 506, 30, 18), '#ff7a86') });
  s += S('M578,676V610Q606,580 636,610V676Q606,684 578,676Z', '#7d4526', { w: 5, in: L('M596,590V690M616,590V690', 3, '#4e2a1e') }) + A(cercle(626, 640, 4), '#ffd75e') + mots('HELLO!', 606, 540, 34, 7, '#fff6e0', INK, 8);
  /* galerie et lanterne */
  s += S('M514,292Q602,262 690,292L682,312Q602,284 522,312Z', '#3f4a78', { w: 6 }) + L('M520,290V258M550,281V250M654,281V250M684,290V258M516,260Q602,228 688,260', 5, INK) + S('M560,274V196H644V274Q602,262 560,274Z', '#ffe98a', { w: 6, omb: '#ffb52e', od: [18, 0], in: L('M588,190V280M618,190V280', 4) }) + S('M544,204C552,150 584,138 602,136C620,138 652,150 660,204Q602,184 544,204Z', '#ff5a45', { w: 6, omb: '#b8304a', od: [14, 2], in: T([562, 190, 572, 162, 594, 148], 6, '#ffc2b0') }) + S('M596,138L602,104L608,138Z', '#ffd75e', { w: 4 }) + S(cercle(602, 104, 7), '#ffd75e', { w: 4 });
  /* le bras mécanique et son gant */
  s += S('M664,326L742,276L752,292L674,346Z', '#b9743f', { w: 5, omb: '#7d4526' }) + S(cercle(674, 334, 15), '#8a8fae', { w: 5 }) + L('M690,300Q716,250 742,268', 3);
  s += `<g class="anim-coucou" style="transform-origin:746px 284px">` + S('M738,290C726,262 726,232 736,214C728,198 716,186 722,176C732,166 746,180 752,192C750,170 748,146 760,144C772,144 772,168 774,188C778,168 784,150 794,154C804,160 796,184 793,200C800,190 810,182 817,190C824,204 806,226 800,246C796,268 786,288 766,298Z', '#fff6e0', { w: 6, omb: '#d8b98a', od: [9, 5], in: L('M752,192L756,212M774,188V208M793,200L788,216', 3.4) }) + S('M730,276L768,296L760,312L724,292Z', '#19b5b0', { w: 5 }) + '</g>' + S(cercle(746, 288, 9), '#8a8fae', { w: 4 });
  s += L('M814,152Q832,160 836,180M828,132Q852,144 858,172M706,166Q692,176 692,196', 5, '#fff');

  /* fanions tendus d'un quartier à l'autre */
  const fc = ['#ff5a45', '#ffc531', '#19b5b0', '#fff6e0', '#8250bd'];
  s += fanions(-20, 236, 548, 268, 60, 13, fc, { w: 3.6 }) + fanions(666, 270, 1220, 190, 66, 13, fc, { w: 3.6 });
  /* linge : une chaussette par bras de pieuvre */
  s += L('M190,474Q250,500 304,482', 3, mk) + boucle(6, i => S(`M${200 + i * 17},${481 + Math.sin(i / 5 * 3.1) * 9}h9v18l8,7l-4,6l-14,-8Z`, fc[i % 5], { w: 2.6, ink: mk }));
  /* eau du bassin, barques */
  s += A('M0,652C160,640 300,664 420,656H790C900,664 1050,640 1200,654V730H0Z', '#1a9fba') + G('', houle(668, 90, 9, '#1a9fba', '#0f6f94', 3, 740), 'anim-vague') + reflets(al, 10, 20, 1150, 676, 700, '#c9f8ff', 5);
  s += G('translate(236,690) scale(.9)', S('M-90,-26C-50,-14 50,-14 96,-32C92,6 60,20 0,20S-80,4 -90,-26Z', '#ff8fb0', { w: 6, omb: '#c14a7a', od: [0, 12] }) + S('M-88,-30C-50,-18 50,-18 98,-36L96,-24C50,-8 -50,-8 -86,-20Z', '#fff6e0', { w: 5 }) + S(cercle(-30, 0, 11), '#fff', { w: 4 }) + A(cercle(-27, 0, 5), INK) + S(cercle(30, 0, 11), '#fff', { w: 4 }) + A(cercle(33, 0, 5), INK), 'anim-flotte');
  s += G('translate(968,692) scale(1)', S('M-4,-20V-150H6V-20Z', '#8a5434', { w: 5 }) + S('M8,-146C50,-120 64,-80 60,-44L8,-40Z', '#ffd75e', { w: 5, omb: '#e8963a', od: [10, 0] }) + S('M-90,-26C-50,-14 50,-14 96,-32C92,6 60,20 0,20S-80,4 -90,-26Z', '#4fb5d8', { w: 6, omb: '#2a6f9e', od: [0, 12] }) + S('M-88,-30C-50,-18 50,-18 98,-36L96,-24C50,-8 -50,-8 -86,-20Z', '#fff6e0', { w: 5 }), 'anim-flotte');

  /* quai */
  s += sol(716, '#f7dfae', '#e3c48e', 600, 400, { n: 17, r: 4, w: 3.4 }) + S('M-10,704H1210V728H-10Z', '#fff0cc', { w: 6, omb: '#d9b37e', od: [0, 10] }) + boucle(13, i => L(`M${40 + i * 94},708V724`, 3, '#a87f5c'));
  /* premier plan : tonneau squatté, caisses, bitte, goéland voleur de casquette */
  s += L('M124,742C126,700 96,690 92,650C90,628 112,622 116,638M160,742C162,706 190,700 190,672C190,650 170,652 172,668', 24) + L('M124,742C126,700 96,690 92,650C90,628 112,622 116,638M160,742C162,706 190,700 190,672C190,650 170,652 172,668', 14, '#b07ae0') + tonneau(140, 850, 1.25) + A('M108,752H172V766H108Z', INK) + [122, 158].map(x => S(cercle(x, 758, 9), '#fff27a', { w: 3 }) + A(cercle(x + 2, 759, 3, 5), INK)).join('');
  s += caisse(1050, 846, 1.15, '#e0a868', S(cercle(-2, -42, 22), '#ff9a2e', { w: 4 }) + T([-14, -52, -4, -58, 8, -54], 5, '#fff0c4')) + caisse(1146, 878, 1, '#c98a5a') + goeland(1046, 734, .95, '#2f5fa8');
  s += L('M336,744Q296,764 254,716', 9) + L('M336,744Q296,764 254,716', 4.5, '#e9c98a') + S('M318,778C324,762 324,748 320,738C306,734 306,712 322,708H358C374,712 374,734 360,738C356,748 356,762 362,778Z', '#6a6788', { w: 6, omb: '#3a3756', od: [10, 0] }) + L('M322,752Q340,760 358,752', 6, '#e9c98a');
  return s;
};
/* maison-coque : un bateau retourné sur quatre murs ; origine en bas au centre */
function maisonCoque(x, y, k, c, o) {
  o = Object.assign({ ink: '#5a2f57', w: 4, mur: '#ffe3b8', g: 1, inv: 1 }, o);
  const i = o.ink, w = o.w / k, s = mix(c, '#4a1f5a', .4);
  let r = L('M-60,0L-72,70M60,0L70,70M-10,0V74', 10 + w, i) + L('M-60,0L-72,70M60,0L70,70M-10,0V74', 9, '#a8683a');
  r += S('M-74,-46H76L72,4H-70Z', o.mur, { w, ink: i, omb: mix(o.mur, '#7a3a7a', .35), od: [26, 0] }) + S('M-16,4V-34Q0,-48 16,-34V4Z', '#19908f', { w, ink: i }) + A(cercle(9, -14, 2.6), '#ffd75e');
  r += [-46, 46].map((q, n) => S(cercle(q, -20, 12), (o.g + n) % 2 ? '#fff0a0' : '#4f86a8', { w, ink: i }) + L(`M${q - 12},-20h24M${q},-32v24`, w * .6, i)).join('');
  if (o.chem) r += S('M26,-96L24,-150H46L50,-92Z', '#c9705a', { w, ink: i }) + S('M20,-150H50V-160H20Z', '#ffd79a', { w, ink: i });
  r += S('M-96,-40C-92,-86 -58,-122 0,-124C56,-126 96,-104 122,-58L104,-38C40,-50 -40,-50 -96,-40Z', c, { w: w * 1.3, ink: i, omb: s, od: [6, 16], in: L('M-90,-62C-40,-78 50,-78 112,-56M-74,-86C-30,-102 50,-100 100,-80M-40,-52L-34,-74M30,-52L32,-76M-8,-76L-6,-98M60,-78L58,-96M-52,-80L-44,-100', w * .75, mix(c, i, .65)) });
  r += S('M-70,-108C-30,-134 40,-138 86,-104L92,-110C44,-146 -34,-142 -78,-114Z', '#fff0cf', { w, ink: i }) + S('M-96,-40C-108,-60 -108,-90 -92,-104L-80,-96C-90,-82 -90,-62 -82,-44Z', '#a8683a', { w, ink: i });
  return G(`translate(${x},${y}) scale(${k * o.inv},${k})`, r + (o.plus || ''));
}

SC.clan = () => {
  const ik = '#6a2f5a', al = alea(22), tr = degrade('#8a3f8f', 340, 0, 22, 8, .4), th = trame('#4a1f4a', 10, 2.6, .5), td = degrade('#d98a4a', 720, 900, 22, 5, .28);
  let s = tr.def + th.def + td.def + ciel([['#e0709a', 0], ['#ff8f86', 170], ['#ffb184', 320], ['#ffd596', 450]]) + rayons(306, 520, 120, 1300, 20, '#ffe6a6" opacity=".35', .2) + A('M0,0H1200V340H0Z', tr.url);
  s += A(cercle(306, 520, 130), '#fff3bf') + A(cercle(306, 520, 112), '#fffbe6');
  const n = { c: '#ffd9c4', omb: '#f49a94', ink: '#b3506e', w: 4, od: [-8, -14] };
  s += G('', nuage([-60, 330, -30, 270, 30, 260, 60, 190, 140, 160, 220, 190, 236, 240, 300, 250, 330, 300, 380, 336], n) + nuage([800, 260, 830, 200, 890, 190, 920, 130, 1000, 110, 1070, 150, 1090, 200, 1160, 210, 1230, 270], n), 'anim-nuage');
  s += A('M0,556H1200V760H0Z', '#d9708a') + A('M0,600C200,586 400,612 700,600H1200V760H0Z', '#b85686') + reflets(al, 22, 180, 430, 566, 690, '#fff0b0', 7);
  s += S('M392,560L408,520L430,536L448,498L470,560Z', '#c25f86', { w: 3, ink: ik });
  /* falaises de la crique, en marches */
  s += S('M-20,730V300C30,290 70,320 96,370C110,400 150,396 170,430C184,470 170,500 196,520C230,540 226,590 250,612C290,640 280,690 300,730Z', '#9a4f86', { w: 5, ink: ik, omb: '#6a2f6e', od: [22, 8], in: A('M-20,300H110L90,384L60,420L70,520L30,560L44,730H-20Z', th.url) + hachures(150, 440, 6, 9, 26, -30, 40, 7, ik) });
  s += S('M1220,730V230C1160,230 1130,270 1100,300C1070,330 1090,380 1050,410C1010,440 1030,490 990,520C960,548 970,600 930,620C890,650 880,690 860,730Z', '#9a4f86', { w: 5, ink: ik, omb: '#6a2f6e', od: [-20, 8], in: A('M1200,230V730H1110L1120,560L1080,500L1130,420L1110,320Z', th.url) + hachures(1080, 430, 7, -14, 32, 40, 40, 7, ik) });
  s += maisonCoque(60, 380, .74, '#4fb5a8', { ink: ik, chem: 1, g: 2 }) + maisonCoque(150, 530, .8, '#ff8a5a', { ink: ik, inv: -1 }) + maisonCoque(64, 650, .98, '#ffc94f', { ink: ik, chem: 1, g: 3, w: 4.6 });
  s += maisonCoque(1132, 320, .72, '#ff8a5a', { ink: ik, g: 2, inv: -1 }) + maisonCoque(1062, 470, .82, '#7a8fe0', { ink: ik, chem: 1 }) + maisonCoque(1150, 560, .7, '#ffc94f', { ink: ik }) + maisonCoque(976, 640, .92, '#4fb5a8', { ink: ik, g: 2, chem: 1, inv: -1, w: 4.6 });
  /* la Grande Coque : un galion retourné, étrave vers le ciel */
  const hull = 'M392,716C384,560 446,350 604,166C752,344 822,560 812,716Z';
  let pl = '';
  for (let i = 1; i < 7; i++) { const k = i / 7; pl += `M${f0(604 - 214 * k)},716C${f0(604 - 222 * k)},560 ${f0(604 - 160 * k)},350 604,${190 - i * 4}C${f0(604 + 150 * k)},344 ${f0(604 + 218 * k)},560 ${f0(604 + 208 * k)},716`; }
  s += S('M676,330L682,226H718L722,378Z', '#c9705a', { w: 5 }) + S('M672,212H728V232H672Z', '#ffd79a', { w: 5 }) + G('', S(lobes([700, 200, 690, 176, 716, 160, 734, 176, 730, 198]) + 'Z', '#ffeede', { w: 3.6, ink: ik }) + S(lobes([738, 158, 732, 138, 756, 126, 772, 142, 762, 160]) + 'Z', '#ffeede', { w: 3.6, ink: ik }), 'anim-nuage');
  s += S(hull, '#e8743c', { w: 9, omb: '#a83a4a', od: [34, 0], in: L(pl, 4, '#8a2f45') + L('M470,470L486,474M512,390L524,396M440,590L458,592M690,400L678,408M742,520L724,524M764,640L744,640M660,300L650,308M556,300L566,306', 5, '#6a1f3a') + A('M640,166L820,400V716H700C740,560 720,360 640,166Z', th.url) + T([446, 640, 460, 520, 520, 380], 11, '#ffb07a') });
  s += S('M592,204L604,120L618,204L622,452Q604,466 588,452Z', '#fff0cf', { w: 7, omb: '#d9a884', od: [10, 0], in: L('M588,250H622M588,310H622M588,372H622', 3.4) });
  /* coquillages et bernacles d'ancienne vie de bateau */
  s += [[500, 420, 9], [516, 434, 6], [488, 440, 6], [706, 470, 8], [722, 484, 6], [432, 650, 8]].map(b => S(cercle(b[0], b[1], b[2]), '#fff6e0', { w: 3.6 }) + A(cercle(b[0], b[1], b[2] * .4), INK)).join('');
  /* fenêtres-hublots, balcons */
  s += [[528, 500, 30], [680, 500, 30], [604, 360, 0], [470, 610, 24], [738, 610, 24]].filter(b => b[2]).map(b => S(cercle(b[0], b[1], b[2] + 7), '#ffc531', { w: 6, omb: '#d98a2a' }) + S(cercle(b[0], b[1], b[2]), '#fff3a8', { w: 4, in: A(`M${b[0] - 40},${b[1] + 6}h80v40h-80Z`, '#ffd257') }) + L(`M${b[0] - b[2]},${b[1]}h${2 * b[2]}M${b[0]},${b[1] - b[2]}v${2 * b[2]}`, 5)).join('');
  /* la mamie à la fenêtre */
  s += S('M512,520C510,500 516,490 528,490S546,500 545,520Z', '#8a5a9a', { w: 0 }) + A(cercle(528, 492, 10) + cercle(528, 480, 6), '#6a3a7a');
  /* galerie de portraits de famille */
  const cadre = (x, y, l, h, c, t) => S(boite(x - l / 2, y - h / 2, l, h, 6), '#ffc531', { w: 5, omb: '#d98a2a' }) + S(boite(x - l / 2 + 7, y - h / 2 + 7, l - 14, h - 14, 3), c, { w: 3, in: t });
  s += cadre(604, 420, 56, 66, '#8fd6d0', A('M578,456Q604,424 630,456Z', '#ff5a45') + A(cercle(604, 418, 13), '#d98a5a') + A('M589,416Q604,392 619,416Q604,406 589,416Z', '#fff') + L('M599,418V420M609,418V420M599,426Q604,430 609,426', 3));
  s += cadre(566, 566, 46, 50, '#ffb3bd', S(cercle(566, 572, 12, 9), '#ff5a45', { w: 3 }) + L('M556,564L550,554M576,564L582,554M560,571V572M572,571V572', 3)) + cadre(644, 566, 46, 50, '#b9d98a', S('M630,590Q632,558 644,558T658,590Z', '#8a5fd0', { w: 3 }) + A(cercle(640, 570, 2.6) + cercle(648, 570, 2.6), INK)) ;
  /* porte ronde */
  s += S('M552,716V660C552,622 576,606 604,606S656,622 656,660V716Z', '#fff0cf', { w: 6 }) + S('M564,716V662C564,634 582,620 604,620S644,634 644,662V716Z', '#19908f', { w: 5, omb: '#0f5f74', od: [14, 0], in: L('M584,620V716M604,616V716M624,620V716', 3) }) + S(cercle(632, 674, 5), '#ffd75e', { w: 3 }) + mots('FAMILY', 604, 596, 17, 4, '#fff6e0', INK, 5);
  s += G('translate(812,712) rotate(14)', cable('M0,-104V-8M-26,-84H26M-44,-40C-40,-6 -16,0 0,0C16,0 40,-6 44,-40', 11, '#6a6f9a', INK, 11) + S('M-44,-60L-28,-34L-58,-32ZM44,-60L58,-32L28,-34Z', '#6a6f9a', { w: 5 }) + cable(cercle(0, -116, 10), 7, '#6a6f9a', INK, 10));
  /* cordes à linge : du plus grand au plus petit, puis le pull de la pieuvre */
  s += L('M246,440Q360,520 484,478', 4, ik) + `<g class="anim-fanion">` + S('M282,468L300,474L322,480L336,484L346,506L332,512L328,502L324,550L284,540L288,496L278,502L268,488Z', '#4f9fe0', { w: 4, ink: ik }) + S('M362,492L398,494L410,512L398,518L394,512L392,546H364L364,510L354,516L346,504Z', '#ffc531', { w: 4, ink: ik }) + S('M422,492L446,490L454,504L446,508L444,528H424L423,508L416,510L412,500Z', '#ff5a45', { w: 4, ink: ik }) + S('M460,486L474,482L480,492L474,496V508H462V494L456,496Z', '#7fd66a', { w: 4, ink: ik }) + '</g>';
  s += L('M730,470Q850,560 1010,452', 4, ik) + `<g class="anim-fanion">` + S('M826,512Q858,524 892,512L936,504L940,520L908,532L944,540L938,556L902,548L924,574L908,582L886,558L884,590H868L866,560L846,588L832,578L848,550L810,562L806,546L840,534L800,530L804,514Z', '#b07ae0', { w: 4, ink: ik, in: L('M800,526L842,520M880,520L940,512M806,552L846,542M900,540L944,550M838,582L856,556M890,556L916,580', 5, '#ffd6f0') }) + S('M764,494h14v26l14,10l-5,9l-24,-11Z', '#fff6e0', { w: 4, ink: ik }) + S('M960,486h13v24l13,9l-5,8l-22,-10Z', '#19b5b0', { w: 4, ink: ik }) + '</g>';
  /* plage */
  s += S('M-20,716C200,690 380,712 600,704S1000,690 1220,712V920H-20Z', '#ffdca2', { w: 6, ink: '#a85a5a', omb: '#f5c184', od: [0, -14] }) + A('M0,720H1200V910H0Z', td.url) + boucle(9, i => T([40 + i * 134, 770 + (i * 53) % 90, 90 + i * 134, 762 + (i * 53) % 90, 140 + i * 134, 772 + (i * 53) % 90], 4, '#e9b678'));
  s += [[430, 746, 1], [770, 752, -1], [350, 850, 1], [880, 868, 1]].map(c => G(`translate(${c[0]},${c[1]}) scale(${c[2] * .7},.7)`, S('M-18,6C-20,-14 -8,-22 0,-22S20,-14 18,6L8,10H-8Z', '#ffb3a0', { w: 5, ink: '#a85a5a', in: L('M-8,8L-10,-12M0,8V-18M8,8L10,-12', 3, '#a85a5a') }))).join('');
  /* premier plan : pirogue-potager retournée, crabe avec une tasse pour maison, filet */
  s += G('translate(150,856)', S('M-130,-54C-60,-34 60,-34 140,-66C136,-10 80,10 0,10S-120,-4 -130,-54Z', '#19a5a0', { w: 7, omb: '#0f6f7f', od: [6, 18], in: L('M-124,-26Q0,8 132,-34', 4, '#0b4f63') }) + buissons([[-70, -44, 74], [70, -48, 84], [0, -42, 90]], '#7fc957', INK, 5) + [[-60, -84, '#ff5a45'], [2, -92, '#ffc531'], [64, -94, '#ff8fb0']].map(p => L(`M${p[0]},${p[1]}V${p[1] + 26}`, 5, '#2f7a4a') + boucle(5, i => S(cercle(p[0] + Math.cos(i * 1.257) * 10, p[1] + Math.sin(i * 1.257) * 10, 7), p[2], { w: 3 })) + S(cercle(p[0], p[1], 6), '#fff6e0', { w: 3 })).join('') + S('M-134,-60C-60,-38 60,-38 144,-72L142,-56C60,-22 -60,-22 -132,-44Z', '#fff0cf', { w: 6 }));
  s += G('translate(1052,858)', L('M-34,-14L-56,-4L-60,8M-28,-6L-44,8M34,-14L56,-4L60,8M28,-6L44,8', 7) + S('M-46,-30C-70,-34 -78,-56 -62,-66L-60,-52L-50,-64C-40,-52 -40,-40 -46,-30Z', '#ff5a45', { w: 5 }) + S('M46,-30C70,-34 78,-56 62,-66L60,-52L50,-64C40,-52 40,-40 46,-30Z', '#ff5a45', { w: 5 }) + S('M-42,-20Q-40,6 0,6T42,-20Z', '#ff5a45', { w: 6, omb: '#c4304a' }) + L('M52,-58Q86,-62 82,-36Q76,-18 46,-26', 13) + L('M52,-58Q86,-62 82,-36Q76,-18 46,-26', 6, '#fff6e0') + S('M-52,-20L-44,-84H44L52,-20Z', '#fff6e0', { w: 6, omb: '#d9c4c0', od: [18, 0], in: A('M-60,-70H60V-58H-60ZM-60,-40H60V-30H-60Z', '#4f9fe0') }) + S('M-14,-20V-44Q0,-56 14,-44V-20Z', '#7a3a4a', { w: 4 }) + L('M-14,-14V-4M14,-14V-4', 5) + S(cercle(-14, -16, 8), '#fff', { w: 4 }) + S(cercle(14, -16, 8), '#fff', { w: 4 }) + A(cercle(-12, -15, 3.4) + cercle(16, -15, 3.4), INK));
  return s;
};

SC.bell = () => {
  const ik = '#4a4388', al = alea(33), tr = degrade('#5a57c4', 320, 0, 22, 8, .42), th = trame('#2b2560', 10, 2.6, .5);
  let s = tr.def + th.def + ciel([['#8d93ec', 0], ['#b3b2f7', 200], ['#dcc6f7', 350], ['#ffe0d4', 470]]) + A('M0,0H1200V320H0Z', tr.url);
  /* le son de la grande cloche dessine le ciel */
  s += [150, 220, 300, 390, 490].map((r, i) => L(cercle(604, 246, r), 9 - i, '#ffffff', `opacity="${.5 - i * .08}" stroke-dasharray="${60 + i * 30} ${26 + i * 8}"`)).join('');
  const n = { c: '#fffaf6', omb: '#d6c9f2', ink: '#7a72b8', w: 4 };
  s += G('', nuage([-70, 560, -40, 480, 30, 460, 50, 390, 130, 360, 200, 390, 220, 450, 300, 460, 330, 520, 400, 540, 430, 580], n) + nuage([780, 590, 810, 540, 880, 530, 900, 470, 980, 440, 1050, 470, 1080, 420, 1160, 410, 1230, 470, 1260, 590], n), 'anim-nuage');
  /* pitons lointains, ponts de corde */
  const piton = (x, y, k, c) => G(`translate(${x},${y}) scale(${k})`, S('M-60,300C-44,200 -30,120 -34,60C-60,54 -66,30 -50,16H54C68,34 56,56 36,62C34,130 46,200 66,300Z', c || '#a7a0dc', { w: 5 / k, ink: '#7a72b8', omb: '#857dc4', od: [22, 0], in: L('M-20,80L-16,160M10,120L16,210', 4 / k, '#7a72b8') }) + S('M-54,18C-40,2 40,2 58,18Q0,34 -54,18Z', '#9fd8b0', { w: 5 / k, ink: '#7a72b8' }));
  s += piton(150, 330, .8) + piton(1062, 250, 1.05) + piton(1180, 430, .8) + facade([128, 342, 176, 342, 174, 282, 130, 282], { c: '#fff0dc', ink: '#7a72b8', w: 3, cols: 2, rows: 1, toit: { c: '#e88a8a', h: 44 } }) + facade([1036, 262, 1092, 262, 1090, 190, 1038, 190], { c: '#fff0dc', ink: '#7a72b8', w: 3, g: 4, toit: { c: '#6fa8d8', h: 50 } });
  s += L('M190,348Q330,470 470,430M196,338Q330,452 474,414M760,420Q900,420 1010,282M756,404Q900,400 1006,270', 3, '#7a72b8') + boucle(10, i => { const t = (i + 1) / 11; return L(`M${f0(190 + 280 * t)},${f0(348 * (1 - t) * (1 - t) + 940 * t * (1 - t) + 430 * t * t)}l2,-12`, 3, '#7a72b8'); });
  s += buissons([[60, 730, 330], [250, 730, 260], [420, 730, 280], [800, 730, 280], [980, 730, 330], [1160, 730, 330]], '#a9d8b4', '#7a72b8', 3.5);

  /* le grand piton tordu et son escalier */
  s += S('M400,716C452,660 496,600 500,520C502,470 470,452 444,440C420,428 418,404 440,394H770C796,406 790,432 764,444C730,456 712,476 716,524C722,600 760,662 812,716Z', '#c9a7c9', { w: 8, omb: '#8a6fae', od: [44, 6], in: A('M640,394H800V716H690C660,620 640,520 690,440Z', th.url) + L('M520,470L540,560L520,640M600,450L590,500M560,640L580,700M640,560L630,620', 5, '#6a4f92') + hachures(700, 470, 7, 6, 30, -34, 12, 7, '#4a3a7a') });
  s += S('M700,700C660,690 560,672 520,640L528,622C580,650 680,664 730,672ZM508,606C580,600 660,570 706,528L704,508C650,548 570,572 510,582ZM704,500C660,492 560,484 514,470L520,452C580,466 660,470 700,474Z', '#ffe6c4', { w: 5, omb: '#d9a894', od: [0, 7], in: L('M560,646V664M590,656V676M620,662V682M650,668V690M540,580V602M570,574V596M600,566V588M630,554V576M660,538V562M560,462V480M600,466V486M640,470V490', 3.4) });
  s += S('M426,404C460,376 750,376 784,404Q604,436 426,404Z', '#74c274', { w: 7, omb: '#3f8f6f', od: [0, 8] });
  /* l'école-clocher, vue d'en dessous, un peu ivre */
  s += facade([448, 398, 548, 404, 552, 296, 456, 300], { c: '#ffd98a', w: 5, cols: 2, rows: 2, g: 3, volet: '#e8604a', toit: { c: '#5a6fc4', h: 54, chem: 1 } }) + facade([660, 404, 764, 398, 752, 306, 656, 300], { c: '#ffb3a0', w: 5, cols: 2, rows: 2, g: 5, volet: '#3f8f9a', toit: { c: '#5a6fc4', h: 50 } });
  s += S('M536,412L548,190H660L676,412Q606,424 536,412Z', '#fff3dc', { w: 7, omb: '#c9a8c4', od: [30, 0], in: A('M630,180H690V420H644Z', th.url) + L('M552,330H572M556,350H590M600,340H616M560,392H580M622,396H640', 4, '#a88a9a') });
  s += S('M556,302V232C556,190 652,190 652,232V302Z', '#3a2f6e', { w: 6 });
  s += G('', S(cercle(604, 296, 11), '#8a4a1f', { w: 4 }) + S('M604,202C634,202 636,232 638,254C640,272 650,278 654,292H554C558,278 568,272 570,254C572,232 574,202 604,202Z', '#ffc531', { w: 6, omb: '#d07f22', od: [14, 0], in: A('M550,262H660V270H550Z', '#a85f1f') + T([582, 260, 584, 232, 594, 214], 7, '#fff6cf') }), 'anim-cloche" style="transform-origin:604px 204px');
  s += S('M528,196C560,170 578,120 604,70C630,120 652,170 682,196Q604,214 528,196Z', '#e8604a', { w: 7, omb: '#a8324f', od: [22, 0], in: L('M556,184Q604,196 656,184M572,156Q604,166 638,156M586,122Q604,130 624,122', 3.6, '#7a2440') + T([560, 184, 584, 140, 598, 100], 6, '#ffb39a') }) + S(cercle(604, 66, 9), '#ffd75e', { w: 5 }) + S('M604,58V24L640,34L604,44Z', '#19b5b0', { w: 4 });
  s += S(cercle(606, 358, 27), '#fff', { w: 6 }) + L('M606,358V340M606,358L620,364', 5) + L('M606,336V338M606,378V380M586,358H584M626,358H628', 4);
  /* arche de pierre et cloche géante à droite ; cloche fendue devenue salle de classe à gauche */
  s += S('M872,730C866,600 850,500 880,430C910,360 1000,330 1080,356C1170,384 1200,480 1220,560V730H1120C1130,620 1120,500 1040,470C970,446 950,520 956,600C960,650 962,700 968,730Z', '#b99ac4', { w: 7, omb: '#7a62a4', od: [22, 10], in: hachures(890, 520, 6, 2, 34, 40, -8, 8, '#4a3a7a') + A('M1130,400H1220V730H1130Z', th.url) }) + S('M866,440C880,380 980,322 1080,346C1140,360 1180,420 1196,470C1150,410 1080,392 1020,396C950,400 900,420 866,440Z', '#74c274', { w: 6, omb: '#3f8f6f', od: [0, 9] });
  s += L('M1040,470V500', 12) + G('', S(cercle(1040, 688, 20), '#7a3f1f', { w: 6 }) + S('M1040,494C1090,494 1096,550 1100,600C1104,640 1122,652 1130,680H950C958,652 976,640 980,600C984,550 990,494 1040,494Z', '#4fb5a0', { w: 8, omb: '#2a7a84', od: [30, 0], in: A('M940,624H1140V638H940Z', '#1f5f74') + T([1002, 620, 1006, 560, 1024, 514], 11, '#c4fff0') + S('M1024,548L1034,566L1054,568L1040,582L1044,602L1026,592L1008,602L1012,582L998,568L1018,566Z', '#ffd75e', { w: 4 }) }), 'anim-cloche" style="transform-origin:1040px 480px');
  s += S('M44,740C52,640 76,610 84,540C94,460 150,430 214,446C290,466 296,540 316,600C330,650 360,680 372,740Z', '#e0a13c', { w: 8, omb: '#a8602a', od: [38, 0], in: A('M40,672L380,680V698L40,690Z', '#8a4a1f') + A('M270,440H390V740H300C290,640 300,560 270,440Z', th.url) + L('M250,446L236,500L262,530L240,580L256,612', 7) + T([104, 640, 120, 540, 156, 476], 12, '#ffeaa8') }) + S('M150,740V640C150,590 230,590 230,640V740Z', '#7a3a4a', { w: 6, in: L('M176,600V740M204,600V740', 3.4) }) + S(cercle(218, 676, 5), '#ffd75e', { w: 3 }) + S(cercle(124, 610, 19), '#fff3a8', { w: 6 }) + L('M105,610H143M124,591V629', 4) + G('rotate(-6 190 566)', S('M140,548H244V582H140Z', '#fff6e0', { w: 5 }) + mots('CLASS 1', 192, 557, 16, 4, INK));
  /* avions en papier */
  s += [[420, 210, 1, -8], [800, 160, 1.2, 10], [320, 320, .7, -14], [850, 330, .8, -20]].map((p, i) => G(`translate(${p[0]},${p[1]}) rotate(${p[3]}) scale(${p[2]})`, S('M-34,-6L38,-16L-10,16L-14,4Z', '#fff', { w: 4 }) + S('M-14,4L38,-16L-10,16Z', '#c9d4f7', { w: 3 }) + L('M-46,2Q-70,14 -90,4', 3, '#fff', 'stroke-dasharray="8 9"'), i % 2 ? 'anim-flotte' : 'anim-nuage')).join('');
  /* cour de récré */
  s += sol(716, '#bfe3a0', '#a5d08c', 604, 520, { n: 0, r: 0 }) + S('M-10,712C200,698 420,712 604,706S1000,700 1210,712V728C1000,718 800,726 604,722S200,716 -10,730Z', '#e4f4b8', { w: 5, ink: '#3f7a5a' }) + boucle(16, i => { const x = (i * 173) % 1180, y = 744 + (i * 67) % 140; return L(`M${x},${y}l5,-11l5,11l6,-9`, 3.4, '#8dbf78'); });
  /* marelle à la craie, effacée par le temps */
  s += L('M548,870L566,744M660,870L642,744M556,812H652M561,778H647M566,744H642M604,812V870M550,870H660', 5, '#e2f3c4') + mots('1', 580, 830, 22, 4, '#e2f3c4') + mots('2', 632, 830, 22, 4, '#e2f3c4') + mots('3', 604, 786, 18, 4, '#e2f3c4') + mots('4', 604, 750, 16, 4, '#e2f3c4');
  /* crayons-clôture, tableau, pile de cahiers où dort un hérisson */
  const crayon = (x, y, h, c, r) => G(`translate(${x},${y}) rotate(${r})`, S(`M-15,0V${-h}H15V0Z`, c, { w: 6, omb: mix(c, '#3a1a5a', .4), od: [10, 0] }) + S(`M-15,${-h}L0,${-h - 38}L15,${-h}Z`, '#ffe0b0', { w: 6 }) + S(`M-6,${-h - 22}L0,${-h - 38}L6,${-h - 22}Z`, c, { w: 3 }));
  s += crayon(28, 840, 120, '#ff5a45', -5) + crayon(76, 856, 96, '#ffc531', 4) + L('M4,790L100,800', 10) + L('M4,790L100,800', 5, '#e9c98a');
  s += G('translate(190,858) rotate(-3)', L('M-60,-10L-74,30M60,-10L74,30', 11) + S('M-86,-112H86V0H-86Z', '#b9743f', { w: 7 }) + S('M-74,-101H74V-11H-74Z', '#2f6a5f', { w: 4 }) + mots('1+1=3?', -4, -76, 24, 4.4, '#fff6e0') + L('M-50,-32Q-20,-44 8,-32T56,-34', 4, '#8fc4b4'));
  s += G('translate(1070,862)', S('M-80,-26H70V0H-80Z', '#ff5a45', { w: 6, in: A('M-66,-20H80V-6H-66Z', '#fff6e0') }) + S('M-66,-52H76V-26H-66Z', '#19b5b0', { w: 6, in: A('M-52,-46H90V-32H-52Z', '#fff6e0') }) + S('M-74,-78H58V-52H-74Z', '#ffc531', { w: 6, in: A('M-60,-72H70V-58H-60Z', '#fff6e0') }) + S('M-50,-80L-46,-98L-38,-92L-36,-110L-24,-100L-18,-118L-8,-104L2,-118L10,-102L22,-110L24,-94L36,-98C44,-92 58,-88 62,-82Q40,-76 20,-78Z', '#8a5a4a', { w: 6, omb: '#5a3440' }) + S('M20,-79C16,-92 32,-102 44,-94L62,-84Q50,-76 20,-79Z', '#ffd9b0', { w: 5 }) + L('M34,-89Q38,-86 42,-89', 3.4) + A(cercle(62, -84, 4), INK) + mots('Z', 74, -122, 15, 4, '#fff', INK, 4) + mots('Z', 92, -150, 20, 4.6, '#fff', INK, 4.6));
  return s;
};
/* grande feuille découpée (premier plan de jungle) ; part de 0,0 vers le haut */
const fronde = (x, y, k, r, c, ink, w) => G(`translate(${x},${y}) rotate(${r}) scale(${k})`, S('M0,0C-10,-20 -52,-30 -74,-66L-46,-66L-86,-104L-50,-102L-84,-150L-44,-140L-62,-190L-28,-172L-26,-222L0,-262L22,-218L30,-172L60,-192L46,-140L84,-152L52,-102L88,-104L48,-66L74,-66C52,-30 10,-20 0,0Z', c, { w: (w || 6) / k, ink: ink || INK, omb: mix(c, '#062f3a', .42), od: [-22, 6], in: L('M0,0V-236M0,-60L-50,-84M0,-60L50,-84M0,-104L-52,-128M0,-104L52,-128M0,-146L-40,-172M0,-146L40,-172', 4.5 / k, ink || INK) }));

SC.vine = () => {
  const ik = '#17503f', al = alea(44), th = trame('#0c3a3a', 11, 3, .5), tr = degrade('#0f5f4f', 420, 0, 24, 11, .8);
  let s = tr.def + th.def + ciel([['#4fae6e', 0], ['#7fcb74', 190], ['#b4e07c', 330], ['#e4f59a', 460]]);
  s += A(cercle(640, 420, 330), '#f2fbb0') + A(cercle(640, 420, 220), '#fcffd8');
  s += A('M700,-20L820,-20L560,760L300,760ZM900,-20L960,-20L800,760L680,760ZM560,-20L600,-20L200,760L90,760Z', '#fbffd0', 'opacity=".4"');
  /* troncs lointains */
  s += A('M60,0C90,200 70,480 30,760H150C130,500 150,200 130,0ZM300,0C320,240 310,480 280,760H380C350,520 350,240 356,0ZM880,0C870,240 880,520 850,760H950C930,500 930,240 940,0ZM1080,0C1070,240 1090,500 1050,760H1190C1160,500 1160,200 1170,0Z', '#7fc47a') + A('M0,560C100,520 200,590 330,560S560,600 700,570S1000,560 1200,540V760H0Z', '#8fcf74');
  s += A('M0,0H1200V420H0Z', tr.url);
  /* cime lointaine en festons */
  s += S('M-20,-20V170' + lobes([-20, 170, 60, 206, 130, 170, 210, 200, 280, 150, 360, 168, 420, 110, 500, 120, 560, 70, 640, 86, 720, 60, 790, 110, 870, 104, 930, 160, 1010, 150, 1080, 206, 1150, 180, 1220, 220]).replace(/^M[^A]*/, '').replace(/ 0 0 1 /g, ' 0 0 0 ') + 'V-20Z', '#2f8f5f', { w: 4, ink: ik, omb: '#1f6f55', od: [0, 26] });

  /* le Temple du Toucan : une tête de pierre dont le bec est une corniche, l'eau tombe de la pointe */
  s += '<g transform="translate(604,728) scale(.88) translate(-694,-728)">';
  s += S('M372,726L396,650H420L436,590H470L480,560H700L716,610H744L760,660H782L800,726Z', '#c4b98c', { w: 7, omb: '#83845f', od: [40, 0], in: L('M396,650H782M436,590H744M430,690H800M470,620H740', 4, '#6a6f4a') + A('M690,540H820V740H730Z', th.url) });
  s += S('M448,600C424,520 420,400 470,300C510,222 600,190 676,220C730,244 748,300 742,350C738,420 716,470 716,600Z', '#cfc596', { w: 9, omb: '#8a8a66', od: [40, 0], in: A('M660,200H770V620H680C690,520 700,400 660,200Z', th.url) + L('M440,470H520L536,500H600M470,360L520,350M540,560V500M620,600V560H700M480,540H540M600,230L612,262', 4.4, '#6a6f4a') + hachures(452, 400, 6, -2, 26, 34, -6, 7, '#6a6f4a') });
  /* bec : la peinture d'origine tient encore */
  s += S('M664,232C760,196 900,236 950,340C966,376 960,410 938,430C930,392 890,378 840,382C780,388 730,392 700,372C668,350 650,280 664,232Z', '#ff9a3c', { w: 9, omb: '#c4583a', od: [-6, 30], in: A('M760,190C742,260 752,330 776,400H730C700,330 700,260 716,190ZM900,240C880,300 890,360 920,440H980V240Z', '#e8503f') + A('M790,190C772,260 782,330 806,400L792,400C764,330 758,260 776,190Z', '#ffe08a') + T([700, 254, 780, 232, 870, 262, 914, 312], 11, '#ffe9b0') + L('M810,250L826,276L818,300M730,300L744,322', 4, '#8a2f35') });
  s += S('M700,372C740,400 800,398 846,394C880,392 908,404 918,424C880,452 780,456 722,430C700,418 690,392 700,372Z', '#d9762f', { w: 7, omb: '#9a4030', od: [0, 12] }) + L('M684,362C730,396 800,392 850,388C890,384 924,400 936,428', 6);
  /* œil gravé qui veille */
  s += S(cercle(596, 316, 58), '#f4ecc4', { w: 7, omb: '#b9ac80', od: [8, 8] }) + S(cercle(596, 316, 40), '#2fc4b4', { w: 6, omb: '#157f8a', od: [6, 8] }) + S(cercle(602, 318, 21), '#123a44', { w: 4 }) + A(cercle(594, 308, 8), '#e9fff6') + T([530, 268, 566, 236, 620, 232, 664, 262], 17, INK) + L('M596,250V240M650,280L658,272M540,280L532,272M534,340L524,346M596,382V392M642,360L650,368', 6, '#8a8460');
  s += T([470, 330, 500, 380, 490, 440, 520, 480], 12, '#eee6bd');
  /* porte dans le cou, glyphes, marches */
  s += S('M530,602V520C530,470 634,470 634,520V602Z', '#8a8a66', { w: 7 }) + S('M546,602V524C546,488 618,488 618,524V602Z', '#113a3c', { w: 5 }) + A(cercle(570, 556, 5) + cercle(590, 556, 5), '#eaff7a') + S(cercle(582, 484, 15), '#2fc4b4', { w: 5 }) + L('M582,476V492M574,484H590', 4);
  s += S('M516,602H648L662,632H502Z', '#e4dcb0', { w: 5 }) + S('M502,632H662L678,664H486Z', '#d4ca9c', { w: 5 }) + S('M486,664H678L696,700H468Z', '#c4b98c', { w: 5 }) + S('M468,700H696L712,736H450Z', '#b4a87c', { w: 5 });
  /* crête de feuillage */
  s += buissons([[520, 250, 130], [600, 214, 150], [690, 224, 110], [470, 320, 80]], '#4fae58', INK, 6) + [[-30, 540, 214], [2, 600, 186], [28, 660, 200]].map(p => fronde(p[1], p[2], .5, p[0], '#79c94f', INK, 5)).join('');
  /* cascade */
  s += `<g>` + S('M912,424C936,410 958,424 962,452C972,540 976,640 990,736H872C890,640 900,520 912,424Z', '#8fe8ea', { w: 6, omb: '#3fb5cf', od: [18, 0] }) + `<g class="anim-cascade">` + T([930, 440, 924, 560, 908, 720], 9, '#fff') + T([946, 450, 952, 580, 948, 720], 8, '#fff') + T([938, 520, 934, 600, 930, 690], 6, '#2a94b8') + '</g></g>' + S(lobes([846, 738, 852, 706, 884, 692, 906, 704, 930, 686, 962, 700, 990, 692, 1016, 712, 1020, 738]) + 'Z', '#f4ffff', { w: 6, omb: '#a4e2ea' }) + '</g>';

  /* végétation du plan moyen */
  s += buissons([[60, 740, 250], [230, 744, 200], [350, 748, 150], [1090, 748, 220], [1190, 740, 210]], '#3f9f58', INK, 5.5);
  /* lianes : l'une d'elles porte un nœud papillon */
  const li = (d, w) => cable(d, w, '#3f8f4a', INK, 5);
  s += li('M250,-20C260,120 330,190 420,150S520,-10 520,-20', 9) + li('M330,-20C330,160 290,240 310,330S300,430 280,440', 8) + li('M1010,-20C1000,120 940,160 900,120S830,40 830,-20', 9) + li('M1080,-20C1100,140 1050,240 1066,340', 8);
  s += [[312, 300], [296, 200], [420, 150], [1064, 300], [1086, 160], [905, 124]].map((p, i) => S(`M${p[0]},${p[1]}q${i % 2 ? 34 : -34},-8 ${i % 2 ? 44 : -44},24q${i % 2 ? -34 : 34},8 ${i % 2 ? -44 : 44},-24Z`, '#79c94f', { w: 4.5 })).join('');
  s += cable('M420,-20C400,60 450,110 420,180C396,240 350,250 372,300C390,336 430,322 424,296', 20, '#ff8a5a', INK, 9) + L('M416,20L424,34M424,84L436,94M426,150L408,164M392,216L376,224M366,268L384,276', 7, '#ffe08a') + S('M438,292C440,272 416,262 404,276C388,290 392,314 410,318C430,322 440,308 438,292Z', '#ff8a5a', { w: 6 }) + S(cercle(426, 288, 7), '#fff', { w: 3.4 }) + A(cercle(428, 289, 3), INK) + L('M406,317Q402,332 392,338M402,332L408,342', 3.6, '#e8304a') + S('M398,262L382,246L380,272ZM398,262L414,244L418,268Z', '#8250bd', { w: 4 }) + S(cercle(398, 260, 5), '#c9a0f0', { w: 3 });
  /* paresseux au parapluie */
  s += G('translate(1066,330)', L('M-10,0C-30,40 -30,60 -24,80M10,0C34,36 34,56 26,80', 17) + L('M-10,0C-30,40 -30,60 -24,80M10,0C34,36 34,56 26,80', 9, '#a8805a') + S('M-44,120C-46,80 -24,66 0,66S46,80 44,120C42,158 -40,158 -44,120Z', '#a8805a', { w: 6, omb: '#6f4f48', od: [12, 8] }) + S(cercle(0, 98, 29, 25), '#ecd2a4', { w: 5 }) + T([-24, 92, -12, 94, -5, 104], 10, '#6f4a3a') + T([24, 92, 12, 94, 5, 104], 10, '#6f4a3a') + L('M-17,98H-8M8,98H17', 4) + S(cercle(0, 104, 6, 4), INK, { w: 0 }) + L('M-8,112Q0,119 8,112', 3.6) + L('M40,126L76,60', 5) + S('M22,38C40,2 96,4 122,48C108,42 98,48 92,58C82,48 70,48 62,54C52,40 36,34 22,38Z', '#ff5a45', { w: 5, omb: '#b8304a', od: [8, 4] }) + S(cercle(40, 126, 10), '#a8805a', { w: 5 }));
  /* regards dans l'ombre */
  s += [[86, 690, 1], [250, 706, .8], [1150, 696, 1]].map(p => G(`translate(${p[0]},${p[1]}) scale(${p[2]})`, A('M-40,0C-36,-26 36,-26 40,0C36,20 -36,20 -40,0Z', '#0c2f33') + A(cercle(-14, -2, 9, 10) + cercle(14, -2, 9, 10), '#f4ff8a') + A(cercle(-11, -1, 3, 7) + cercle(17, -1, 3, 7), INK))).join('');
  /* clairière */
  s += S('M-20,726C180,712 420,734 604,728S1000,716 1220,730V920H-20Z', '#a9d47a', { w: 6, ink: '#2f6a45', omb: '#7fbb62', od: [0, -14] }) + boucle(7, i => S(`M${110 + i * 150},${800 + (i * 47) % 60}c10,-14 70,-16 84,-2c4,14 -14,20 -44,20s-44,-6 -40,-18Z`, '#bcdf92', { w: 3, ink: '#86b865' })) + boucle(12, i => L(`M${(i * 211) % 1180},${762 + (i * 71) % 120}l5,-12l5,12l6,-9`, 3.4, '#7fb85c'));
  s += S('M716,738C740,728 880,728 906,738C930,748 890,762 812,762S690,750 716,738Z', '#8fe8ea', { w: 5, ink: '#1f6a7a' }) + T([740, 746, 800, 752, 870, 744], 5, '#fff') + S(lobes([752, 740, 760, 720, 786, 708, 812, 700, 840, 708, 864, 718, 872, 740]) + 'Z', '#f4ffff', { w: 5, omb: '#a4e2ea' });
  /* cadre : feuilles géantes, singe chapardeur de boussole */
  s += fronde(40, 940, 1.15, 22, '#2f8f62') + fronde(-30, 900, 1, 50, '#1f7058') + fronde(1170, 950, 1.1, -24, '#2f8f62') + fronde(1240, 890, 1, -52, '#1f7058') + fronde(-30, 90, 1.1, 118, '#1f7058') + fronde(1230, 60, 1.15, -116, '#1f7058');
  s += G('translate(214,806)', S('M-40,12C-58,10 -60,30 -44,32H-14C-4,26 -10,8 -24,8ZM40,12C58,10 60,30 44,32H14C4,26 10,8 24,8Z', '#ffc9a8', { w: 5 }) + L('M-30,-10C-70,-10 -76,-60 -50,-70C-36,-74 -30,-58 -40,-54', 15) + L('M-30,-10C-70,-10 -76,-60 -50,-70C-36,-74 -30,-58 -40,-54', 7, '#7a4a5a') + S('M-34,14C-40,-30 -20,-52 4,-52S42,-30 36,14Z', '#7a4a5a', { w: 6, omb: '#4e2f48', od: [12, 0] }) + S(cercle(-36, -82, 13), '#ffc9a8', { w: 5 }) + S(cercle(40, -82, 13), '#ffc9a8', { w: 5 }) + S('M-34,-78C-34,-112 38,-112 38,-78C38,-48 -34,-48 -34,-78Z', '#7a4a5a', { w: 6 }) + S('M-24,-78C-26,-98 0,-94 2,-86C4,-94 30,-98 28,-78C30,-54 -26,-54 -24,-78Z', '#ffc9a8', { w: 4 }) + A(cercle(-9, -80, 4.4, 6) + cercle(14, -80, 4.4, 6), INK) + L('M-8,-66Q4,-56 18,-68', 4) + L('M30,-28Q56,-24 58,-44', 16) + L('M30,-28Q56,-24 58,-44', 8, '#7a4a5a') + G('translate(62,-62) scale(.52)', emblemeSVG(6, 9)));
  return s;
};

SC.crumpet = () => {
  const ik = '#a3566a', al = alea(55), tr = degrade('#ff8fae', 340, 0, 22, 8, .45), th = trame('#7a3a5a', 10, 2.6, .42);
  let s = tr.def + th.def + ciel([['#ffb3c4', 0], ['#ffcdc4', 180], ['#ffe3c0', 330], ['#fff6d6', 470]]) + A('M0,0H1200V340H0Z', tr.url);
  /* la vapeur du thé fait les nuages */
  const n = { c: '#fffdf6', omb: '#ffd3c4', ink: '#d98a8a', w: 4 };
  s += G('', nuage([-60, 420, -40, 350, 20, 330, 30, 250, 110, 200, 190, 220, 220, 290, 290, 300, 320, 370, 390, 390, 420, 430], n) + nuage([850, 300, 870, 240, 930, 230, 950, 160, 1030, 130, 1100, 170, 1130, 230, 1200, 240, 1240, 310], n), 'anim-nuage');
  s += A('M0,560H1200V760H0Z', '#7fd9cf') + reflets(al, 16, 0, 1150, 572, 640, '#f4fff4', 5);
  /* côte lointaine : gâteaux-collines */
  s += S('M-20,564C0,520 60,500 110,520C140,470 240,470 270,524C310,510 350,530 370,564Z', '#f7b0a4', { w: 3.4, ink: '#d98a8a', omb: '#e59298' }) + S('M108,522C140,468 240,468 272,526C250,540 240,516 222,522C200,548 186,520 170,522C150,540 130,510 108,522Z', '#fff8ea', { w: 3.4, ink: '#d98a8a' }) + S('M860,564C880,520 930,510 960,530C1000,460 1110,470 1130,530C1170,510 1210,530 1230,564Z', '#f7b0a4', { w: 3.4, ink: '#d98a8a', omb: '#e59298' }) + S('M958,532C1000,458 1112,470 1132,532C1110,548 1096,520 1080,526C1060,556 1040,524 1020,528C1000,548 980,520 958,532Z', '#fff8ea', { w: 3.4, ink: '#d98a8a' }) + S(cercle(1046, 474, 11), '#e8405a', { w: 3.4, ink: ik });

  /* tour de crumpets au beurre fondant, à gauche de la théière */
  const crumpet = (x, y, k, r) => G(`translate(${x},${y}) scale(${k}) rotate(${r || 0})`, S('M-90,-10C-90,-36 90,-36 90,-10V20C90,46 -90,46 -90,20Z', '#d98a45', { w: 6 / k, omb: '#a85a35', od: [18, 0] }) + S('M-90,-10C-90,-38 90,-38 90,-10S-90,18 -90,-10Z', '#ffd996', { w: 5 / k }) + A(cercle(-50, -12, 6, 3) + cercle(-20, -20, 5, 2.6) + cercle(12, -4, 7, 3) + cercle(46, -14, 6, 3) + cercle(-28, 0, 5, 2.6) + cercle(20, -20, 4, 2.4) + cercle(66, -8, 4, 2.4) + cercle(-68, -6, 4, 2.4), '#c4773a'));
  s += '<g transform="translate(-74,0)">' + [[300, 660, 1.12, 1], [312, 602, 1.04, -3], [296, 548, .98, 2], [308, 496, .9, -4], [298, 449, .84, 3], [306, 405, .76, -2]].map(c => crumpet(...c)).join('');
  s += S('M250,392C250,372 360,366 364,390C368,400 356,404 354,414C352,452 336,454 334,430C334,412 322,414 320,432C320,484 298,486 298,440C298,414 286,412 282,424C278,440 264,436 264,420C264,404 250,404 250,392Z', '#ffe45c', { w: 6, omb: '#f2a72e', od: [6, 5] }) + S('M276,384L282,356L330,350L342,380L300,392Z', '#fff3a0', { w: 5, omb: '#ffd24a', od: [10, 4] }) + '</g>';

  /* la Théière-Taverne : verse sans fin dans la baie */
  s += '<g transform="translate(604,660) scale(1.08,.92) translate(-604,-660)">';
  s += cable('M716,350C770,250 880,280 868,370C860,440 800,480 740,490', 34, '#ff8fa8', INK, 16) + L('M742,322C782,268 850,290 846,360C840,420 796,456 756,466', 8, '#ffc4d0') + L('M762,478C830,462 876,420 876,366', 7, '#c4507a');
  s += S('M470,480C430,470 420,420 404,392C396,378 376,380 366,372L410,346C440,360 450,410 484,420Z', '#ff8fa8', { w: 8, omb: '#c4507a', od: [4, 12] }) + S('M362,372L412,342L418,352L368,384Z', '#fff6e0', { w: 5 });
  s += S('M600,310C720,310 776,390 772,480C770,570 720,640 700,660H500C480,640 436,570 436,480C436,390 490,310 600,310Z', '#ff9fb4', { w: 9, omb: '#cf5a80', od: [46, 6], in: A('M690,300H800V680H680C740,560 730,420 690,300Z', th.url) + A('M420,556Q604,602 790,556V590Q604,636 420,590Z', '#fff6e0') + boucle(9, i => A(cercle(446 + i * 40, 582 + 12 * Math.sin((i + .5) / 9 * 3.1), 6), '#ff5a45')) + T([462, 520, 458, 430, 510, 356], 18, '#ffe4ea') + T([486, 540, 480, 500, 482, 460], 8, '#ffe4ea') });
  s += S('M508,330C520,290 560,280 604,280S690,290 700,330Q604,356 508,330Z', '#fff6e0', { w: 7, omb: '#e2b9b4', od: [16, 0] }) + S('M530,292C540,240 580,224 604,224S668,240 678,292Q604,312 530,292Z', '#ff9fb4', { w: 7, omb: '#cf5a80', od: [18, 0], in: T([548, 282, 562, 252, 588, 236], 8, '#ffe4ea') }) + S('M588,226C578,206 584,190 604,188S632,206 620,226Z', '#ffc531', { w: 6, omb: '#e08f23' });
  /* cheminée-tasse, fenêtres, porte, enseigne */
  s += [[528, 440], [680, 440]].map(e => S(cercle(e[0], e[1], 32), '#fff6e0', { w: 6, omb: '#d9a8a8' }) + S(cercle(e[0], e[1], 22), '#fff3a0', { w: 4.6, in: A(`M${e[0] - 30},${e[1] + 4}h60v30h-60Z`, '#ffcf55') }) + L(`M${e[0] - 22},${e[1]}h44M${e[0]},${e[1] - 22}v44`, 4.4) + S(`M${e[0] - 36},${e[1] + 32}h72l-6,17h-60Z`, '#b9743f', { w: 5 }) + boucle(4, i => S(cercle(e[0] - 24 + i * 16, e[1] + 30, 8), ['#ff5a45', '#ffd75e', '#fff'][i % 3], { w: 3.4 }))).join('');
  s += S('M562,662V560C562,524 646,524 646,560V662Z', '#fff6e0', { w: 6 }) + S('M574,662V564C574,538 634,538 634,564V662Z', '#19a5a0', { w: 5, omb: '#0f6f7f', od: [12, 0] }) + S(cercle(604, 580, 13), '#fff3a0', { w: 4 }) + S(cercle(624, 616, 4.5), '#ffd75e', { w: 3 });
  s += S('M530,384C560,368 648,368 678,384L672,416C646,402 562,402 536,416Z', '#7a3a5a', { w: 5 }) + mots('TEA ROOM', 604, 381, 17, 3.6, '#ffe9a0') + '</g>';
  /* volutes de vapeur du couvercle */
  s += G('', T([604, 220, 640, 190, 610, 160, 580, 130, 620, 96, 664, 110, 656, 142, 634, 134], 22, '#fff', 1) + T([570, 216, 540, 190, 566, 164, 552, 140, 524, 146, 530, 166], 15, '#fff', 1) + T([650, 224, 684, 206, 676, 178, 700, 160, 722, 176, 710, 194], 14, '#fff', 1), 'anim-nuage');
  /* filet de thé dans la tasse-bateau */
  s += S('M352,406C334,408 326,440 326,490C328,560 322,620 326,664H372C368,610 366,560 370,500C372,460 380,436 392,420Z', '#ec9a3c', { w: 6, omb: '#b9622a', od: [10, 0], in: `<g class="anim-cascade">` + T([350, 424, 338, 520, 340, 660], 9, '#ffd08a') + T([364, 440, 354, 530, 354, 650], 4, '#fff0cf') + '</g>' });
  s += G('', S('M262,712C262,692 436,692 436,712C420,734 278,734 262,712Z', '#fff6e0', { w: 6, omb: '#d9b9b0' }) + cable('M414,652C446,646 446,692 406,692', 10, '#8fe0d4', INK, 10) + S('M276,640H420C420,690 396,716 372,718H324C300,716 276,690 276,640Z', '#8fe0d4', { w: 7, omb: '#4a9fae', od: [20, 0], in: A('M260,668H440V680H260Z', '#fff6e0') + T([288, 650, 296, 684, 314, 704], 8, '#eafff8') }) + S('M276,640C276,620 420,620 420,640S276,660 276,640Z', '#c9742f', { w: 5 }) + S(lobes([316, 646, 318, 634, 336, 628, 352, 624, 370, 630, 382, 636, 382, 646]) + 'Z', '#ffe9cf', { w: 4 }), 'anim-flotte');
  /* ponton de la théière */
  s += S('M424,656H784L806,684H402Z', '#d99a5b', { w: 6 }) + S('M402,684H806V704H402Z', '#a8683a', { w: 6 }) + L('M470,658L456,682M540,658L532,682M604,658V682M668,658L676,682M738,658L752,682', 3.4);

  /* étals flottants */
  const etal = (x, y, k, c1, c2, t, inv) => G(`translate(${x},${y}) scale(${k})`, G('', L('M-84,-20V-150M84,-20V-150', 13) + L('M-84,-20V-150M84,-20V-150', 6, '#d99a5b') + S('M-92,-66H92V-26H-92Z', '#ffe3b8', { w: 6, omb: '#d9a37a', od: [0, 12] }) + t + S('M-120,-34C-60,-14 60,-14 124,-40C116,6 70,22 0,22S-104,8 -120,-34Z', c2, { w: 7, omb: mix(c2, '#4a1f5a', .4), od: [0, 16] }) + S('M-104,-140L-84,-196H84L104,-140C92,-122 74,-122 63,-138C52,-122 32,-122 21,-138C10,-122 -10,-122 -21,-138C-32,-122 -52,-122 -63,-138C-74,-122 -92,-122 -104,-140Z', '#fff6e0', { w: 7, in: A('M-104,-120L-104,-146L-84,-200H-50L-62,-120ZM-21,-120V-146L-17,-200H17L21,-146V-120ZM62,-120L50,-200H84L104,-146V-120Z', c1) + A('M-120,-150H120V-110H-120Z', '#7a3a5a', 'opacity=".18"') }), 'anim-flotte'));
  const fruits = (l) => l.map(q => S(cercle(q[0], q[1], q[2]), q[3], { w: 4 }) + T([q[0] - q[2] * .5, q[1], q[0] - q[2] * .4, q[1] - q[2] * .4, q[0], q[1] - q[2] * .6], 4, '#fff')).join('');
  s += etal(98, 690, 1.05, '#ff5a45', '#4fb5d8', fruits([[-66, -76, 14, '#ff9a2e'], [-40, -76, 14, '#ff9a2e'], [-53, -96, 14, '#ff9a2e'], [-4, -76, 13, '#e8405a'], [20, -76, 13, '#e8405a'], [8, -94, 13, '#7fc957']]) + S('M40,-68C44,-96 80,-100 86,-86C70,-84 62,-74 60,-62Z', '#ffe45c', { w: 4 }));
  s += etal(1090, 694, 1.1, '#19b5b0', '#ffc531', S('M-76,-64L-70,-92H-42L-36,-64Z', '#e8b06a', { w: 4 }) + S('M-80,-90C-80,-116 -32,-116 -32,-90Z', '#ff8fb0', { w: 4 }) + S('M-16,-64L-12,-88H12L16,-64Z', '#e8b06a', { w: 4 }) + S('M-20,-86C-18,-110 18,-110 20,-86Z', '#fff6e0', { w: 4 }) + S(cercle(0, -106, 7), '#e8405a', { w: 4 }) + S('M34,-64L40,-96H72L78,-64Z', '#fff', { w: 4 }) + mots('£1', 56, -88, 14, 3.4, INK)) ;
  s += etal(890, 668, .72, '#8250bd', '#ff8a5a', fruits([[-50, -78, 16, '#7fc957'], [-16, -78, 16, '#7fc957'], [-33, -102, 16, '#7fc957'], [36, -78, 17, '#ff9a2e'], [70, -78, 14, '#e8405a']]));
  s += A('M0,690H1200V760H0Z', '#5fc9c4') + G('', houle(702, 100, 11, '#5fc9c4', '#2a8f94', 3.6, 770), 'anim-vague');
  /* guirlande de tasses */
  s += L('M-10,250Q200,330 440,214M700,206Q940,320 1210,240', 4, ik) + [[70, 282], [160, 296], [250, 292], [338, 262], [790, 246], [890, 276], [1000, 284], [1110, 266]].map((p, i) => G(`translate(${p[0]},${p[1]}) rotate(${i % 2 ? 12 : -10})`, L('M14,8Q28,8 26,18Q24,26 12,26', 7, ik) + S('M-18,2H18Q16,34 6,36H-6Q-16,34 -18,2Z', ['#fff6e0', '#ff8fb0', '#8fe0d4', '#ffe08a'][i % 4], { w: 4.4, ink: ik }))).join('');
  /* quai-nappe */
  s += sol(728, '#ffe9cc', '#f3cfae', 604, 470, { n: 15, r: 4, w: 3.4 }) + S('M-10,716H1210V738H-10Z', '#fff8ea', { w: 6, omb: '#e8b99a', od: [0, 9] });
  /* premier plan : pot de marmelade géant avec fourmi-pirate, scone-coussin, chat dans la théière */
  s += G('translate(118,866)', S('M-66,-128C-84,-110 -84,-20 -66,0H66C84,-20 84,-110 66,-128Z', '#ffa62b', { w: 7, omb: '#e0641c', od: [18, 6], in: T([-52, -20, -60, -60, -50, -106], 11, '#fff0b8') }) + S('M-52,-92H52V-28H-52Z', '#fff6e0', { w: 5 }) + S(cercle(0, -60, 22), '#ff9a2e', { w: 5 }) + L('M0,-78V-42M-16,-70L16,-50M-16,-50L16,-70', 4, '#fff0c4') + S('M-78,-126C-76,-160 76,-160 78,-126L62,-134L48,-120L32,-134L16,-120L0,-134L-16,-120L-32,-134L-48,-120L-62,-134Z', '#fff6e0', { w: 6, in: A('M-90,-150H90V-142H-90ZM-90,-132H90V-125H-90ZM-56,-170H-46V-110H-56ZM-26,-170H-16V-110H-26ZM4,-170H14V-110H4ZM34,-170H44V-110H34Z', '#ff5a45', 'opacity=".7"') }));
  s += G('translate(1070,866)', S('M66,-50C104,-60 104,-104 76,-104L70,-92C86,-88 82,-70 62,-68Z', '#6fb9e0', { w: 6 }) + S('M-78,-56C-104,-60 -106,-90 -122,-98L-104,-110C-88,-98 -88,-78 -66,-78Z', '#6fb9e0', { w: 6 }) + S('M-46,-104C-52,-128 -46,-146 -40,-156L-20,-140Q0,-146 20,-140L40,-156C48,-140 50,-124 46,-104Z', '#5a5470', { w: 6, omb: '#35304e' }) + S(cercle(-16, -120, 8), '#eaff7a', { w: 3.4 }) + S(cercle(18, -120, 8), '#eaff7a', { w: 3.4 }) + A(cercle(-14, -120, 2.4, 6) + cercle(20, -120, 2.4, 6), INK) + S('M-5,-110H7L1,-104Z', '#ff9fae', { w: 2.6 }) + S('M-60,-104H60C94,-70 90,-20 60,0H-60C-90,-20 -94,-70 -60,-104Z', '#6fb9e0', { w: 7, omb: '#3a7ab0', od: [20, 4], in: A('M-100,-60Q0,-40 100,-60V-44Q0,-24 -100,-44Z', '#fff6e0') + T([-66, -30, -74, -60, -56, -90], 9, '#e4f6ff') }) + L('M-40,-104V-94M-30,-104V-92M28,-104V-92M38,-104V-94', 9, '#5a5470'));
  return s;
};

/* roue dentée : n dents, r rayon, moyeu ajouré */
function roue(x, y, r, n, c, o) {
  o = Object.assign({ w: 6, ink: INK, bras: 5, sens: '', h: .16 }, o);
  let p = [];
  for (let i = 0; i < n; i++) for (const [a, k] of [[-.26, 1], [-.16, 1 + o.h], [.16, 1 + o.h], [.26, 1]]) { const t = (i + a) / n * 6.2832; p.push(Math.cos(t) * r * k, Math.sin(t) * r * k); }
  let s = S(poly(p), c, { w: o.w, ink: o.ink }) + L(cercle(0, 0, r * .86), o.w * .6, mix(c, o.ink, .5));
  if (o.bras) for (let i = 0; i < o.bras; i++) { const a = i / o.bras * 6.2832, b = a + 6.2832 / o.bras * .72, P = (t, k) => f(Math.cos(t) * r * k) + ',' + f(Math.sin(t) * r * k); s += S(`M${P(a, .36)}L${P(a + .04, .72)}A${f(r * .72)},${f(r * .72)} 0 0 1 ${P(b, .72)}L${P(b - .1, .36)}A${f(r * .36)},${f(r * .36)} 0 0 0 ${P(a, .36)}Z`, o.fond || mix(c, o.ink, .72), { w: o.w * .6, ink: o.ink }); }
  s += S(cercle(0, 0, r * .2), mix(c, '#ffffff', .4), { w: o.w * .8, ink: o.ink });
  return `<g transform="translate(${x},${y})"><g class="anim-roue${o.sens}">${s}</g></g>`;
}

SC.clock = () => {
  const ik = '#7a4a4a', al = alea(66), tr = degrade('#c4603a', 330, 0, 22, 8, .42), th = trame('#3a1f3a', 10, 2.7, .5);
  let s = tr.def + th.def + ciel([['#f2a04e', 0], ['#f9bd62', 170], ['#fdd98a', 320], ['#fff0be', 460]]) + A('M0,0H1200V330H0Z', tr.url);
  /* engrenages du ciel, pâles */
  s += roue(160, 200, 130, 16, '#f7c877', { w: 3.4, ink: '#d99a55', fond: '#f9b968', bras: 6 }) + roue(1060, 170, 160, 18, '#f7c877', { w: 3.4, ink: '#d99a55', fond: '#f9b968', bras: 7, sens: ' inverse' }) + roue(900, 60, 74, 12, '#f7c877', { w: 3.4, ink: '#d99a55', fond: '#f9b968' });
  const n = { c: '#fffaf0', omb: '#ecc9b4', ink: '#b5806a', w: 4 };
  s += G('', nuage([-60, 520, -40, 440, 30, 430, 50, 360, 130, 340, 190, 380, 210, 440, 280, 460, 310, 530], n) + nuage([880, 500, 900, 430, 960, 420, 980, 350, 1060, 320, 1130, 360, 1150, 420, 1220, 440, 1260, 510], n), 'anim-nuage');
  s += A('M0,590H1200V760H0Z', '#3fa39a') + reflets(al, 12, 0, 1150, 600, 680, '#ffe9b0', 5);
  /* quartiers de cuivre, vert-de-gris et cheminées */
  const m = (q, c, o) => facade(q, Object.assign({ c, ink: ik, w: 4, fen: '#5a4a6a' }, o));
  const chem = (x, y, l, h, c) => S(`M${x},${y}L${x + l * .12},${y - h}H${x + l * .88}L${x + l},${y}Z`, c, { w: 4, ink: ik, omb: mix(c, '#3a1f4a', .4), od: [l * .3, 0], in: L(`M${x},${y - h * .3}h${l}M${x},${y - h * .62}h${l}`, 3, ik) }) + S(boite(x - 4, y - h - 12, l + 8, 14), '#ffd98a', { w: 4, ink: ik });
  s += chem(30, 470, 50, 200, '#c9705a') + chem(248, 640, 40, 290, '#5fae9a') + chem(928, 640, 44, 320, '#c9705a') + chem(1118, 450, 52, 200, '#5fae9a');
  s += m([-20, 720, 96, 712, 104, 420, 0, 410], '#e8a05a', { rows: 4, g: 2, toit: { c: '#4f9f8f', h: 60 } }) + m([110, 716, 216, 710, 214, 490, 122, 484], '#d9785a', { rows: 3, g: 3, volet: '#4f9f8f', toit: { c: '#7a4a6a', h: 54, chem: 1 } }) + m([226, 716, 320, 710, 314, 560, 232, 556], '#f2c46a', { rows: 2, g: 4, toit: { c: '#4f9f8f', h: 46 } });
  s += m([1104, 712, 1222, 720, 1204, 396, 1100, 404], '#e8a05a', { rows: 4, g: 5, toit: { c: '#7a4a6a', h: 66 } }) + m([986, 712, 1090, 716, 1082, 470, 990, 476], '#f2c46a', { rows: 3, g: 6, volet: '#c9583f', toit: { c: '#4f9f8f', h: 56, chem: 1 } }) + m([884, 712, 972, 714, 968, 556, 890, 558], '#d9785a', { rows: 2, g: 7, toit: { c: '#7a4a6a', h: 46 } });
  s += cable('M200,560H270V640H330', 16, '#c98a4a', ik, 7) + cable('M1010,540H930V630H872', 16, '#c98a4a', ik, 7);

  /* la Grande Horloge : tour qui surplombe, mâchoire d'engrenages */
  s += roue(410, 560, 92, 14, '#c9705a', { w: 7, bras: 5 }) + roue(810, 596, 78, 12, '#4f9f8f', { w: 7, bras: 5, sens: ' inverse' });
  s += S('M440,724L470,440H740L770,724Z', '#e8a24e', { w: 9, omb: '#a85f3a', od: [44, 0], in: A('M680,430H790V730H716Z', th.url) + L('M462,520H750M452,610H762', 5) + A(boucle(9, i => cercle(480 + i * 32, 505, 4) + cercle(474 + i * 33, 596, 4)), '#7a3f2a') });
  s += S(cercle(604, 316, 196), '#c9803a', { w: 10, omb: '#8a4a2f', od: [14, 14] }) + A(boucle(24, i => cercle(603 + Math.cos(i * .2618) * 180, 315 + Math.sin(i * .2618) * 180, 5)), '#ffe08a') + S(cercle(604, 316, 164), '#fff3d4', { w: 7, omb: '#e2bf94', od: [-14, -14] });
  /* chiffres, quartiers colorés de la journée */
  s += A('M604,316L604,196A120,120 0 0 1 724,316ZM604,316L604,436A120,120 0 0 1 484,316Z', '#ffd98a', 'opacity=".75"') + A('M604,316L724,316A120,120 0 0 1 604,436Z', '#a8d8d0', 'opacity=".75"') + A('M604,316L484,316A120,120 0 0 1 604,196Z', '#f7b0a4', 'opacity=".7"');
  s += boucle(12, i => { const a = i * .5236; return i % 3 ? L(`M${f(604 + Math.cos(a) * 136)},${f(316 + Math.sin(a) * 136)}L${f(604 + Math.cos(a) * 150)},${f(316 + Math.sin(a) * 150)}`, 8) : ''; }) + mots('12', 604, 166, 28, 7, INK) + mots('3', 742, 302, 28, 7, INK) + mots('6', 604, 438, 28, 7, INK) + mots('9', 464, 302, 28, 7, INK);
  s += roue(604, 316, 52, 10, '#ffc531', { w: 5, bras: 0 });
  s += `<g class="anim-aiguille" style="transform-origin:604px 316px">` + S('M594,340L598,220L584,216L604,176L624,216L610,220L614,340Z', '#c4405a', { w: 5 }) + '</g>' + G('rotate(118 604 316)', S('M593,334L597,250C580,240 588,216 604,214S628,240 611,250L615,334Z', '#33406e', { w: 5 })) + S(cercle(604, 316, 13), '#ffe08a', { w: 5 });
  /* toit-tourelle et coucou-crabe */
  s += L('M604,124V44', 9) + S('M584,124L596,84H612L624,124Z', '#ffc531', { w: 5 }) + S('M566,66H640L626,82H580Z', '#ff8a2b', { w: 5 }) + S('M606,60V28C626,32 634,46 634,60Z', '#fff6e0', { w: 4.6 }) + S('M600,60V34L580,60Z', '#fff6e0', { w: 4.6 }) + S(cercle(492, 128, 12), '#ffc531', { w: 5 }) + S(cercle(716, 128, 12), '#ffc531', { w: 5 });
  s += S('M480,142C530,110 678,110 728,142L700,160Q604,130 508,160Z', '#4f9f8f', { w: 7, omb: '#2f6f70' });
  s += S('M546,474H662V560H546Z', '#5a2f3a', { w: 7 }) + S('M546,474L518,486V572L546,560Z', '#4f9f8f', { w: 5 }) + S('M662,474L690,486V572L662,560Z', '#4f9f8f', { w: 5 }) + S('M530,474L604,430L678,474Z', '#c4405a', { w: 7, omb: '#8a2a4a' });
  s += L('M604,556L590,536L618,526L596,516', 6, '#c9d6dc') + `<g class="anim-flotte">` + L('M578,520L558,510M630,520L650,510', 7) + S('M546,512C532,500 538,482 552,484L550,496L562,490C566,504 558,514 546,512Z', '#ff5a45', { w: 4 }) + S('M662,512C676,500 670,482 656,484L658,496L646,490C642,504 650,514 662,512Z', '#ff5a45', { w: 4 }) + S('M572,530C570,500 638,500 636,530C634,548 574,548 572,530Z', '#ff5a45', { w: 5, omb: '#c4304a' }) + L('M592,508V496M616,508V496', 4) + S(cercle(592, 492, 7), '#fff', { w: 3.4 }) + S(cercle(616, 492, 7), '#fff', { w: 3.4 }) + A(cercle(593, 493, 3) + cercle(617, 493, 3), INK) + L('M596,528Q604,536 613,528', 3.6) + '</g>';
  /* porte et balancier */
  s += S('M548,724V640C548,600 660,600 660,640V724Z', '#5a2f3a', { w: 7 }) + `<g class="anim-pendule" style="transform-origin:604px 600px">` + L('M604,616V676', 7, '#ffd75e') + S(cercle(604, 688, 20), '#ffc531', { w: 5, omb: '#d07f22' }) + '</g>' + L('M548,640C548,600 660,600 660,640', 7);
  /* vapeur */
  s += G('', [[52, 246, 1], [268, 330, .7], [950, 300, .8], [1144, 226, 1]].map(v => G(`translate(${v[0]},${v[1]}) scale(${v[2]})`, S(lobes([-24, 0, -40, -24, -22, -46, 6, -54, 30, -40, 36, -16, 20, 2]) + 'Z', '#fffaf0', { w: 5, ink: '#b5806a', omb: '#ecc9b4' }) + S(lobes([20, -62, 12, -82, 32, -98, 54, -88, 56, -66, 40, -56]) + 'Z', '#fffaf0', { w: 5, ink: '#b5806a' }))).join(''), 'anim-nuage');
  /* quai de tôle rivetée */
  s += G('', houle(700, 90, 9, '#2f8f8c', '#1f5f66', 3.6, 760), 'anim-vague') + sol(728, '#ecd0a0', '#d9b680', 604, 420, { n: 11, r: 3, w: 4 }) + S('M-10,714H1210V736H-10Z', '#d99a55', { w: 6, omb: '#a8683a', od: [0, 9] }) + A(boucle(20, i => cercle(30 + i * 60, 725, 4)), '#7a3f2a') + A(boucle(22, i => cercle((i * 187) % 1190, 760 + (i * 61) % 120, 4)), '#d9b680');
  /* premier plan : réveil qui dort, manomètre, souris-mécano dans une botte de ressorts */
  s += G('translate(128,858) rotate(-6)', L('M-44,-6L-60,18M44,-6L60,18', 14) + S('M-60,-120C-84,-124 -86,-160 -58,-162C-38,-162 -28,-148 -28,-136Z', '#c9d6dc', { w: 6 }) + S('M60,-120C84,-124 86,-160 58,-162C38,-162 28,-148 28,-136Z', '#c9d6dc', { w: 6 }) + S(cercle(0, -70, 74), '#c4405a', { w: 8, omb: '#7a2a4a', od: [12, 10] }) + S(cercle(0, -70, 56), '#fff3d4', { w: 5 }) + L('M-34,-80Q-24,-70 -12,-80M12,-80Q24,-70 34,-80', 6) + S('M-12,-52Q0,-60 12,-52Q12,-32 0,-32T-12,-52Z', '#7a2440', { w: 4 }) + L('M0,-122V-112M50,-70H42M-50,-70H-42', 5) + mots('Z', 74, -196, 22, 5, '#fff', INK, 5) + mots('Z', 102, -236, 30, 6, '#fff', INK, 5));
  s += G('translate(1064,866)', S('M-66,-76L-54,0H70L82,-76Z', '#7a8a9a', { w: 7, omb: '#4a5570', od: [20, 0], in: L('M-70,-40H90', 4) }) + cable('M-40,-80C-60,-100 -20,-110 -40,-130S-20,-160 -44,-176', 6, '#c9d6dc', INK, 6) + S('M-14,-78C-24,-130 -4,-146 18,-146S60,-128 48,-78Z', '#b9a4b4', { w: 6, omb: '#8a7490' }) + S(cercle(-14, -148, 17), '#f7b9c4', { w: 5 }) + S(cercle(50, -148, 17), '#f7b9c4', { w: 5 }) + S('M-12,-126C-10,-156 46,-156 48,-126C46,-104 28,-94 18,-94S-10,-104 -12,-126Z', '#c9b4c4', { w: 6 }) + S('M-16,-134H52V-120H-16Z', '#8a4a2f', { w: 4 }) + S(cercle(4, -127, 12), '#8fe0e0', { w: 5 }) + S(cercle(32, -127, 12), '#8fe0e0', { w: 5 }) + A(cercle(5, -126, 4) + cercle(33, -126, 4), INK) + S(cercle(18, -108, 5), '#ff8fa0', { w: 3 }) + L('M52,-90L84,-128', 14) + L('M52,-90L84,-128', 6, '#c9b4c4') + G('translate(92,-142) rotate(40)', S('M-6,0V-34C-20,-40 -20,-60 -8,-66V-50H8V-66C20,-60 20,-40 6,-34V0Z', '#c9d6dc', { w: 5 })));
  return s;
};
SC.fog = () => {
  const ik = '#2c3560', al = alea(77), tr = degrade('#1f2a5c', 420, 0, 24, 9, .55), th = trame('#141a3c', 10, 2.7, .5);
  let s = tr.def + th.def + ciel([['#3a4a8a', 0], ['#5368a8', 190], ['#7488be', 340], ['#9fb0d2', 470]]) + A('M0,0H1200V420H0Z', tr.url);
  s += A(cercle(604, 226, 176), '#8fa3d4') + A(cercle(604, 226, 146), '#fff3cc') + A(cercle(560, 190, 22) + cercle(640, 280, 15) + cercle(660, 180, 10) + cercle(590, 300, 9), '#f0dca4');
  /* ville du fond, en silhouettes, fenêtres éveillées */
  s += A('M0,560V360h40v-50h20l20,-40l20,40h20v80h50v-60h60v40h30v-90l24,-60l24,60v110h50v-40h70v80h50v-50h40v60h200v-70h50v40h50v-90h30l26,-56l26,56h20v60h60v-70h70v-40h50v80h30v-120l20,-50l20,50v200h80V760H0Z', '#6377ae') + A(boucle(34, i => boite(16 + (i * 211) % 1160, 400 + (i * 47) % 130, 9, 13)), '#ffe08a');
  s += `<g class="anim-nuage">` + brume(-40, 400, 420, 40, '#c4d0e6', '.75') + brume(700, 430, 480, 44, '#c4d0e6', '.75') + brume(300, 350, 260, 26, '#dfe7f2', '.6') + '</g>';
  /* maisons hautes et maigres qui se penchent pour écouter */
  const m = (q, c, o) => facade(q, Object.assign({ c, ink: ik, w: 4.4, fen: '#33457e', cadre: '#d9d4f0' }, o));
  s += m([250, 720, 350, 712, 372, 330, 286, 316], '#8a7ab8', { rows: 5, g: 4, toit: { c: '#3a4478', h: 90, chem: 1 } }) + m([110, 726, 240, 720, 268, 260, 160, 240], '#6f8fb8', { rows: 6, g: 5, toit: { c: '#5a3f7a', h: 100 } }) + m([-50, 734, 96, 728, 140, 200, 20, 176], '#a07a9e', { rows: 6, g: 6, volet: '#5a3f7a', toit: { c: '#33406e', h: 110, chem: 1 } });
  s += m([862, 712, 960, 720, 930, 330, 846, 344], '#6f8fb8', { rows: 5, g: 7, toit: { c: '#5a3f7a', h: 86, chem: 1 } }) + m([972, 720, 1096, 726, 1052, 250, 946, 268], '#a07a9e', { rows: 6, g: 8, toit: { c: '#33406e', h: 100 } }) + m([1108, 728, 1250, 734, 1190, 180, 1070, 204], '#8a7ab8', { rows: 6, g: 9, volet: '#3a4478', toit: { c: '#5a3f7a', h: 112, chem: 1 } });
  /* viaduc de fer : il jaillit de la brume et passe au-dessus de nos têtes */
  s += S('M368,726L392,520H424L438,726ZM768,726L782,520H814L842,726Z', '#4a5590', { w: 6, omb: '#2f3a6c', od: [12, 0] }) + L('M388,690L430,600M388,600L430,690M790,690L826,600M790,600L826,690', 6, ik);
  s += S('M270,470C400,520 800,520 940,470L960,506C800,566 400,566 250,506Z', '#5a66a4', { w: 7, omb: '#333e74', od: [0, 14], in: A(boucle(17, i => cercle(290 + i * 40, 522 + 22 * Math.sin(i / 16 * 3.14), 3.6)), '#aab6e0') });
  s += L('M262,488C400,540 800,540 948,488', 4, '#aab6e0');
  /* cône de lumière puis tramway-poisson-chat */
  s += A('M560,430L240,760H968L648,430Z', '#fff0a8', 'opacity=".26"') + A('M578,430L400,760H808L630,430Z', '#fff0a8', 'opacity=".36"');
  s += L('M560,196L600,150M648,196L608,150M480,146Q604,166 730,146', 6) + S('M540,196H668V210H540Z', '#8a93bc', { w: 5 });
  s += S('M448,236C470,196 738,196 760,236V476C748,504 460,504 448,476Z', '#ff6a4a', { w: 9, omb: '#b83a4e', od: [30, 6], in: A('M430,352H780V392H430Z', '#fff0cf') + A('M700,190H780V510H716Z', th.url) + T([466, 460, 462, 330, 476, 244], 12, '#ffb49a') });
  s += S('M444,232C470,180 738,180 764,232C740,222 470,222 444,232Z', '#fff0cf', { w: 7, omb: '#d9b59a', od: [0, 9] });
  s += S('M474,250C500,236 708,236 734,250V340H474Z', '#fff2a0', { w: 6, in: A('M460,300H760V350H460Z', '#ffd766') + A('M508,346C506,310 514,296 530,296S554,310 552,346ZM660,346C658,316 666,304 680,304S702,316 700,346Z', '#5a3f7a') + A(cercle(530, 284, 15) + cercle(680, 292, 14), '#5a3f7a') + A('M506,280H554V286H506ZM514,282C514,258 546,258 546,282ZM666,268H694V290H666Z', '#33406e') }) + L('M560,240V340M648,240V340', 7);
  s += S(boite(536, 206, 136, 30, 6), '#22284e', { w: 5 }) + mots('24 FOG LANE', 604, 214, 14, 3, '#ffe27a');
  /* phare-lanterne, moustaches de laiton, sourire-pare-chocs */
  s += S(cercle(604, 418, 42), '#ffc531', { w: 7, omb: '#d07f22', od: [8, 8] }) + S(cercle(604, 418, 29), '#fffce4', { w: 5 }) + A(cercle(604, 418, 19), '#fff') + S(cercle(490, 428, 16), '#ffe08a', { w: 5 }) + S(cercle(718, 428, 16), '#ffe08a', { w: 5 });
  s += T([566, 440, 520, 470, 470, 456, 430, 474], 11) + T([642, 440, 688, 470, 738, 456, 778, 474], 11) + T([566, 430, 510, 440, 450, 424, 412, 432], 9) + T([642, 430, 698, 440, 758, 424, 796, 432], 9);
  s += S('M478,476Q604,520 730,476L720,506Q604,544 488,506Z', '#e4e9f6', { w: 6, omb: '#a4add0', in: L('M520,480V520M562,488V530M604,490V534M646,488V530M688,480V520', 4) });
  /* bancs de brume du plan moyen */
  s += `<g class="anim-nuage">` + brume(-60, 600, 380, 56, '#c9d5ea', '.92') + brume(820, 610, 420, 58, '#c9d5ea', '.92') + '</g>' + `<g class="anim-vague">` + brume(320, 650, 420, 46, '#dfe7f3', '.94') + '</g>' + A('M0,680C120,660 260,690 400,676S700,694 840,676S1100,664 1200,682V760H0Z', '#dfe7f3');
  /* réverbères */
  const rev = (x, y, k, inv) => G(`translate(${x},${y}) scale(${inv ? -k : k},${k})`, A(cercle(46, -338, 74), '#ffe08a', 'opacity=".28"') + A(cercle(46, -338, 46), '#ffe9a8', 'opacity=".45"') + L('M0,0V-300C0,-380 46,-400 46,-372', 17) + L('M0,0V-300C0,-380 46,-400 46,-372', 8, '#4a6f8a') + S('M-20,0L-12,-44H12L20,0Z', '#4a6f8a', { w: 6 }) + S('M22,-364H70L62,-312H30Z', '#fff3b0', { w: 6, omb: '#ffc94f', od: [10, 0] }) + S('M16,-362L46,-388L76,-362Z', '#4a6f8a', { w: 6 }) + L('M0,-250H-28M0,-250H26', 9));
  s += rev(206, 770, .92) + rev(1000, 770, .92, 1);
  /* pavés mouillés */
  s += sol(738, '#a9b4d0', '#93a0c2', 604, 420, { n: 17, r: 5, w: 3.4 }) + S('M-10,724H1210V746H-10Z', '#d4dcec', { w: 6, omb: '#8a97ba', od: [0, 9], ink: ik }) + A('M480,752H728L790,900H418Z', '#c9cfda', 'opacity=".6"') + reflets(al, 9, 40, 1100, 770, 880, '#d4dcec', 5);
  /* premier plan : panneau qui se contredit, chien-détective, boîte aux lettres bavarde */
  s += G('translate(106,874)', S('M-9,0V-206H9V0Z', '#4a6f8a', { w: 6 }) + S('M-70,-196H60L84,-176L60,-156H-70Z', '#fff6e0', { w: 6 }) + mots('HERE', -4, -187, 21, 4.6, INK) + S('M72,-144H-50L-74,-124L-50,-104H72Z', '#ffc531', { w: 6 }) + mots('THERE', 8, -134, 20, 4.4, INK) + S('M-60,-92H50L70,-74L50,-56H-60Z', '#ff8fa8', { w: 6 }) + mots('WHERE?', -4, -83, 17, 4, INK));
  s += G('translate(1050,872)', S('M-52,0V-150C-52,-196 52,-196 52,-150V0Z', '#e8405a', { w: 7, omb: '#9a2448', od: [18, 0] }) + S('M-62,-6H62V10H-62Z', '#33406e', { w: 6 }) + S('M-60,-150C-56,-204 56,-204 60,-150Z', '#e8405a', { w: 7, omb: '#9a2448', od: [18, 0] }) + S('M-34,-128H34V-110Q0,-98 -34,-110Z', '#33142c', { w: 5 }) + S('M-18,-120L22,-126L34,-98L-6,-90Z', '#fff6e0', { w: 4 }) + S('M2,-109l6,-6l6,6l-6,7Z', '#ff5a45', { w: 0 }) + S('M-26,-80H26V-34H-26Z', '#fff6e0', { w: 4 }) + L('M-16,-66H16M-16,-56H10M-16,-46H14', 3.6) + S(cercle(-18, -148, 9), '#fff', { w: 4 }) + S(cercle(18, -148, 9), '#fff', { w: 4 }) + A(cercle(-15, -146, 4) + cercle(21, -146, 4), INK));
  s += G('translate(312,770) scale(.8)', S('M-46,0C-52,-40 -30,-62 0,-62S46,-40 40,0Z', '#c98a4e', { w: 7, omb: '#8a5434' }) + S('M-34,-84C-36,-112 30,-118 38,-90L62,-84C70,-74 58,-62 40,-62C20,-54 -30,-58 -34,-84Z', '#e0b27a', { w: 7 }) + S('M-30,-88C-52,-86 -56,-56 -40,-46C-28,-52 -22,-70 -18,-86Z', '#8a5434', { w: 6 }) + S(cercle(62, -82, 7), INK, { w: 0 }) + A(cercle(18, -88, 4.6), INK) + S('M-40,-98C-30,-132 34,-136 44,-104C60,-104 60,-94 44,-94C14,-102 -14,-100 -44,-90Z', '#5fae9a', { w: 6 }) + S('M-34,-56Q4,-40 40,-58L42,-44Q4,-28 -38,-42Z', '#ffc531', { w: 5 }));
  return s;
};

SC.citadel = () => {
  const ik = '#4a4478', al = alea(88), tr = degrade('#171433', 460, 0, 26, 11, .7), th = trame('#3a3468', 10, 2.6, .45);
  let s = tr.def + th.def + ciel([['#2f2a5e', 0], ['#443a80', 200], ['#6350a0', 350], ['#8f74bf', 480]]) + A('M0,0H1200V460H0Z', tr.url);
  const n = { c: '#57498f', omb: '#3a306c', ink: '#1d1a3e', w: 5, od: [10, 22] };
  /* œil du cyclone */
  s += T([-40, 120, 200, 40, 460, 30, 760, 40, 1000, 90, 1240, 200], 44, '#6b5aa8') + T([1240, 330, 1000, 250, 860, 240, 780, 260], 26, '#7a68b8') + T([-40, 330, 160, 260, 330, 230, 430, 250], 26, '#7a68b8');
  s += G('', nuage([-80, 330, -50, 240, 30, 220, 40, 140, 130, 90, 220, 110, 250, 180, 320, 200, 340, 260, 400, 290, 420, 340], n) + nuage([800, 300, 830, 230, 900, 220, 920, 130, 1010, 80, 1100, 110, 1130, 180, 1220, 200, 1270, 310], n), 'anim-nuage');
  /* éclairs : deux griffures franches */
  const ecl = (p, w) => S(p, '#fff7b0', { w: w || 7, ink: '#ffb52e' });
  s += ecl('M196,330L130,470L176,462L116,600L250,430L200,440L262,330Z') + ecl('M1010,300L960,420L1000,414L930,560L1070,390L1020,398L1090,290Z') + ecl('M900,130L880,190L900,188L872,250L930,176L908,178L930,130Z', 5);
  s += A('M0,590H1200V760H0Z', '#3a3f7e') + S('M-20,640L40,590L90,616L150,560L210,610L300,590L380,650V740H-20ZM1220,640L1160,580L1110,612L1050,556L980,606L900,590L830,650V740H1220Z', '#5a4f92', { w: 5, ink: '#1d1a3e', omb: '#3f3672', od: [14, 0] });
  /* la Citadelle : orgue de porcelaine, tuyaux bouchés */
  const P = '#f3f0f8', O = '#b9afd6';
  const tour = (x, l, h, k) => S(`M${x - l},720L${x - l * .8},${h}H${x + l * .8}L${x + l},720Z`, P, { w: k || 6, omb: O, od: [l * .55, 0], in: A(`M${x + l * .35},${h}H${x + l}V720H${x + l * .4}Z`, th.url) }) + S(`M${x - l * .95},${h}L${x - l * .8},${h - 26}H${x + l * .8}L${x + l * .95},${h}Z`, '#d4ccea', { w: k || 6, omb: '#9a8fc4', od: [l * .5, 0] }) + S(`M${x - l * .62},${h - 26}L${x - l * .5},${h - 26 - l * 1.1}Q${x},${h - 40 - l * 1.3} ${x + l * .5},${h - 26 - l * 1.1}L${x + l * .62},${h - 26}Z`, '#d9a066', { w: k || 6, omb: '#a86a44', od: [l * .3, 0], in: A(cercle(x - l * .2, h - 26 - l * .4, l * .07) + cercle(x + l * .1, h - 26 - l * .8, l * .06) + cercle(x + l * .02, h - 26 - l * .3, l * .05), '#8a5230') });
  s += tour(330, 34, 430, 5) + tour(878, 34, 430, 5) + tour(394, 42, 350, 6) + tour(814, 42, 350, 6) + tour(466, 48, 276, 6) + tour(742, 48, 276, 6);
  s += S('M508,726L534,170H674L700,726Z', P, { w: 8, omb: O, od: [48, 0], in: A('M640,160H710V730H664Z', th.url) + T([548, 640, 556, 400, 562, 220], 11, '#ffffff') }) + S('M520,170L536,136H672L688,170Z', '#d4ccea', { w: 7, omb: '#9a8fc4', od: [30, 0] });
  s += S('M556,136L564,60Q604,36 644,60L652,136Z', '#d9a066', { w: 7, omb: '#a86a44', od: [18, 0], in: A(cercle(584, 110, 5) + cercle(610, 80, 4) + cercle(600, 122, 3.4) + cercle(626, 104, 4), '#8a5230') });
  /* masque sans bouche au-dessus de la porte */
  s += S('M524,300C524,236 684,236 684,300C684,372 650,420 604,430C558,420 524,372 524,300Z', '#ffffff', { w: 7, omb: '#cfc6e4', od: [22, 6] }) + S('M546,312Q566,292 588,314Q568,328 546,312ZM662,312Q642,292 620,314Q640,328 662,312Z', '#2b2553', { w: 0 }) + T([538, 290, 562, 274, 592, 292], 8, '#6b3fa0') + T([670, 290, 646, 274, 616, 292], 8, '#6b3fa0') + A(cercle(566, 312, 4) + cercle(642, 312, 4), '#ffe27a') + T([604, 316, 598, 346, 606, 356], 5, '#a89cc8') + L('M566,384L584,396M642,384L624,396', 3.4, '#cfc6e4') + S('M592,252L604,224L616,252L604,268Z', '#8250bd', { w: 5 });
  /* porte-serrure */
  s += S('M516,726V560C516,470 692,470 692,560V726Z', '#d4ccea', { w: 7, omb: '#9a8fc4', od: [16, 0] }) + S('M534,726V566C534,494 674,494 674,566V726Z', '#4a3f82', { w: 6, in: L('M604,490V726', 5, '#1d1a3e') + L('M530,600H680M530,680H680', 5, '#2b2553') }) + S('M604,566C628,566 634,598 616,612L628,664H580L592,612C574,598 580,566 604,566Z', '#ffe27a', { w: 6 });
  /* la lézarde par laquelle un mot s'échappe */
  s += L('M664,440L650,470L668,488L654,512', 6) + L('M536,460L548,490L534,510', 5);
  /* bouteilles-prison lumineuses sur les remparts */
  const bout = (x, y, k, c, t, r) => G(`translate(${x},${y}) rotate(${r || 0}) scale(${k})`, A(cercle(0, -34, 52), c, 'opacity=".32"') + S('M-13,-86H13V-68C34,-60 36,-46 36,-30V-8Q36,0 26,0H-26Q-36,0 -36,-8V-30C-36,-46 -34,-60 -13,-68Z', c, { w: 6, in: T([-26, -12, -28, -36, -18, -56], 6, '#fff') + A('M20,-60H40V4H20Z', mix(c, INK, .3)) }) + S('M-11,-102H11L9,-82H-9Z', '#d9a066', { w: 5 }) + mots(t, 1, -40, t.length > 3 ? 13 : 16, 4, '#fff', INK, 5));
  s += S('M250,730L262,636H440V600H500V730ZM958,730L946,636H768V600H708V730Z', P, { w: 7, omb: O, od: [0, -26], in: L('M250,690H500M708,690H960M300,640V690M380,640V690M340,690V730M440,690V730M770,690V730M820,640V690M900,640V690M860,690V730', 3.4, '#a89cc8') }) + boucle(4, i => S(boite(262 + i * 44, 616, 26, 24), P, { w: 6 }) + S(boite(790 + i * 44, 616, 26, 24), P, { w: 6 }));
  s += `<g class="anim-flotte">` + bout(412, 600, .82, '#ff9a5a', 'YES', -4) + bout(476, 602, .8, '#7fe0d0', 'HI', 3) + bout(732, 602, .82, '#ffd75e', 'WHY', 3) + bout(796, 604, .78, '#ff8fc0', 'WE', -5) + bout(300, 618, .8, '#a8e07a', 'SING', 0) + bout(906, 618, .8, '#8fc0ff', 'FUN', 4) + '</g>';
  /* hautbans à haut-parleurs débranchés */
  s += L('M-20,440Q160,560 330,430M878,430Q1050,560 1220,440', 5, '#1d1a3e') + [[110, 500], [1096, 500]].map((p, i) => G(`translate(${p[0]},${p[1]}) scale(${i ? -1 : 1},1)`, S('M-10,0L-10,26L14,30L48,52V-24L14,-4Z', '#c9c2dc', { w: 6, omb: '#8f84b8' }) + L('M8,-14L44,46M44,-14L8,46', 9, '#ff5a45') + L('M-10,14C-36,14 -20,50 -44,56', 4)));
  /* bannières au doigt silencieux (un simple trait vertical sur un rond) */
  s += [[330, 470], [878, 470]].map(p => `<g class="anim-fanion">` + S(`M${p[0] - 20},${p[1]}H${p[0] + 20}V${p[1] + 96}L${p[0]},${p[1] + 78}L${p[0] - 20},${p[1] + 96}Z`, '#8250bd', { w: 5, omb: '#56308a' }) + A(cercle(p[0], p[1] + 34, 13), P) + L(`M${p[0]},${p[1] + 22}V${p[1] + 58}`, 7, '#ffc531') + '</g>').join('');
  /* esplanade de porcelaine fendillée */
  s += sol(728, '#dcd6ec', '#c6bede', 604, 460, { n: 13, r: 4, w: 3.6 }) + S('M-10,714H1210V738H-10Z', '#f7f4fc', { w: 6, omb: '#a89cc8', od: [0, 10] }) + A('M534,738H674L760,900H448Z', '#8250bd', 'opacity=".2"') + L('M210,800L250,816L240,846L280,860M930,780L966,800L956,826', 4, '#b4aad2');
  /* premier plan : bouteille brisée d'où s'envole un mot ; bouchon-sentinelle endormi */
  s += G('translate(140,868)', S('M-90,0C-104,-30 -96,-74 -60,-84L-30,-70L-20,-92L6,-72L30,-90L40,-60C64,-50 90,-46 110,-40L112,-14C70,-8 40,0 20,0Z', '#7fe0d0', { w: 7, omb: '#3f9fb0', od: [6, 14] }) + S('M110,-44L142,-52L146,-4L112,-10Z', '#d9a066', { w: 6, omb: '#a86a44' }) + L('M-60,-116L-76,-140M4,-122V-152M60,-104L82,-126', 7, '#ffe27a')) + `<g class="anim-flotte">` + mots('LOUD!', 158, 676, 44, 11, '#ffc531', INK, 11) + '</g>';
  s += G('translate(1070,866)', S('M-40,0L-48,-92C-46,-112 46,-112 48,-92L40,0Z', '#d9a066', { w: 7, omb: '#a86a44', od: [18, 0], in: A(cercle(-20, -20, 4) + cercle(10, -14, 3) + cercle(26, -40, 4) + cercle(-30, -44, 3), '#8a5230') }) + S('M-52,-92C-50,-140 50,-140 52,-92Q0,-78 -52,-92Z', '#8250bd', { w: 7, omb: '#56308a', od: [16, 0] }) + S(cercle(0, -134, 9), '#ffc531', { w: 5 }) + L('M-26,-66Q-16,-58 -6,-66M10,-66Q20,-58 30,-66', 5) + S('M-4,-42Q2,-48 10,-42Q10,-30 2,-30T-4,-42Z', '#5a2f3a', { w: 3.4 }) + L('M70,14V-176', 13) + L('M70,14V-176', 6, '#c9c2dc') + S('M58,-172L70,-212L82,-172Z', '#e4e9f6', { w: 5 }) + mots('Z', 22, -186, 20, 5, '#fff', INK, 5));
  return s;
};
SC.mer = () => {
  const al = alea(99), tr = degrade('#1d86c4', 330, 0, 22, 8, .5), t2 = degrade('#0d3f6b', 720, 900, 22, 7, .4), ik = '#4f7fa0';
  let s = tr.def + t2.def + ciel([['#34aee0', 0], ['#66cdec', 190], ['#a5e6f0', 340], ['#e2f8ea', 460]]) + rayons(230, 150, 90, 1300, 22, '#ffffff" opacity=".2', .1) + A('M0,0H1200V330H0Z', tr.url);
  s += A(cercle(230, 150, 74), '#fff3b0') + S(cercle(230, 150, 56), '#ffd84f', { w: 5, ink: '#e89a2e' });
  /* un cumulonimbus haut comme une montagne */
  s += G('', nuage([300, 560, 320, 480, 390, 460, 380, 380, 440, 330, 430, 250, 500, 190, 580, 130, 690, 140, 750, 200, 830, 220, 840, 300, 900, 350, 890, 420, 960, 460, 980, 560], { ink: ik, od: [26, 14], in: nuage([420, 560, 440, 500, 500, 480, 520, 410, 590, 370, 660, 400, 680, 470, 750, 490, 770, 560], { ink: '#9fc4d6', w: 3, omb: '#e4f2f6', od: [14, 10] }) }), 'anim-nuage');
  s += nuage([-60, 540, -40, 480, 20, 460, 50, 410, 120, 400, 170, 440, 190, 490, 250, 510, 270, 548], { ink: ik }) + nuage([950, 548, 970, 500, 1030, 480, 1050, 430, 1130, 410, 1180, 450, 1240, 470, 1260, 548], { ink: ik });
  s += A('M0,540H1200V910H0Z', '#1a9cc4') + A('M0,600C200,590 300,612 600,600S1000,590 1200,606V910H0Z', '#158ab5') + reflets(al, 26, 0, 1160, 552, 640, '#d4fbff', 5);
  /* la baleine-village : un hameau sur le dos, phare sur le nez */
  s += G('translate(600,566)', S('M-170,20C-190,-10 -210,-40 -246,-50C-226,-64 -200,-58 -186,-46C-190,-66 -180,-86 -160,-92C-164,-60 -150,-30 -120,-20C-60,-70 90,-80 150,-30C176,-10 180,10 178,24Z', '#4f76b0', { w: 6, ink: '#1f3f6e', omb: '#33558e', od: [4, 22] }) + S('M178,24C160,14 90,8 40,24Z', '#d4ecf4', { w: 4, ink: '#1f3f6e' }) + S(cercle(128, -6, 6), '#fff', { w: 3, ink: '#1f3f6e' }) + A(cercle(130, -5, 2.6), INK) +
    [[-70, -46, 32, '#ff8f6b'], [-30, -56, 28, '#ffd36b'], [8, -60, 34, '#fff0cf'], [46, -56, 26, '#7fd6c4']].map((h, i) => facade([h[0] - h[2] / 2, h[1], h[0] + h[2] / 2, h[1] - 1, h[0] + h[2] / 2 + 1, h[1] - 30 - i % 2 * 12, h[0] - h[2] / 2, h[1] - 30 - i % 2 * 12], { c: h[3], cols: 2, rows: 1 + i % 2, w: 2.6, ink: '#1f3f6e', g: i + 2, toit: { c: ['#e8604a', '#5a5f9a', '#e8604a', '#7d4a8a'][i], h: 22, n: 1 } })).join('') + S('M80,-52L84,-104H100L106,-46Z', '#fff6e0', { w: 3.4, ink: '#1f3f6e', in: A('M70,-92H110V-78H70ZM70,-66H110V-54H70Z', '#ff5a45') }) + S('M80,-104H104L92,-124Z', '#ff5a45', { w: 3.4, ink: '#1f3f6e' }) + G('', T([-112, -30, -112, -70, -134, -96, -152, -88], 9, '#fff', 0) + T([-112, -30, -110, -74, -88, -98, -70, -88], 9, '#fff', 0), 'anim-flotte'));
  s += T([400, 596, 500, 584, 620, 592, 700, 586, 800, 596], 9, '#eaffff');
  /* aiguilles de roche au loin, sentinelles à lunettes */
  s += S('M60,612C64,560 80,540 84,480C88,450 120,440 130,470C140,530 160,560 172,612Z', '#8a9fc4', { w: 4, ink: ik, omb: '#6a7fae', od: [22, 0], in: L('M96,500L104,560M130,540L126,590', 3.4, ik) }) + buissons([[108, 462, 70]], '#8fd0a0', ik, 4) + S('M1030,612C1040,570 1050,520 1050,470C1054,440 1094,436 1100,470C1104,520 1130,570 1140,612Z', '#8a9fc4', { w: 4, ink: ik, omb: '#6a7fae', od: [22, 0], in: L('M1070,500L1074,570M1100,530L1108,590', 3.4, ik) }) + buissons([[1074, 460, 76]], '#8fd0a0', ik, 4);
  s += T([40, 614, 110, 606, 200, 616], 7, '#eaffff') + T([1010, 614, 1080, 606, 1170, 616], 7, '#eaffff');
  /* houles successives, l'aileron est celui d'une petite sirène en bois : non, d'un canard */
  s += G('', houle(652, 140, 17, '#1383b0', '#0a4a78', 4), 'anim-vague') + G('', houle(706, 180, 24, '#1077a6', '#083f6a', 5), 'anim-vague lent');
  s += G('translate(960,704)', S('M-50,-14C-40,14 40,18 56,-10C64,-30 44,-38 32,-28C30,-32 34,-40 34,-48C34,-72 -2,-72 -2,-46C-2,-34 -10,-28 -26,-28C-36,-28 -44,-34 -54,-32Z', '#ffd84f', { w: 6, omb: '#e8963a', od: [6, 8] }) + S('M30,-56L54,-52L32,-42Z', '#ff8a2b', { w: 4.5 }) + A(cercle(18, -54, 4.4), INK) + S('M-6,-60C-4,-84 36,-84 38,-62L56,-60L50,-54L-6,-58Z', '#2b2740', { w: 4 }) + T([-30, -14, -6, -4, 14, -14], 5), 'anim-flotte');
  s += G('', houle(772, 230, 26, '#0f6c9a', '#073660', 5.6), 'anim-vague') + A('M0,770H1200V910H0Z', t2.url) + T([60, 822, 220, 812, 380, 826], 8, '#5fc4dc') + T([520, 838, 660, 826, 820, 840], 8, '#5fc4dc') + T([900, 816, 1020, 808, 1140, 820], 7, '#5fc4dc') + T([240, 874, 400, 866, 560, 878], 8, '#4fb0cf') + T([760, 880, 900, 870, 1080, 884], 8, '#4fb0cf');
  s += G('translate(196,790) rotate(-12)', S('M-15,-60H15V-38C38,-30 40,-14 40,4V30H-40V4C-40,-14 -38,-30 -15,-38Z', '#a8e8d8', { w: 6, omb: '#5fb5b0', od: [12, 0], in: S('M-18,-12H20V24H-18Z', '#fff6e0', { w: 4 }) + L('M-10,-2H12M-10,8H8', 3.4) }) + S('M-12,-78H12L10,-56H-10Z', '#d9a066', { w: 5 }), 'anim-flotte') + T([130, 806, 200, 796, 270, 810], 10, '#eaffff');
  s += mouette(420, 250, .8, ik) + mouette(480, 300, .55, ik) + mouette(860, 170, 1, ik) + mouette(930, 210, .6, ik);
  return s;
};

SC.plongee = () => {
  const al = alea(111), tr = degrade('#083a6a', 480, 900, 24, 10, .5), th = trame('#0a2f5a', 10, 2.6, .45), ik = '#0f4a78';
  let s = tr.def + th.def + ciel([['#58dce0', 0], ['#2fc0d2', 150], ['#1a9fc2', 330], ['#137fae', 500], ['#0f6697', 640]]);
  /* la surface vue d'en dessous */
  s += A('M0,0H1200V56C1120,84 1080,40 1000,60S880,90 800,58S660,40 600,64S460,90 400,56S260,40 200,62S60,84 0,54Z', '#c4faf0') + T([40, 84, 140, 98, 260, 80], 7, '#c4faf0') + T([420, 92, 560, 104, 700, 84], 7, '#c4faf0') + T([820, 90, 960, 100, 1100, 82], 7, '#c4faf0');
  s += A('M420,40H520L380,760H120ZM600,50H660L640,760H480ZM760,40H880L1060,760H800Z', '#d4fff6', 'opacity=".2"');
  /* lointains : aiguilles de corail, banc de poissons formant une flèche */
  s += A('M0,620C40,520 60,560 80,470C100,420 130,470 130,540C160,500 190,520 200,600C240,560 280,600 330,640V780H0ZM1200,600C1170,500 1140,540 1120,440C1100,400 1070,440 1070,520C1040,480 1010,500 1000,590C960,560 920,600 880,640V780H1200Z', '#1283ae');
  s += boucle(17, i => { const k = Math.floor(i / 2), x = 890 + k * 26, y = 250 + (i % 2 ? 1 : -1) * k * 13 + (i % 3) * 3; return A(`M${x},${y}q12,-10 24,0l10,-7v14l-10,-7q-12,10 -24,0Z`, '#0f6a9a'); });
  /* la cabine téléphonique engloutie : ça sonne encore */
  s += '<g transform="rotate(-7 604 700)">' + S('M456,726V694H752V726Z', '#a8283f', { w: 7 }) + S('M476,700V270H732V700Z', '#ff5a45', { w: 9, omb: '#a82a48', od: [34, 0], in: A('M690,260H740V710H690Z', th.url) }) + S('M462,272V236C500,200 708,200 746,236V272Z', '#ff5a45', { w: 8, omb: '#a82a48', od: [26, 6] }) + S(boite(504, 232, 200, 34, 5), '#fff6e0', { w: 5 }) + mots('TELEPHONE', 604, 241, 17, 4, INK);
  s += S('M508,296H700V676H508Z', '#0f5f86', { w: 6, in: A('M500,290H620L540,680H500Z', '#2f9fc0') + A('M640,290H670L590,680H560Z', '#2f9fc0', 'opacity=".7"') });
  /* la poulpe au téléphone, qui prend des notes */
  s += [['M570,590C530,610 556,660 522,664C512,650 530,644 534,652'], ['M592,600C570,640 600,664 566,678C552,670 566,656 576,662'], ['M622,600C644,640 610,664 640,678C656,670 640,656 632,662']].map(d => cable(d[0], 19, '#ff9a4f', INK, 10)).join('');
  s += S('M560,606C516,570 520,476 604,470C688,476 692,570 648,606Q604,626 560,606Z', '#ff9a4f', { w: 7, omb: '#d0603f', od: [16, 6], in: A(cercle(566, 500, 7) + cercle(584, 488, 5) + cercle(640, 494, 6), '#ffd08a') }) + S(cercle(580, 540, 18, 20), '#fff', { w: 5 }) + S(cercle(630, 540, 18, 20), '#fff', { w: 5 }) + A(cercle(585, 543, 8, 10) + cercle(635, 543, 8, 10), INK) + A(cercle(582, 538, 3) + cercle(632, 538, 3), '#fff') + S('M592,572Q606,582 620,572Q618,592 606,592T592,572Z', '#7a2440', { w: 4 });
  s += cable('M656,600C700,580 690,530 664,520', 16, '#ff9a4f', INK, 9) + S('M648,484C672,480 690,500 690,528C690,556 672,574 650,570L648,550L662,544C668,534 668,520 662,510L646,504Z', '#2b2740', { w: 5 }) + L('M662,574C640,600 690,620 664,650S690,672 676,684', 5);
  s += L('M572,290V680M636,290V680M504,390H704M504,484H704M504,582H704', 8) + L('M572,290V680M636,290V680M504,390H704M504,484H704M504,582H704', 3.4, '#ff7a62') + '</g>';
  s += L('M760,300Q782,316 776,344M784,280Q816,304 806,350M438,330Q416,350 424,376M412,316Q382,344 394,386', 7, '#fff6b0');
  /* anémones et coraux qui ont pris possession du toit */
  const corail = (x, y, k, c, r) => G(`translate(${x},${y}) rotate(${r || 0}) scale(${k})`, ['M0,0C-6,-50 -4,-80 -2,-120M-3,-40C-40,-50 -44,-80 -46,-110M-4,-70C30,-80 36,-100 34,-140M-44,-84C-64,-90 -70,-104 -70,-124M33,-104C54,-108 58,-124 58,-140'].map(d => L(d, 23) + L(d, 15, c) + L(d.replace(/M0,0/, 'M-3,-2'), 4, mix(c, '#ffffff', .5), 'stroke-dasharray="1 16"')).join(''));
  const anem = (x, y, k, c) => G(`translate(${x},${y}) scale(${k})`, '<g class="anim-flotte">' + [-46, -30, -15, 0, 15, 30, 46].map((a, i) => { const d = `M${a * .5},0Q${a * .9},-34 ${a * 1.2},${-62 - (i % 2) * 14}`; return L(d, 17) + L(d, 9, c); }).join('') + '</g>' + S('M-34,8C-34,-14 34,-14 34,8Z', mix(c, INK, .3), { w: 5 }));
  s += anem(516, 212, .9, '#ff9fd0') + anem(588, 200, .7, '#ffe08a') + corail(680, 204, .62, '#c98af0', 8);
  s += corail(250, 742, 1.25, '#ff8fa8') + corail(96, 760, 1.5, '#ffb84f', -6) + corail(948, 744, 1.3, '#c98af0', 6) + corail(1110, 760, 1.6, '#ff7a5e', 4) + corail(356, 736, .8, '#7fe0b0', 5) + corail(856, 736, .8, '#ffd75e');
  /* algues-rubans */
  s += '<g class="anim-algue">' + [[170, 750, 190, '#3fb58a'], [196, 754, 150, '#2f9f7a'], [1030, 752, 210, '#3fb58a'], [1004, 754, 160, '#2f9f7a']].map(a => S(`M${a[0] - 12},${a[1]}C${a[0] - 40},${a[1] - a[2] * .3} ${a[0] + 26},${a[1] - a[2] * .5} ${a[0] - 14},${a[1] - a[2]}C${a[0] + 44},${a[1] - a[2] * .6} ${a[0] - 6},${a[1] - a[2] * .3} ${a[0] + 12},${a[1]}Z`, a[3], { w: 5 })).join('') + '</g>';
  /* sable */
  s += S('M-20,736C160,712 380,742 604,728S1010,716 1220,738V920H-20Z', '#e9d9a4', { w: 6, ink: ik, omb: '#c9c08f', od: [0, -14] }) + boucle(8, i => T([30 + i * 150, 790 + (i * 53) % 80, 90 + i * 150, 780 + (i * 53) % 80, 150 + i * 150, 792 + (i * 53) % 80], 5, '#cfc190'));
  /* bénitier à dentier, botte hantée, bulles */
  s += G('translate(196,862)', S('M-84,-14C-90,-70 -40,-104 0,-104S90,-70 84,-14L64,-28L44,-12L22,-28L0,-12L-22,-28L-44,-12L-64,-28Z', '#b99af0', { w: 7, omb: '#7f62c4', od: [8, 10], in: L('M-54,-24L-40,-88M0,-20V-100M54,-24L40,-88', 5, '#6a4fae') }) + S('M-70,-22H70V6H-70Z', '#7a2440', { w: 5 }) + S(cercle(0, -8, 15), '#fff', { w: 5 }) + T([-8, -10, -4, -16, 4, -17], 4, '#c9d4f7') + S('M-88,0L-66,-14L-44,2L-22,-14L0,2L22,-14L44,2L66,-14L88,0C80,30 -80,30 -88,0Z', '#b99af0', { w: 7, omb: '#7f62c4', od: [6, 8] }) + S(cercle(-34, -108, 11), '#fff', { w: 5 }) + S(cercle(30, -110, 11), '#fff', { w: 5 }) + A(cercle(-31, -106, 5) + cercle(33, -108, 5), INK));
  s += G('translate(1010,862)', S('M-34,-110H30V-46C60,-44 84,-34 84,0H-34Z', '#8a5a46', { w: 7, omb: '#5a3440', od: [14, 0] }) + S('M-42,-126H38V-104H-42Z', '#c98a5a', { w: 6 }) + S('M-40,-4H88V14H-40Z', '#3a2f45', { w: 5 }) + L('M-6,-84L18,-76M-6,-66L18,-58', 5, '#ffd75e') + S('M-24,-128C-26,-168 24,-172 22,-128Z', '#7fe0b0', { w: 6 }) + S(cercle(-10, -148, 8), '#fff', { w: 4 }) + S(cercle(12, -150, 8), '#fff', { w: 4 }) + A(cercle(-8, -147, 3.4) + cercle(14, -149, 3.4), INK));
  s += [[430, 210, 12], [446, 160, 8], [420, 120, 16], [790, 230, 10], [806, 180, 14], [180, 360, 12], [196, 320, 7], [1060, 380, 12], [1046, 330, 18], [330, 520, 9], [890, 470, 10]].map(b => S(cercle(b[0], b[1], b[2]), '#a4f0ee', { w: 3.6, ink: ik }) + T([b[0] - b[2] * .5, b[1] + 1, b[0] - b[2] * .4, b[1] - b[2] * .4, b[0] + b[2] * .1, b[1] - b[2] * .6], b[2] * .35, '#fff')).join('');
  s += G('translate(300,300)', S('M-54,0C-30,-38 34,-38 52,-4L84,-28V30L52,6C34,38 -30,38 -54,0Z', '#ffc531', { w: 6, omb: '#e8862e', od: [4, 12], in: A('M-10,-50H8V50H-10ZM24,-50H36V50H24Z', '#fff6e0') }) + S(cercle(-28, -8, 9), '#fff', { w: 4 }) + A(cercle(-30, -7, 4), INK) + L('M-48,6Q-40,14 -32,8', 4) + T([-44, -24, -30, -26, -18, -18], 6), 'anim-flotte');
  return s;
};

SC.pont = () => {
  const al = alea(123), tr = degrade('#ff9f6a', 330, 0, 22, 8, .4), th = trame('#3a1f2a', 10, 2.7, .5);
  let s = tr.def + th.def + ciel([['#ffc27a', 0], ['#ffd694', 180], ['#ffe9b8', 330], ['#fff8dc', 450]]) + rayons(604, 440, 100, 1200, 22, '#fff6d0" opacity=".5', .08) + A('M0,0H1200V330H0Z', tr.url);
  const n = { c: '#fffdf4', omb: '#ffcfae', ink: '#d98f6a', w: 4 };
  s += G('', nuage([-60, 520, -30, 430, 40, 410, 60, 340, 150, 300, 230, 340, 250, 410, 330, 430, 380, 520], n) + nuage([830, 520, 860, 450, 930, 440, 950, 360, 1040, 330, 1120, 370, 1140, 430, 1230, 440, 1270, 520], n), 'anim-nuage');
  s += A('M0,508H1200V760H0Z', '#25a5c0') + G('', houle(540, 110, 9, '#1c93b4', '#0f6a92', 3.4, 760), 'anim-vague') + reflets(al, 20, 0, 1150, 560, 660, '#fff3c0', 5) + S('M856,512L880,470L904,486L930,440L966,500L980,512Z', '#8fc4a8', { w: 3, ink: '#4f8f92' });
  /* tête du macareux de proue, vue de dos : il monte la garde */
  s += '<g transform="translate(120,6) scale(.94)">' + S('M540,560C520,470 540,380 604,376C668,380 688,470 676,690H532Z', '#2b2740', { w: 8, omb: '#17142a', od: [26, 0], in: T([562, 520, 556, 460, 578, 404], 9, '#5a5480') }) + S('M536,500Q604,532 672,500L676,526Q604,560 532,526Z', '#ff5a45', { w: 6, in: A('M560,490H582V560H560ZM606,490H628V560H606ZM650,490H668V560H650Z', '#fff6e0') }) + S('M664,430C690,420 716,434 722,456C704,452 688,460 670,462Z', '#ff8a2b', { w: 6, in: A('M660,420H684V470H660Z', '#4a6fb0') }) + '</g>';
  /* étrave vue du pont : bastingages qui filent vers la proue */
  s += S('M-20,700C140,640 420,560 604,548C788,560 1068,640 1220,700V760H-20Z', '#c98a4e', { w: 7, omb: '#a8683a', od: [0, -10] });
  s += [0, 1].map(k => G(k ? 'translate(1208,0) scale(-1,1)' : '', [[30, 660, 62], [150, 622, 54], [262, 590, 47], [364, 566, 41], [456, 549, 35]].map(b => S(`M${b[0] - b[2] * .15},${b[1] + b[2] * .3}C${b[0] - b[2] * .3},${b[1] - b[2] * .5} ${b[0] - b[2] * .06},${b[1] - b[2] * .5} ${b[0] - b[2] * .14},${b[1] - b[2] * 1.4}H${b[0] + b[2] * .14}C${b[0] + b[2] * .06},${b[1] - b[2] * .5} ${b[0] + b[2] * .3},${b[1] - b[2] * .5} ${b[0] + b[2] * .15},${b[1] + b[2] * .3}Z`, '#ffe0a8', { w: 5, omb: '#d99a6a', od: [b[2] * .12, 0] })).join('') + S('M-20,560C140,540 420,490 606,476L606,497C420,512 140,568 -20,592Z', '#ff8a2b', { w: 6, omb: '#c4502f', od: [0, 10] }))).join('');
  /* LE porte-voix géant, pointé vers l'horizon */
  s += '<g transform="translate(-52,0)">' + S('M548,660L570,560H638L660,660Z', '#7a7796', { w: 7, omb: '#4f4c6c', od: [20, 0] }) + S('M524,652H684V676H524Z', '#5a5776', { w: 6 });
  s += '<g transform="rotate(9 604 500)">' + S('M468,300C476,372 540,440 566,566H642C668,440 732,372 740,300Z', '#ffc531', { w: 9, omb: '#d07f22', od: [54, 0], in: A('M700,290H750L660,580H620C640,450 690,380 700,290Z', th.url) + A('M480,440H730V456H480ZM500,520H700V534H500Z', '#a85f1f') + T([560, 500, 540, 420, 502, 350], 17, '#fff6cf') }) + S(cercle(604, 296, 142, 48), '#ffd75e', { w: 9, omb: '#e09a2e', od: [0, 10] }) + S(cercle(604, 294, 116, 34), '#6a2f1f', { w: 6, in: A(cercle(604, 312, 100, 30), '#8f4526') }) + S('M562,562H646L640,612H568Z', '#8a4a1f', { w: 7, omb: '#5a2a1a', od: [18, 0] }) + S('M574,612H634L626,640H582Z', '#33304a', { w: 7 }) + '</g></g>';
  /* notes d'écho qui flottent au-dessus */
  s += G('', S(cercle(520, 214, 12, 9), '#19b5b0', { w: 4.5 }) + L('M531,212V168L556,176', 6) + S(cercle(676, 190, 12, 9), '#ff5a45', { w: 4.5 }) + L('M687,188V140L712,148', 6) + S(cercle(728, 236, 11, 8), '#8250bd', { w: 4.5 }) + L('M738,234V192L758,198', 6), 'anim-flotte');
  /* mât de gauche, haubans, voile repliée en hamac où ronfle un matou */
  s += S('M206,730L214,-20H256L268,730Z', '#b9743f', { w: 8, omb: '#7d4526', od: [22, 0], in: L('M226,60L228,300M240,360L242,640', 4, '#7d4526') + A('M240,-20H270V740H246Z', th.url) }) + L('M204,120H268M204,132H268M204,144H268M204,560H270M206,572H270', 6, '#ffe0a8') + L('M204,114H268M204,150H268M204,554H270M206,578H270', 3);
  s += L('M-20,-20L208,96M-20,80L208,110M256,110L470,-20', 6);
  s += L('M930,-20L936,300M1220,190L1130,330', 6) + `<g class="anim-hamac" style="transform-origin:1040px 200px">` + S('M930,300C960,430 1090,440 1136,330C1110,480 960,470 930,300Z', '#19a5a0', { w: 7, omb: '#0f6f7f', od: [4, 14] }) + S('M962,372C966,322 1010,306 1044,326C1080,330 1100,350 1106,376C1070,410 1000,410 962,372Z', '#f08a3c', { w: 6, omb: '#c65a28' }) + S('M948,360C940,330 950,320 954,306L974,320H994L1012,306C1020,330 1016,360 1004,372C986,384 960,380 948,360Z', '#f08a3c', { w: 6 }) + L('M960,346Q967,352 974,346M986,346Q993,352 1000,346', 4) + S('M976,356H986L981,362Z', '#ffc9d0', { w: 3 }) + L('M1100,370C1140,360 1144,400 1124,410', 14) + L('M1100,370C1140,360 1144,400 1124,410', 6, '#f08a3c') + S('M930,300C950,400 1080,440 1136,330C1104,452 966,440 930,300Z', '#2fc4b8', { w: 6 }) + '</g>' + mots('Z', 1010, 268, 20, 5, '#fff', INK, 5) + mots('Z', 1040, 226, 28, 6, '#fff', INK, 6);
  /* plancher */
  let pl = '', cl = '';
  for (let i = -8; i <= 8; i++) { pl += `M${604 + i * 56},676L${604 + i * 118},910`; cl += cercle(604 + i * 74 + 14, 742, 3) + cercle(604 + i * 98 + 18, 834, 4); }
  s += S('M-20,720C200,690 420,674 604,674S1008,690 1220,720V920H-20Z', '#eec28a', { w: 7, omb: '#d9a468', od: [0, -12] }) + L(pl, 3.6, '#d3a06a') + L('M94,790L178,784M330,846L432,842M560,770H616M756,850L862,856M960,776L1040,784', 3.6, '#d3a06a') + A(cl, '#c9935c');
  s += S('M690,798L812,794L826,836L700,842Z', '#f7d6a4', { w: 4, ink: '#c9935c' }) + A(cercle(704, 806, 4) + cercle(800, 804, 4) + cercle(712, 832, 4) + cercle(810, 828, 4), '#c9935c');
  /* gouvernail à droite, réserve de marmelade à gauche */
  s += G('translate(1070,770)', S('M-30,110L-18,-10H18L30,110Z', '#8a5434', { w: 7, omb: '#5a3024', od: [14, 0] }) + boucle(8, i => G(`rotate(${i * 45 + 10} 0 -40)`, S('M-6,-94L-9,-146Q0,-158 9,-146L6,-94Z', '#ffe0a8', { w: 5 }) + L('M0,-54V-96', 13) + L('M0,-54V-96', 6, '#c98a4e'))) + cable(cercle(0, -40, 62), 15, '#c98a4e', INK, 12) + S(cercle(0, -40, 19), '#ffc531', { w: 6 }) + S(cercle(0, -40, 7), '#ff5a45', { w: 4 }));
  const pot = (x, y, k, c, o) => G(`translate(${x},${y}) scale(${k})`, S('M-34,-74C-42,-60 -42,-14 -34,0H34C42,-14 42,-60 34,-74Z', c, { w: 6 / k, omb: o, od: [12, 0], in: T([-26, -14, -30, -38, -24, -62], 7, '#fff3c4') }) + S('M-28,-52H28V-18H-28Z', '#fff6e0', { w: 4 / k }) + S(cercle(0, -35, 11), c, { w: 4 / k }) + S('M-40,-72C-38,-92 38,-92 40,-72L28,-78L14,-68L0,-78L-14,-68L-28,-78Z', '#fff6e0', { w: 5 / k, in: A('M-50,-86H50V-80H-50ZM-24,-100H-16V-60H-24ZM-4,-100H4V-60H-4ZM16,-100H24V-60H16Z', '#ff5a45', 'opacity=".75"') }));
  s += caisse(96, 872, 1.3, '#e0a868', mots('JAM?', -2, -57, 20, 5, INK)) + pot(62, 748, 1, '#ffa62b', '#e0641c') + pot(140, 746, .84, '#e8486e', '#a8284e') + pot(196, 878, .92, '#ffa62b', '#e0641c');
  s += L('M300,756C330,740 372,752 362,772S300,790 296,770S340,752 356,764', 13) + L('M300,756C330,740 372,752 362,772S300,790 296,770S340,752 356,764', 6, '#f0dcb0');
  return s;
};
const scene = id => svg('0 0 1200 900', 'scene scene-' + id, (SC[id] || SC.mer)(), 'preserveAspectRatio="xMidYMax slice"');

/* ───────── Vignettes d'îles pour la carte (220×180) ───────── */
const petit = (q, c, tc, h, o) => facade(q, Object.assign({ c, cols: 2, rows: 1, w: 2.6, fen: '#3f7fa8', g: q[0], toit: { c: tc, h, n: 1 } }, o));
const socle = (d, c, o2, w) => S(d, c, { w: w || 4, omb: mix(c, '#2a2a6a', .38), od: [10, 6], in: o2 || '' });
const IL = {
  hello: () => socle('M24,150C28,124 50,112 70,108C90,96 130,96 150,108C176,112 194,128 198,150Z', '#7cc46a') +
    petit([34, 138, 60, 136, 60, 108, 36, 110], '#ff8f6b', '#5a5f9a', 16) + petit([62, 128, 84, 127, 84, 98, 64, 99], '#ffd36b', '#e8604a', 15) + petit([148, 130, 172, 132, 170, 102, 148, 102], '#ffb3bd', '#3f8f9a', 16) + petit([168, 142, 192, 144, 190, 118, 168, 118], '#8fb7ea', '#e8604a', 14) +
    S('M90,146L99,52H129L140,146Z', '#fff6e0', { w: 4, in: A('M80,64H150V80H80ZM80,98H150V116H80Z', '#ff5a45') + A('M122,40H150V150H130Z', '#2a2350', 'opacity=".25"') }) + S('M92,54Q114,46 136,54L133,61Q114,54 95,61Z', '#3f4a78', { w: 3 }) + S('M102,50V32H126V50Q114,46 102,50Z', '#ffe98a', { w: 3 }) + S('M97,34C100,16 112,12 114,12S128,16 131,34Q114,28 97,34Z', '#ff5a45', { w: 3.4 }) + A(cercle(108, 88, 4, 5) + cercle(121, 88, 4, 5), INK) + S('M103,99Q114,103 126,99Q125,113 115,113T103,99Z', '#7a2440', { w: 2.6 }) +
    `<g class="anim-coucou" style="transform-origin:140px 66px">` + L('M130,70L146,58', 8) + L('M130,70L146,58', 4, '#b9743f') + S('M142,60C138,48 138,40 144,40C146,34 150,34 152,38C156,34 160,36 160,42C166,42 166,50 160,58C156,64 146,66 142,60Z', '#fff6e0', { w: 3 }) + '</g>' + S('M20,146Q110,136 202,146V156H20Z', '#f0d3a0', { w: 3.4 }),
  clan: () => socle('M20,152C22,96 44,70 66,74C80,50 150,44 164,74C190,80 200,116 202,152Z', '#a85f8f') + maisonCoque(48, 118, .34, '#4fb5a8', { ink: INK, w: 2.4 }) + maisonCoque(176, 122, .34, '#ffc94f', { ink: INK, w: 2.4, inv: -1 }) +
    S('M66,152C64,104 84,52 112,18C142,52 162,104 158,152Z', '#e8743c', { w: 4.6, omb: '#a83a4a', od: [12, 0], in: L('M80,152C78,110 92,62 112,24M96,152C96,110 102,62 112,24M128,152C130,110 122,62 112,24M144,152C146,110 134,62 112,24', 2, '#8a2f45') }) + S('M108,30L112,8L117,30V74H107Z', '#fff0cf', { w: 3 }) + S(cercle(92, 104, 10), '#ffe27a', { w: 3.4 }) + S(cercle(133, 104, 10), '#ffe27a', { w: 3.4 }) + S('M99,152V134Q112,116 125,134V152Z', '#19908f', { w: 3.4 }) + L('M146,92Q170,100 190,88', 2.4) + S('M154,95h12v14h-12ZM172,95h8v10h-8Z', '#ffc531', { w: 2.4 }) + S('M14,150Q110,138 206,150V157H14Z', '#ffdca2', { w: 3.4 }),
  bell: () => socle('M36,154C58,132 78,120 80,98C80,84 60,82 58,74H160C160,84 142,86 142,100C144,124 164,136 186,154Z', '#b99ac4', A('M84,96L142,86L142,94L86,106ZM82,122L148,106L150,114L78,132Z', '#ffe6c4')) + S('M50,78C64,64 156,64 170,78Q110,94 50,78Z', '#74c274', { w: 3.4 }) + petit([64, 76, 88, 78, 88, 52, 66, 52], '#ffd98a', '#5a6fc4', 16) + petit([134, 78, 158, 76, 156, 52, 134, 52], '#ffb3a0', '#5a6fc4', 16) +
    S('M88,80L92,34H130L134,80Q111,86 88,80Z', '#fff3dc', { w: 3.6, omb: '#c9a8c4', od: [9, 0] }) + S('M95,62V46C95,34 127,34 127,46V62Z', '#3a2f6e', { w: 3 }) + `<g class="anim-cloche" style="transform-origin:111px 40px">` + S('M111,40C121,40 121,54 126,62H96C101,54 101,40 111,40Z', '#ffc531', { w: 3 }) + S(cercle(111, 64, 3.4), '#8a4a1f', { w: 2 }) + '</g>' + S('M82,38L111,4L140,38Q111,46 82,38Z', '#e8604a', { w: 3.8, omb: '#a8324f', od: [9, 0] }) + L('M148,30Q158,40 156,52M160,22Q172,36 168,54M74,30Q64,40 66,50', 3.4, '#ffe27a') + S('M168,154C168,140 174,126 184,126S200,140 202,154Z', '#4fb5a0', { w: 3.4 }),
  vine: () => socle('M16,154C16,126 36,112 56,112H170C190,114 206,130 206,154Z', '#5fae5c') + buissons([[50, 128, 66], [176, 130, 60], [150, 120, 50]], '#3f9f58', INK, 3.4) + S('M62,152L66,128C56,90 60,56 88,42C112,32 136,44 138,74L136,128L142,152Z', '#cfc596', { w: 4, omb: '#8a8a66', od: [12, 0] }) + S('M116,48C146,34 184,52 194,86C178,78 150,84 128,82C112,76 110,58 116,48Z', '#ff9a3c', { w: 4, omb: '#c4583a', od: [-2, 9], in: A('M132,36H146Q140,60 150,92H134Q126,60 132,36Z', '#e8503f') }) + S('M126,82C146,86 170,82 186,92C172,100 142,100 128,92Z', '#d9762f', { w: 3.4 }) + S(cercle(100, 68, 13), '#f4ecc4', { w: 3.4 }) + S(cercle(100, 68, 8), '#2fc4b4', { w: 2.6 }) + A(cercle(101, 68, 3.6), INK) + S('M88,152V126Q98,112 109,126V152Z', '#113a3c', { w: 3.4 }) +
    S('M182,92C190,90 194,96 194,104L200,152H176Z', '#8fe8ea', { w: 3.2, omb: '#3fb5cf', od: [5, 0] }) + [[78, 44, -28], [96, 38, -4], [114, 42, 24]].map(p => fronde(p[0], p[1], .17, p[2], '#79c94f', INK, 3)).join('') + palmier(32, 134, 52, -6, 34, INK, 2.6) + S('M10,152Q110,142 210,152V158H10Z', '#e9d9a4', { w: 3.4 }),
  crumpet: () => S(cercle(110, 150, 100, 12), '#d99a5b', { w: 4 }) + [[48, 142, 0], [50, 128, -3], [47, 114, 3], [49, 101, -2]].map(p => G(`translate(${p[0]},${p[1]}) rotate(${p[2]})`, S('M-26,-5C-26,-13 26,-13 26,-5V6C26,13 -26,13 -26,6Z', '#d98a45', { w: 3.4 }) + S('M-26,-5C-26,-13 26,-13 26,-5S-26,3 -26,-5Z', '#ffd996', { w: 2.6 }))).join('') + S('M34,95C40,86 60,86 66,96C64,108 58,112 56,104C52,98 50,118 45,114C42,104 36,106 34,95Z', '#ffe45c', { w: 3 }) +
    cable('M150,72C176,52 198,74 184,98C178,110 164,116 154,118', 9, '#ff8fa8', INK, 7) + S('M88,112C76,106 78,92 68,84L80,76C92,82 88,96 96,100Z', '#ff8fa8', { w: 3.6 }) + S('M121,58C152,58 164,82 162,104C160,128 146,144 142,148H100C96,144 82,128 80,104C78,82 92,58 121,58Z', '#ff9fb4', { w: 4.4, omb: '#cf5a80', od: [12, 2], in: A('M70,122Q120,134 172,122V130Q120,142 70,130Z', '#fff6e0') }) + S('M96,62Q100,40 121,40T146,62Q121,70 96,62Z', '#fff6e0', { w: 3.6 }) + S(cercle(121, 36, 7), '#ffc531', { w: 3 }) + S(cercle(104, 92, 9), '#ffe27a', { w: 3 }) + S(cercle(138, 92, 9), '#ffe27a', { w: 3 }) + S('M111,148V126Q121,114 131,126V148Z', '#19a5a0', { w: 3 }) + L('M121,24C112,16 130,12 122,2', 4, '#fff') +
    S('M168,140V124M202,140V124', INK, { w: 3 }) + S('M160,126L166,108H204L210,126C204,132 200,132 195,126C190,132 186,132 181,126C174,132 166,132 160,126Z', '#ff5a45', { w: 3 }) + S('M158,140Q186,146 212,138Q208,154 186,154T158,140Z', '#4fb5d8', { w: 3.4 }),
  clock: () => socle('M18,154L26,132H194L204,154Z', '#c98a5a') + roue(58, 112, 26, 11, '#c9705a', { w: 3.4 }) + roue(166, 116, 24, 10, '#4f9f8f', { w: 3.4, sens: ' inverse' }) + petit([16, 146, 40, 146, 38, 116, 18, 116], '#e8a05a', '#4f9f8f', 14) + petit([182, 146, 206, 146, 204, 112, 184, 112], '#f2c46a', '#7a4a6a', 16) + S('M174,96V62H188V96Z', '#c9705a', { w: 3 }) + S(cercle(184, 50, 8), '#fff', { w: 2.6 }) + S(cercle(194, 38, 5.6), '#fff', { w: 2.4 }) +
    S('M78,152L86,92H138L146,152Z', '#e8a24e', { w: 4, omb: '#a85f3a', od: [13, 0] }) + S(cercle(112, 66, 44), '#c9803a', { w: 4.6, omb: '#8a4a2f', od: [4, 4] }) + S(cercle(112, 66, 34), '#fff3d4', { w: 3.4 }) + L('M112,38V43M112,90V95M84,66H89M136,66H141', 4) + `<g class="anim-aiguille" style="transform-origin:112px 66px">` + S('M109,70L112,40L115,70Z', '#c4405a', { w: 2.6 }) + '</g>' + L('M112,66L128,75', 5, '#33406e') + S(cercle(112, 66, 4.6), '#ffc531', { w: 2.6 }) + S('M82,24Q112,8 142,24L136,31Q112,18 88,31Z', '#4f9f8f', { w: 3.4 }) + S('M99,152V130Q112,114 125,130V152Z', '#5a2f3a', { w: 3.4 }),
  fog: () => socle('M16,154C24,138 60,132 110,132S196,138 204,154Z', '#7d88b8') + petit([26, 146, 50, 144, 58, 74, 36, 70], '#a07a9e', '#33406e', 28, { rows: 3 }) + petit([54, 144, 76, 142, 80, 92, 62, 90], '#6f8fb8', '#5a3f7a', 24, { rows: 2 }) + petit([146, 142, 168, 144, 158, 88, 140, 90], '#8a7ab8', '#5a3f7a', 24, { rows: 2 }) + petit([170, 144, 196, 146, 184, 66, 162, 72], '#a07a9e', '#33406e', 28, { rows: 3 }) + S('M52,116Q110,136 168,116L172,126Q110,148 48,126Z', '#5a66a4', { w: 3.4 }) +
    S('M80,64C84,48 136,48 140,64V116C136,124 84,124 80,116Z', '#ff6a4a', { w: 4.4, omb: '#b83a4e', od: [9, 2], in: A('M70,92H150V100H70Z', '#fff0cf') }) + S('M86,66Q110,60 134,66V86H86Z', '#ffe98a', { w: 3 }) + L('M103,64V86M118,64V86', 3) + S(cercle(110, 104, 9), '#fffce4', { w: 3.4 }) + S('M88,116Q110,124 132,116L130,124Q110,132 90,124Z', '#e4e9f6', { w: 2.8 }) + T([102, 108, 90, 116, 74, 108], 4.4) + T([118, 108, 130, 116, 146, 108], 4.4) + L('M110,50L100,34M110,50L120,34M88,32H132', 3) + `<g class="anim-nuage">` + T([4, 140, 60, 130, 120, 142, 170, 134], 15, '#dfe7f3') + T([80, 150, 130, 144, 214, 148], 13, '#dfe7f3') + '</g>',
  citadel: () => socle('M14,154L30,130L52,138L70,120H150L170,138L190,128L206,154Z', '#5a4f92') + [[52, 10, 92], [168, 10, 92], [72, 12, 72], [148, 12, 72]].map(t => S(`M${t[0] - t[1]},150L${t[0] - t[1] * .8},${t[2]}H${t[0] + t[1] * .8}L${t[0] + t[1]},150Z`, '#f3f0f8', { w: 3.4, omb: '#b9afd6', od: [7, 0] }) + S(`M${t[0] - t[1] * .6},${t[2] - 2}L${t[0] - t[1] * .5},${t[2] - 16}H${t[0] + t[1] * .5}L${t[0] + t[1] * .6},${t[2] - 2}Z`, '#d9a066', { w: 3 })).join('') + S('M82,152L90,42H130L138,152Z', '#f3f0f8', { w: 4.4, omb: '#b9afd6', od: [12, 0] }) + S('M86,42L90,34H130L134,42Z', '#d4ccea', { w: 3 }) + S('M96,34L99,12Q110,6 121,12L124,34Z', '#d9a066', { w: 3.4, omb: '#a86a44' }) + S('M88,72C88,54 132,54 132,72C132,92 122,106 110,108C98,106 88,92 88,72Z', '#fff', { w: 3.4, omb: '#cfc6e4', od: [7, 2] }) + A('M95,76Q100,70 106,77Q100,81 95,76ZM125,76Q120,70 114,77Q120,81 125,76Z', '#2b2553') + S('M96,152V130Q110,108 124,130V152Z', '#4a3f82', { w: 3.4 }) + S('M110,126C116,126 118,134 113,137L116,148H104L107,137C102,134 104,126 110,126Z', '#ffe27a', { w: 2.4 }) + S('M196,16L178,58L190,56L176,92L206,46L194,48L210,16Z', '#fff7b0', { w: 3, ink: '#ffb52e' }) + S('M20,24L30,56L22,56L34,88L10,50L20,50L8,24Z', '#fff7b0', { w: 3, ink: '#ffb52e' }) + S(cercle(38, 134, 6), '#7fe0d0', { w: 2.6 }) + S(cercle(184, 134, 6), '#ff9a5a', { w: 2.6 }),
  /* l'île mystère : un rocher en point d'interrogation, et quelque chose de long qui dort autour */
  large: () => cable('M4,150C10,120 34,118 40,146', 15, '#2fa58f', INK, 7) + cable('M176,150C178,104 212,104 208,136C206,148 196,146 197,138', 15, '#2fa58f', INK, 7) + boucle(3, i => S(`M${14 + i * 10},${126 - (i === 1 ? 3 : 0)}l5,-12l7,11Z`, '#ffc531', { w: 2.6 })) + socle('M36,154C44,130 74,124 110,124S178,132 186,154Z', '#8a6fb8') +
    S('M92,130C90,104 98,94 114,86C132,78 138,68 132,56C124,42 100,44 94,62L64,54C70,18 118,4 148,22C182,44 172,86 146,102C128,112 124,116 126,130Z', '#a98fd0', { w: 4.6, omb: '#6a4fa0', od: [12, 6], in: L('M80,46L96,52M120,14L122,30M156,60L172,62M128,92L140,104', 3, '#5a3f8a') }) + buissons([[98, 24, 44], [130, 18, 50], [156, 34, 34]], '#4fc49a', INK, 3.4) + S(cercle(109, 142, 10), '#ffe27a', { w: 3.6 }) + A(cercle(106, 140, 3), '#fff') + etincelle(52, 84, 9, '#ffe27a') + etincelle(186, 70, 7, '#ffe27a') + etincelle(74, 108, 5, '#fff') + S('M58,150V136L66,132L74,136V150Z', '#113a3c', { w: 3 }) + A(cercle(63, 142, 1.8) + cercle(69, 142, 1.8), '#eaff7a'),
};
function ile(id, etat) {
  const fini = etat === 'finie', ferme = etat === 'fermee' || etat === 'fermée';
  let s = '';
  if (fini) s += rayons(110, 92, 30, 104, 14, '#ffe27a', .1) + A(cercle(110, 92, 70), '#fff1b0');
  s += A(cercle(110, 156, 106, 17), '#5fd0dc') + A(cercle(110, 155, 98, 12), '#c9f8f6');
  const eau = `<g class="anim-flotte">` + T([6, 160, 50, 166, 100, 161], 5, '#fff') + T([112, 166, 160, 170, 212, 162], 5, '#fff') + T([60, 172, 100, 175, 146, 172], 3.6, '#fff') + '</g>';
  const d = (IL[id] || IL.large)();
  s += (id === 'vine' || !IL[id] || id === 'large' ? G('translate(9,14) scale(.92)', d) : d) + eau;
  if (fini) s += L('M196,152V104', 7) + L('M196,152V104', 3.4, '#e0a05a') + G('translate(196,102)', S('M0,0C-10,-6 -20,6 -38,0L-32,12L-38,26C-22,30 -10,20 0,25Z', '#ff5a45', { w: 3.4, omb: '#c4304a', od: [3, 5] }) + A('M-19,5l2.600,5.400l5.900,.8l-4.300,4.100l1,5.900l-5.200,-2.800l-5.300,2.800l1,-5.900l-4.300,-4.100l5.900,-.8Z', '#ffe27a'), 'anim-fanion') + etincelle(28, 36, 9, '#ffc531') + etincelle(196, 26, 7, '#ffc531') + etincelle(48, 14, 5, '#fff');
  if (ferme) s = brumer(s, '#9fb8c9', .74, true).replace(/class="anim-[^"]*"/g, '') + T([2, 126, 60, 116, 130, 130, 190, 120], 20, '#e8f0f4') + T([70, 100, 130, 92, 218, 100], 12, '#e8f0f4') + T([10, 150, 90, 142, 214, 150], 18, '#e8f0f4') + T([20, 70, 60, 64, 110, 72], 8, '#e8f0f4');
  return svg('0 0 220 180', 'ile ile-' + id + ' ' + (ferme ? 'fermee' : fini ? 'finie' : 'ouverte'), s);
}

window.DECORS = Object.assign(window.DECORS || {}, { scene, ile, bateau, pavillon, navireEnnemi, EMBLEMES, FONDS, VOILES, COQUES, ZONE_VOILE,
  _: { facade, buissons, svg, S, T, L, A, G, f, uid, mix, alea, boucle, courbe, poly, cercle, boite, cable, trame, degrade, hachures, mots, lobes, nuage, houle, fanions, etincelle, rayons, etoffe, emblemeSVG, marmalade, brumer, INK, PAPIER, SOLEIL, CORAIL, TURQ, MER, PRUNE, FEUILLE } });
})();
