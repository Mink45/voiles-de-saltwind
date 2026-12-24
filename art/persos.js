/* Les Voiles de Saltwind — personnages (1/2) : boîte à encre + héroïne personnalisable.
   Tout est dessiné à la main en SVG, puis encré par de petites fonctions partagées.
   Signature maison : dans chaque œil ami, le reflet a la forme d'une petite voile. */
(function () {
'use strict';
let N = 0, TR = '';
const ENCRE = '#1d1a2b', PAPIER = '#fff6e0', SOLEIL = '#ffc531', CORAIL = '#ff5a45',
      TURQ = '#19b5b0', MER = '#0d4a73', PRUNE = '#6b3fa0', FEUILLE = '#5fb548', LAITON = '#f4b43a';
const uid = () => '_' + (N++).toString(36);
const r = n => Math.round(n * 10) / 10;

/* ---------- couleurs ---------- */
const hex = c => (c = c.length === 4 ? '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c, [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)));
function mix(a, b, t) {
  a = hex(a); b = hex(b);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
const ombre = c => mix(c, '#3a1560', .3);
const clair = c => mix(c, '#fff8e0', .5);

/* ---------- géométrie ---------- */
// "x,y x,y! …" : courbe lissée, « ! » marque un angle vif
const pts = s => typeof s !== 'string' ? s : s.trim().split(/\s+/).map(t => {
  const a = t.replace('!', '').split(',');
  return { x: +a[0], y: +a[1], c: t.indexOf('!') > 0 };
});
function C(s, ouvert) {
  const p = pts(s), n = p.length;
  let X = r(p[0].x), Y = r(p[0].y), o = 'M' + X + ' ' + Y;
  const tg = i => {
    i = (i + n) % n;
    if (p[i].c || (ouvert && (i === 0 || i === n - 1))) return null;
    const a = p[(i - 1 + n) % n], b = p[(i + 1) % n], d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return [(b.x - a.x) / d, (b.y - a.y) / d];
  };
  const f = v => { v = ('' + r(v)).replace(/^(-?)0\./, '$1.'); return v[0] === '-' ? v : ' ' + v; };
  for (let i = 0; i < (ouvert ? n - 1 : n); i++) {
    const A = p[i], B = p[(i + 1) % n], L = Math.hypot(B.x - A.x, B.y - A.y) * .36, u = tg(i), v = tg(i + 1), q = L > 2.6 ? Math.round : r;
    let c1 = u && [A.x + u[0] * L, A.y + u[1] * L], c2 = v && [B.x - v[0] * L, B.y - v[1] * L];
    const ex = r(B.x), ey = r(B.y);
    if (!c1 && !c2) o += 'l' + f(ex - X).trim() + f(ey - Y);
    else {
      if (!c1) c1 = [A.x + (c2[0] - A.x) * .45, A.y + (c2[1] - A.y) * .45];
      if (!c2) c2 = [B.x + (c1[0] - B.x) * .45, B.y + (c1[1] - B.y) * .45];
      o += 'c' + f(q(c1[0] - X)).trim() + f(q(c1[1] - Y)) + f(q(c2[0] - X)) + f(q(c2[1] - Y)) + f(ex - X) + f(ey - Y);
    }
    X = ex; Y = ey;
  }
  return ouvert ? o : o + 'z';
}
// ruban d'épaisseur variable : [[x,y,largeur],…] ; bouts : r(ond) p(lat) n(pointu)
function tube(l, a, b) {
  const n = l.length, G = [], D = [];
  a = a || 'r'; b = b || a;
  for (let i = 0; i < n; i++) {
    const p = l[Math.max(0, i - 1)], q = l[Math.min(n - 1, i + 1)], d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const tx = (q[0] - p[0]) / d, ty = (q[1] - p[1]) / d, w = l[i][2] / 2, x = l[i][0], y = l[i][1];
    if (i === 0) {
      if (a === 'n') { G.push({ x, y, c: 1 }); continue; }
      if (a === 'r') G.push({ x: x - tx * w * .8, y: y - ty * w * .8 });
    }
    if (i === n - 1 && b === 'n') { G.push({ x, y, c: 1 }); continue; }
    const c = (i === 0 && a === 'p') || (i === n - 1 && b === 'p');
    G.push({ x: x - ty * w, y: y + tx * w, c }); D.unshift({ x: x + ty * w, y: y - tx * w, c });
    if (i === n - 1 && b === 'r') G.push({ x: x + tx * w * .8, y: y + ty * w * .8 });
  }
  return C(G.concat(D));
}
// trait de plume : plein au milieu (ou au point k), délié aux bouts
function trait(s, w, c, k) {
  let p = pts(s);
  if (p.length === 2) p = [p[0], { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 }, p[1]];
  if (p.length === 3 && !k) { // deux quadratiques : léger et souple
    const [A, M, B] = p, d = Math.hypot(B.x - A.x, B.y - A.y) || 1, a = -(B.y - A.y) / d * w, b = (B.x - A.x) / d * w;
    const X = 2 * M.x - (A.x + B.x) / 2, Y = 2 * M.y - (A.y + B.y) / 2, g = (u, v) => (r(u) + ' ' + r(v)).replace(' -', '-');
    return `<path d="M${g(A.x, A.y)}Q${g(X + a, Y + b)} ${g(B.x, B.y)}Q${g(X - a, Y - b)} ${g(A.x, A.y)}" fill="${c || ENCRE}" stroke="none"/>`;
  }
  const n = p.length - 1; k = k || .5;
  const l = p.map((q, i) => { const t = i / n, u = t < k ? t / k : (1 - t) / (1 - k); return [q.x, q.y, w * Math.pow(u, .7)]; });
  return `<path d="${tube(l, 'n')}" fill="${c || ENCRE}" stroke="none"/>`;
}
const traits = (l, w, c) => l.split('|').map(s => trait(s, w, c)).join('');

/* ---------- encrage ---------- */
// volume cel-shadé : ombre nette en bas à droite, motif intérieur, contour
function vol(d, c, o) {
  o = o || {};
  const i = uid(), dx = o.dx === undefined ? (o.trame ? -4.5 : -3) : o.dx, dy = o.dy === undefined ? (o.trame ? -3.4 : -2.5) : o.dy;
  const u = (f, x) => `<use href="#${i}" fill="${f}"${x || ''}/>`;
  return `<clipPath id="${i}-"><path id="${i}" d="${d}"/></clipPath><g clip-path="url(#${i}-)" stroke="none">` +
    (o.plat ? u(c) : u(o.o || ombre(c)) + (o.trame ? u(`url(#${TR})`) : '') + u(c, `${dx ? ` x="${dx}"` : ''}${dy ? ` y="${dy}"` : ''}`)) + (o.m || '').replace(/ stroke="none"/g, '') + '</g>' +
    `<use fill="none" href="#${i}"${o.sw ? ` stroke-width="${o.sw}"` : ''}/>`;
}
// aplat simple cerné
const plat = (d, c, x) => `<path d="${d}" fill="${c}"${x || ''}/>`;
// idem, mais compte dans la silhouette
const bord = (d, c, x) => `<path class="o" d="${d}" fill="${c}"${x || ''}/>`;
const tache = (d, c, x) => `<path d="${d}" fill="${c}" stroke="none"${x || ''}/>`;
const fil = (d, w, c, x) => `<path d="${d}" fill="none" stroke-width="${w || 1.4}" stroke="${c || ENCRE}"${x || ''}/>`;
const ell = (x, y, a, b) => `M${r(x - a)} ${r(y)}a${r(a)} ${r(b)} 0 1 0 ${r(2 * a)} 0a${r(a)} ${r(b)} 0 1 0 ${r(-2 * a)} 0z`;
const G = (t, s) => `<g transform="${t}">${s}</g>`;
const rot = (a, x, y, s) => a ? G(`rotate(${r(a)} ${r(x)} ${r(y)})`, s) : s;
// silhouette noire épaisse, décalée vers le bas : le « plein » du contour
function halo(s, w, f) {
  let o = '';
  s.replace(/<g[^>]*>|<\/g>|<use fill="none"[^>]*>|<path class="o"[^>]*>/g, m => {
    if (m === '</g>') o += m;
    else if (m[1] === 'g') { const t = m.match(/ transform="[^"]*"/); o += '<g' + (t ? t[0] : '') + '>'; }
    else if (m[1] === 'u') o += `<use href="${m.match(/href="([^"]*)"/)[1]}"/>`;
    else o += `<path d="${m.match(/ d="([^"]*)"/)[1]}"/>`;
    return m;
  });
  for (let a = ''; a !== o;) { a = o; o = o.replace(/<g[^>]*><\/g>/g, ''); }
  return `<g stroke-width="${w || 4.4}" fill="${f || ENCRE}" transform="translate(.9 1.3)">${o}</g>` + s;
}
// feuille complète
function feuille(fn, vb, w) {
  TR = uid();
  const s = fn().replace(/ fill="none"| class="o"/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb || '0 0 240 320'}" class="perso"><defs><pattern id="${TR}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="2" cy="2" r="1" fill="${ENCRE}" fill-opacity=".38"/></pattern></defs><g stroke="${ENCRE}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`;
}

/* ---------- visage ---------- */
const spirale = (x, y, R, w, c) => {
  const p = [];
  for (let i = 0; i <= 13; i++) { const a = i * .95, k = R * (1 - i / 14); p.push({ x: x + Math.cos(a) * k, y: y + Math.sin(a) * k }); }
  return fil(C(p, 1), w || 1.8, c);
};
const FORMES = {
  neutre: [[-1, .12, 1], [-.62, -.7], [.1, -1], [.8, -.64], [1, -.05, 1], [.74, .68], [0, 1], [-.72, .72]],
  colere: [[-1, .2, 1], [-.5, -.18], [.2, -.55], [.9, -.8], [1.05, -.25, 1], [.74, .68], [0, .95], [-.72, .75]],
  triste: [[-1, -.2, 1], [-.6, -.82], [.1, -.72], [.8, -.25], [1, .2, 1], [.72, .78], [0, 1], [-.75, .68]],
  rond: [[-1, 0], [-.72, -.7], [0, -1], [.72, -.7], [1, 0], [.72, .7], [0, 1], [-.72, .7]]
};
FORMES.attaque = FORMES.colere; FORMES.surprise = FORMES.rond;
/* x,y centre ; w,h demi-tailles ; s=1 coin externe à droite ; e expression
   o : iris, cil (épaisseur), cils (nb), mi (paupière lourde), rond, gx/gy regard, blanc, sec (sans reflet), joie:'ouvert' */
function oeil(x, y, w, h, s, e, o) {
  o = o || {};
  const c = o.iris || '#c96a1c', L = o.cil === undefined ? 3.2 : o.cil;
  const q = l => l.map(p => ({ x: x + p[0] * w * s, y: y + p[1] * h, c: p[2] }));
  const lid = (l, k) => `<path d="${tube(l.map(p => [x + p[0] * w * s, y + p[1] * h, p[2] * L * (k || 1)]), 'n')}" fill="${o.encre || ENCRE}" stroke="none"/>`;
  if (e === 'ko') return o.croix
    ? traits(`${x - w * .8},${y - h * .6} ${x + w * .8},${y + h * .6}|${x + w * .8},${y - h * .6} ${x - w * .8},${y + h * .6}`, L * 1.2, o.encre)
    : tache(ell(x, y, w, w), o.blanc || '#fff') + spirale(x, y, w * .95, L * .55, o.encre);
  if (e === 'joie' && !o.ouvert)
    return lid([[-1.02, .4, 0], [-.55, -.28, .9], [0, -.5, 1.25], [.6, -.25, 1.1], [1.12, .45, 0]]) +
      (o.cils ? lid([[.75, -.1, 0], [1, -.1, .5], [1.35, -.3, 0]]) : '');
  if (e === 'surprise') { w *= 1.08; h *= 1.12; }
  let F = (o.rond && e !== 'triste' && e !== 'colere' && e !== 'attaque' ? FORMES.rond : FORMES[e] || FORMES.neutre);
  const m = e === 'surprise' ? 1 : 1 - (o.mi || 0);
  F = F.map(p => [p[0], p[1] < 0 ? p[1] * m : p[1], p[2]]);
  const i = uid(), d = C(q(F)), p = e === 'surprise' ? .62 : e === 'triste' ? 1.12 : 1;
  const ix = x + (o.gx === undefined ? .14 : o.gx) * w, iy = y + (o.gy === undefined ? .06 : o.gy) * h + (e === 'triste' ? .1 * h : 0);
  const rx = w * .6 * p * (o.ri || 1), ry = h * .76 * p * (o.ri || 1);
  const voile = (a, b, k) => tache(`M${r(a)} ${r(b - k)}Q${r(a + k * .75)} ${r(b - k * .1)} ${r(a + k * .62)} ${r(b + k * .62)}L${r(a - k * .62)} ${r(b + k * .5)}Q${r(a - k * .1)} ${r(b - k * .2)} ${r(a)} ${r(b - k)}z`, '#fff');
  let g = tache(ell(ix, iy, rx, ry), ombre(c)) + tache(ell(ix, iy + ry * .38, rx * .78, ry * .6), c) +
    tache(ell(ix, iy + ry * .62, rx * .5, ry * .28), clair(c)) + fil(ell(ix, iy, rx, ry), 1.2) +
    tache(o.pupille === 'fente' ? ell(ix, iy, rx * .2, ry * .8) : ell(ix, iy, rx * .42, ry * .46), ENCRE);
  if (!o.sec) g += voile(ix - rx * .38, iy - ry * .42, h * .36) + voile(ix + rx * .42, iy + ry * .42, h * .17);
  if (e === 'triste' && !o.sec) g += tache(ell(ix, iy + ry * .95, rx * .9, ry * .28), '#d9f6ff', ' fill-opacity=".9"');
  const hi = F.filter((p, j) => j < 5);
  const lign = hi.map((p, j) => [p[0], p[1], [0, .75, 1.05, 1.2, .8][j]]);
  if (F === FORMES.rond || (o.rond && e !== 'triste') || e === 'surprise') { lign[4][2] = 0; }
  else lign.push([1.32, F[4][1] - (e === 'triste' ? -.12 : .32), 0]);
  return `<clipPath id="${i}"><path d="${d}"/></clipPath>` + tache(d, o.blanc || '#fff') + `<g clip-path="url(#${i})">` +
    tache(C(q([[-1.3, -1.6, 1], [1.4, -1.6, 1], [1.2, F[3][1] + .3, 1], [.1, F[2][1] + .3], [-1.2, F[1][1] + .55, 1]])), '#b9b3dd') + g + '</g>' +
    (o.cerne === 0 ? '' : fil(C(q(F.slice(4).concat([F[0]])), 1), .9)) + lid(lign) +
    (o.cils > 1 ? lid([[.62, F[3][1], 0], [.9, F[3][1] - .22, .55], [1.12, F[3][1] - .5, 0]]) : '');
}
function sourcil(x, y, w, s, e, c, k) {
  const t = { neutre: [0, -2.4, -.5], joie: [-2, -5.5, -1.5], colere: [5, .2, -4.5], attaque: [4.6, 0, -5], surprise: [-5, -8.6, -5], triste: [-5, -3.4, 2.4], ko: [-1, 1.5 * s, 2] }[e] || [0, -2, 0];
  return `<path d="${tube([[x - w * s, y + t[0], k * .6], [x - w * s * .1, y + t[1], k], [x + w * s, y + t[2], 0]], 'r', 'n')}" fill="${c}" stroke="${ENCRE}" stroke-width="1"/>`;
}
function bouche(x, y, w, e, o) {
  o = o || {};
  const F = o.fond || '#6d1833', T = o.langue || '#ff7d7d', f = s => C(s.trim().split(/\s+/).map(t => {
    const a = t.replace('!', '').split(','); return { x: x + a[0] * w, y: y + a[1] * w, c: t.indexOf('!') > 0 };
  })), S = (s, k) => trait(s.split(' ').map(t => { const a = t.split(','); return r(x + a[0] * w) + ',' + r(y + a[1] * w); }).join(' '), k);
  const creux = (d, m) => vol(d, F, { plat: 1, m, sw: 1.8 });
  const dents = o.sansDents ? '' : '#fff';
  switch (e) {
    case 'joie': return creux(f('-1,-.32! 0,-.1 1.05,-.5! .82,.5 .1,.95 -.7,.55'),
      (dents ? tache(f('-1.1,-.5! 0,-.3 1.2,-.7! 1.1,-.16 0,.2 -1,.02'), dents) : '') + tache(ell(x + w * .12, y + w * .85, w * .55, w * .4), T)) + S('1,-.75 1.12,-.5 1.05,-.25', 1.6);
    case 'attaque': return creux(f('-.85,-.75! .1,-.95 1.1,-1! 1.2,.3 .55,1.35 -.2,1.25 -.85,.4'),
      (dents ? tache(f('-1,-1.1! 1.4,-1.3! 1.3,-.55! .95,-.3! .8,-.55 0,-.48 -.5,-.42! -.6,-.15! -.9,-.4!'), dents) : '') + tache(ell(x + w * .25, y + w * 1.05, w * .62, w * .5), T));
    case 'colere': return dents ? vol(f('-1,.35! -.7,-.25 .1,-.5 .8,-.45 1.05,.2! .7,.45 -.1,.4'), '#fff', { plat: 1, sw: 1.8, m: fil(`M${r(x - w)} ${r(y + w * .06)}L${r(x + w * 1.1)} ${r(y - w * .06)}M${r(x - w * .45)} ${r(y - w)}v${r(2 * w)}M${r(x + w * .05)} ${r(y - w)}v${r(2 * w)}M${r(x + w * .55)} ${r(y - w)}v${r(2 * w)}`, 1) }) : S('-1,.45 -.4,-.2 .4,-.2 1,.4', 2.8);
    case 'surprise': return creux(ell(x, y + w * .15, w * .42, w * .6), tache(ell(x, y + w * .65, w * .3, w * .28), T));
    case 'triste': return S('-.75,.4 -.3,-.1 .1,.12 .5,-.05 .85,.42', 2.4) + S('-.2,.6 .1,.66 .4,.6', 1.2);
    case 'ko': return creux(f('-.9,.1! -.45,-.3 0,-.02 .45,-.3 .95,.05! .5,.5 0,.38 -.5,.55')) + plat(f('.1,.15! .75,.1! .85,.85 .5,1.05 .15,.8'), T, ' stroke-width="1.4"') + S('.48,.25 .5,.7', 1);
    default: return S(o.moue ? '-.9,.25 -.2,-.12 .9,.2' : '-.95,-.05 -.1,.3 .95,-.32', 2.5) + S(o.moue ? '-.2,.5 .1,.55 .4,.5' : '.8,-.55 1.02,-.34 1,-.08', 1.5);
  }
}
/* ---------- signes de manga ---------- */
const etoile = (x, y, R, c, a) => {
  let d = '';
  for (let i = 0; i < 10; i++) { const t = (a || 0) - 1.57 + i * .6283, k = i % 2 ? R * .45 : R; d += (i ? 'L' : 'M') + r(x + Math.cos(t) * k) + ' ' + r(y + Math.sin(t) * k); }
  return `<path class="o" d="${d}z" fill="${c || SOLEIL}" stroke-width="1.6"/>`;
};
const goutte = (x, y, k) => vol(C([{ x, y: y - 9 * k, c: 1 }, { x: x + 4 * k, y: y + 1 * k }, { x, y: y + 5.5 * k }, { x: x - 4 * k, y: y + 1 * k }]), '#a5e6ff', { sw: 1.5, m: tache(ell(x - 1.4 * k, y + k, k, 1.8 * k), '#fff') });
const veine = (x, y, k) => { const d = 'M-2-8Q-2-2-8-2M2-8Q2-2 8-2M-8 2Q-2 2-2 8M8 2Q2 2 2 8'; return G(`translate(${r(x)} ${r(y)}) rotate(12) scale(${k})`, fil(d, 5.6) + fil(d, 2.8, '#ff3d3d')); };
/* e, centre haut de la tête (x,y), demi-largeur R, échelle k, côté s */
function signes(e, x, y, R, k, s) {
  s = s || 1; k = k || 1; if (e === 'surprise') y = Math.max(y, 27);
  switch (e) {
    case 'surprise': return goutte(x - s * R * 1.02, y + R * .55, k) + traits([[-.35, -.35], [.15, -.5], [.65, -.32]].map(p => `${r(x + s * p[0] * R)},${r(y + p[1] * R * .5 - 3)} ${r(x + s * p[0] * R * 1.5)},${r(y + p[1] * R * 1.25 - 4)}`).join('|'), 3.4 * k);
    case 'colere': return veine(x + s * R * .72, y + R * .12, k);
    case 'triste': return goutte(x + s * R * .98, y + R * 1.05, k * .8);
    case 'joie': return traits([[-1.05, .12, -1.4, -.12], [-1.15, .45, -1.55, .42], [-.8, -.12, -1, -.42]].map(p => `${r(x + s * p[0] * R)},${r(y + p[1] * R)} ${r(x + s * p[2] * R)},${r(y + p[3] * R)}`).join('|'), 3 * k);
    case 'ko': return `<path d="${ell(x, y, R * 1.05, R * .3)}" stroke-width="1.3" stroke-dasharray="7 5"/>` + etoile(x - R * .95, y + 1, 7 * k, SOLEIL, .2) + etoile(x + R * .1, y + R * .3, 8.5 * k, SOLEIL, -.2) + etoile(x + R * 1, y - 2, 6 * k, '#fff', .3);
    default: return '';
  }
}
const joue = (x, y, c, k = 1) => traits(`${x - 4 * k},${y + 2 * k} ${x - 2 * k},${y - 2 * k}|${x},${y + 2.4 * k} ${x + 2 * k},${y - 1.6 * k}|${x + 4 * k},${y + 2 * k} ${x + 6 * k},${y - 2 * k}`, 1.5 * k, c);

/* ---------- mains : poignet à l'origine, doigts vers +x, pouce vers -y ---------- */
function main(type, x, y, a, k, c, fl) {
  const ln = ' stroke-width="1.5"', d = (l) => bord(tube(l, 'r'), c, ln), o = ombre(c);
  const paume = s => vol(C(s), c, { sw: 1.6, dx: -1.5, dy: -2 });
  let g;
  switch (type) {
    case 'ouverte': g = d([[7, -3, 4.6], [14, -7, 4.4], [19, -10, 3.4]]) + d([[8, 4, 4.4], [15, 6, 4.2], [20, 8, 3.2]]) + d([[9, -1, 4.8], [16, -2, 4.6], [22.5, -3, 3.4]]) + d([[9, 2, 4.8], [16, 2.5, 4.6], [22.5, 3, 3.4]]) +
      paume('-2,-4! 4,-6 10,-5 12,0 10,6 4,6 -2,4!') + d([[3, -4, 4.8], [6, -10, 4.6], [9, -14, 3.4]]) + tache(ell(4.5, -3.5, 3, 2.2), c) + trait('3,1 7,0 9,-3', 1.2, o); break;
    case 'index': g = d([[9, -3, 5], [17, -4, 4.6], [24, -4.6, 3.4]]) + paume('-2,-4! 5,-7 11,-6 14,-1! 14.6,2 13,3.6! 13,6 10.4,6.6! 6,7.6 -2,4!') + trait('14,-1 10,-.6 8,.6', 1.7) + trait('13,3.6 9,3.6 7.4,4.4', 1.5) + d([[3, -4.5, 4.6], [7, -5.6, 4.6], [11, -2.4, 3.6]]); break;
    case 'molle': g = d([[7, 0, 4.4], [13, 1, 4], [17, 4, 3]]) + d([[7, 3, 4.4], [12, 5, 4], [15, 8.4, 3]]) + d([[8, -3, 4.4], [14, -3, 4], [19, 0, 3]]) + paume('-2,-4! 4,-5.6 9,-5 11,0 9,5 4,6 -2,4!') + d([[3, -4, 4.4], [8, -7, 4], [12, -6.4, 3]]); break;
    case 'hanche': g = paume('-2,-4! 5,-6 13,-6 17,-3.6! 18,-1.6 16.6,-.6! 17,2 15,2.6! 14.6,5 12,5.4! 6,7 -2,4!') + trait('16.6,-.6 12,-1 8,-1', 1.6) + trait('15,2.6 11,2 7.6,2', 1.5) + d([[3, -5, 4.4], [6, -9, 4.2], [8, -12, 3.2]]); break;
    default: g = paume('-2,-4! 4,-7.4 10,-7.6 13,-5! 15.4,-3.4 14,-1! 16,1 14,3! 14.6,5.6 11.6,6.6! 6,8 -2,4!') + trait('14,-1 10.6,-1.2 8.6,-.4', 1.7) + trait('14,3 10.6,2.6 8.8,3', 1.6) + d([[3, -3.4, 4.8], [7, -3.6, 5], [10.6, .4, 3.8]]);
  }
  return G(`translate(${r(x)} ${r(y)}) rotate(${r(a)}) scale(${k} ${fl ? -k : k})`, g);
}
const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3;
const entre = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
// membre plié : a épaule, b coude, c poignet ; de t0 à t1 (0..2)
function membre(a, b, c, w, t0, t1) {
  t0 = t0 || 0; t1 = t1 === undefined ? 2 : t1;
  const W = t => t < 1 ? w[0] + (w[1] - w[0]) * t : w[1] + (w[2] - w[1]) * (t - 1);
  const P = t => t < 1 ? entre(a, b, t) : entre(b, c, t - 1);
  const T = [t0].concat([.42, .8, 1.2, 1.6].filter(t => t > t0 + .15 && t < t1 - .15), [t1]);
  return T.map(t => P(t).concat(W(t)));
}
// bandes perpendiculaires le long d'un ruban
function bandes(l, n, w, c) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const t = (i + .6) / n * (l.length - 1), j = Math.min(l.length - 2, Math.floor(t)), p = entre(l[j], l[j + 1], t - j), a = ang(l[j], l[j + 1]) / 57.3, k = 14;
    d += `M${r(p[0] - Math.sin(a) * k)} ${r(p[1] + Math.cos(a) * k)}Q${r(p[0] + Math.cos(a) * 3)} ${r(p[1] + Math.sin(a) * 3)} ${r(p[0] + Math.sin(a) * k)} ${r(p[1] - Math.cos(a) * k)}`;
  }
  return `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="butt"/>`;
}
// contour floconneux (cheveux crépus, laine, nuages, buissons)
function nuage(x, y, a, b, n, k, a0, a1) {
  const p = [], A = a0 === undefined ? 0 : a0, B = a1 === undefined ? Math.PI * 2 : a1;
  for (let i = 0; i < n; i++) {
    const t = A + (B - A) * i / n, u = A + (B - A) * (i + .5) / n, z = k * (1 + .35 * Math.sin(i * 2.4 + 1));
    p.push({ x: x + Math.cos(t) * a, y: y + Math.sin(t) * b, c: 1 }, { x: x + Math.cos(u) * (a + z), y: y + Math.sin(u) * (b + z) });
  }
  return C(p);
}

/* ---------- porte-voix en laiton : embouchure à l'origine, pavillon vers +x ---------- */
function porteVoix(x, y, a, k, cri) {
  const g = (cri ? traits('78,-19 92,-30|82,-9 104,-14|83,2 108,4|80,13 100,22|74,21 86,33', 4.4) : '') +
    bord(tube([[20, 3, 5], [22, 14, 5], [31, 14, 5], [35, 5, 5]], 'r'), '#8a4b2a') +
    vol(C('4,-3.4! 26,-5 44,-9.6 60,-20! 67,0 60,20! 44,9.6 26,5 4,3.4!'), LAITON, { o: '#c2742b', dx: 0, dy: -5, trame: 1, m: tache(C('8,-2 28,-3.4 46,-7.4 58,-14! 46,-4.6 28,-1.4'), '#fff0b0') + fil('M46 3q3-5 6 0t6 0', 1.4, '#8a4b2a') }) +
    plat(C('24,-6.4 28,-6.8 28.6,0 28,6.8 24,6.4 23,0'), '#19b5b0', ' stroke-width="1.6"') +
    bord(C('-3,-6! 3,-5 5,0 3,5 -3,6! -1,0'), '#ffd873', ' stroke-width="1.7"') +
    bord(ell(61, 0, 6.6, 20.6), '#ffd873') + tache(ell(62, 0, 4.2, 16.4), '#7a3a22') + tache(C('60,-15 64.6,-9 66,2 63,-3 60.5,-8'), '#4d1f1c');
  return G(`translate(${r(x)} ${r(y)}) rotate(${r(a)}) scale(${k})`, g);
}

/* ====================== HÉROÏNE ====================== */
const OPTIONS = {
  peau: [{ nom: 'Porcelaine', couleur: '#ffdcc4' }, { nom: 'Pêche', couleur: '#f6c298' }, { nom: 'Caramel', couleur: '#d99a63' }, { nom: 'Noisette', couleur: '#a9683f' }, { nom: 'Ébène', couleur: '#74452e' }],
  coiffure: [{ nom: 'Vent du large' }, { nom: 'Nuage crépu' }, { nom: 'Deux tresses' }, { nom: 'Court en pétard' }, { nom: 'Queue haute' }],
  cheveux: [{ nom: 'Encre', couleur: '#3a3354' }, { nom: 'Châtaigne', couleur: '#7d452c' }, { nom: 'Renard', couleur: '#e2622b' }, { nom: 'Blé', couleur: '#f7cb5c' }, { nom: 'Prune', couleur: '#8a4fc4' }, { nom: 'Lagon', couleur: '#22aeb4' }, { nom: 'Corail', couleur: '#ff7f8f' }, { nom: 'Lune', couleur: '#d5dcec' }],
  tenue: [{ nom: 'Gilet de corsaire', couleur: CORAIL }, { nom: 'Ciré de tempête', couleur: SOLEIL }, { nom: 'Salopette d’atelier', couleur: '#4a78c4' }, { nom: 'Veste d’officier', couleur: '#2a3f86' }, { nom: 'Veste aux vagues', couleur: '#f7f1e4' }, { nom: 'Perfecto et tulle', couleur: PRUNE }, { nom: 'Scaphandrière', couleur: '#128a8c' }, { nom: 'Cape de jungle', couleur: FEUILLE }],
  coiffe: [{ nom: 'Rien' }, { nom: 'Bandana' }, { nom: 'Tricorne' }, { nom: 'Béret' }, { nom: 'Casque audio' }, { nom: 'Antennes de luciole' }, { nom: 'Couronne de corail' }, { nom: 'Bonnet requin' }]
};
// squelettes : P = près (gauche de l'image), L = loin (droite)
const JAMBES = { P: [[110, 184], [104, 234], [101, 284]], L: [[128, 184], [143, 231], [150, 282]] };
const POSES = {
  neutre: { inc: 0, tete: -2, P: [[101, 121], [76, 147], [82, 126]], L: [[136, 121], [160, 146], [142, 165]], mL: 'hanche', pv: 'epaule' },
  joie: { inc: -3, tete: -6, P: [[101, 121], [76, 147], [82, 126]], L: [[136, 121], [165, 116], [173, 84]], mL: 'poing', pv: 'epaule', J: { P: [[110, 184], [106, 234], [100, 284]], L: [[128, 184], [157, 210], [147, 256], 14] } },
  colere: { inc: 4, tete: 5, P: [[101, 121], [76, 147], [82, 126]], L: [[136, 121], [161, 141], [170, 166]], mL: 'poing', pv: 'epaule', J: { P: [[109, 184], [92, 232], [80, 284]], L: [[129, 184], [150, 230], [157, 282]] } },
  surprise: { inc: -5, tete: -4, P: [[101, 121], [78, 146], [74, 172]], L: [[136, 121], [163, 140], [171, 114]], mL: 'ouverte', pv: 'bas' },
  triste: { inc: 2, tete: 10, P: [[101, 121], [86, 149], [84, 176]], L: [[136, 121], [147, 150], [146, 176]], mL: 'molle', pv: 'bas' },
  attaque: { inc: 7, tete: -6, P: [[101, 122], [70, 133], [47, 153]], L: [[136, 121], [158, 137], [173, 106]], mL: 'poing', pv: 'bouche', dx: -14, J: { P: [[108, 184], [94, 230], [66, 270], 24], L: [[130, 184], [168, 219], [170, 283]] } },
  ko: { inc: -6, tete: -14, P: [[101, 121], [82, 146], [72, 172]], L: [[136, 121], [156, 146], [164, 172]], mL: 'molle', pv: 'bas', J: { P: [[110, 184], [114, 236], [94, 284]], L: [[128, 184], [124, 236], [150, 282]] } }
};

/* ---- chaussures : cheville à l'origine, semelle vers y=20, orteils vers +x ---- */
function chaussure(t, c, x, y, a) {
  let g = '';
  const sem = (s, k) => bord(C(s), k || '#2b2540');
  if (t === 'botte') g = vol(C('-8,-10! 8,-10! 8.6,2 16,8 23,13 23,19! -9,19! -9,4'), c, { trame: 1, m: trait('-6,2 1,5 8,3', 1.6) + tache(C('12,8 18,12 14,11'), clair(c)) }) + sem('-10,17! 24,17! 25,21! 3,21! 2,19! -2,21.4! -10,21.4!');
  if (t === 'basket') g = vol(C('-7.5,-9! 7.5,-9! 8,1 15,6 22,10 23,17! -9,17! -8.6,4'), c, { m: tache(ell(20, 15, 8, 7), PAPIER) + tache(ell(0, 0, 4, 4), PAPIER) }) + fil('M7-5l5-1M8 0l5-1.6M11 4l4.6-2.4', 1.8, '#fff') + sem('-10,15! 23,15! 25,17 24,21! -9,21!', '#fff');
  if (t === 'sandale') g = vol(C('-6,-6! 6,-6! 7,5 16,11 23,14 22,18! -7,18! -7,6'), c, { dx: -2 }) + traits('20,14 18,16|16.4,12.6 15,15', 1.2) + fil('M-6 3Q2 8 8 4M6 6l9 11M15 10l-7 7', 3, '#a8442f') + sem('-9,17! 24,17! 24,21.4! -9,21.4!', '#e8b06a');
  if (t === 'palme') g = vol(C('-7.6,-8! 7.6,-8! 8,3 18,7 34,13 37,19! -9,19! -8.6,4'), c, { m: fil('M12 9l20 9M10 13l15 6', 1.6) }) + sem('-10,18! 38,18! 38,21.4! -10,21.4!');
  return G(`translate(${r(x)} ${r(y)}) rotate(${a || 0})`, g);
}
function jambe(j, S, loin) {
  const [h, k, a] = j, ck = S.pant, W = S.w || [20, 16, 13];
  let o = '';
  const L = membre(h, k, a, [17, 12.5, 9.5]);
  o += vol(tube(L, 'r', 'p'), S.bas || S.peau, { dx: -2.5, dy: -1, m: S.rayB ? bandes(L, S.rayN || 11, 3.4, S.rayB) : (S.bas ? '' : trait(`${k[0] - 3},${k[1] + 4} ${k[0] + 1},${k[1] + 6} ${k[0] + 5},${k[1] + 3}`, 1.4)) });
  if (!S.bas && loin && !S.sansPansement && !S.bas && (S.long || 0) < 1.2) o += rot(-24, k[0], k[1], plat(C(`${k[0] - 7},${k[1] - 3}! ${k[0] + 7},${k[1] - 3}! ${k[0] + 7},${k[1] + 3}! ${k[0] - 7},${k[1] + 3}!`), '#ffb3a8', ' stroke-width="1.3"'));
  o += chaussure(S.ch, S.cch, a[0], a[1], j[3] || 0);
  const tige = () => {
    const b = membre(h, k, a, [20, S.tigeW || 17, 16], S.tige, 2);
    o += vol(tube(b, 'p'), S.cch, { trame: 1, m: S.tigeM || '' }) + (S.revers ? vol(tube(membre(h, k, a, [22, (S.tigeW || 17) + 5, 18], S.tige - .03, S.tige + .17), 'p'), S.revers, { dx: -2 }) : '');
  };
  if (S.tige && !(S.long > S.tige)) tige();
  if (S.long) {
    const p = membre(h, k, a, W, 0, S.long);
    o += vol(tube(p, 'r', 'p'), ck, { trame: S.trame, m: (S.rayP ? bandes(p, 7, 3, S.rayP) : '') + traits(`${k[0] - 8},${k[1] - 5} ${k[0] - 1},${k[1] - 2} ${k[0] + 5},${k[1] - 6}|${h[0] + 5},${h[1] + 12} ${h[0] + 1},${h[1] + 18} ${h[0] - 5},${h[1] + 19}`, 1.8) });
    if (S.ourlet) { const e = p[p.length - 1]; o += vol(tube(membre(h, k, a, W.map(v => v + 3), S.long - .12, S.long + .02), 'p'), S.ourlet, { dx: -2 }); }
  }
  if (S.tige && S.long > S.tige) tige();
  return o;
}
function bras(b, S, type, fl, k) {
  const [e, c, m] = b, a = ang(c, m);
  let o = vol(tube(membre(e, c, m, [11, 9.4, 7.4]), 'r', 'p'), S.peau, { dx: -1.6, dy: -1.8 }) + main(type, m[0], m[1], a + (type === 'hanche' ? 14 : 0), k || .98, S.gant || S.peau, fl);
  if (S.bracelet) { const p = entre(c, m, .86); o += plat(tube(membre(e, c, m, [10, 10.4, 10], 1.72, 1.94), 'p'), S.bracelet, ' stroke-width="1.6"'); }
  if (S.manche) {
    const W = S.mw || [15, 13, 13], p = membre(e, c, m, W, 0, S.mlong);
    o += vol(tube(p, 'r', 'p'), S.manche, { trame: S.mtrame, dx: -2.4, m: (S.mray ? bandes(p, S.mlong > 1 ? 9 : 4, 3, S.mray) : '') + (S.mm || '') + (S.mlong > 1 ? traits(`${c[0] - 5},${c[1] + 1} ${c[0]},${c[1] - 2} ${c[0] + 5},${c[1] - 1}`, 1.8) : '') });
    if (S.mrev) o += vol(tube(membre(e, c, m, W.map(v => v + (S.mrevW || 3.4)), S.mlong - (S.mrevL || .2), S.mlong + .03), 'p'), S.mrev, { dx: -2 });
  }
  return o;
}
/* ---- les huit tenues : dos (derrière), S styles, torse(), devant() ---- */
const TORSE = '109,111 98,115 95,128 101,146 102,160 99,176 101,190! 137,190! 138,176 134,160 135,146 141,128 138,115 128,111';
const cou = 'M108 110Q117 122 129 110';
function tenue(n, peau, P, e) {
  const att = e === 'attaque', base = { peau };
  const bouton = (x, y, c, k) => plat(ell(x, y, k || 2, k || 2), c || SOLEIL, ' stroke-width="1.3"');
  switch (n) {
    case 1: return { // ciré
      j: { ...base, ch: 'botte', cch: CORAIL, tige: 1.42, revers: '#ffd9cf', long: 1.0, pant: '#3a4a78', w: [21, 16, 14] },
      b: { ...base, manche: SOLEIL, mlong: 1.86, mw: [18, 18, 19], mtrame: 1, mrev: '#fff1b8', mrevL: .26 },
      dos: vol(C('98,112! 84,120 82,134 96,142 118,144 140,140 152,130 146,116 138,110!'), '#e79a1f'),
      torse: vol(C(att ? '108,111 94,116 91,132 90,160 78,200 84,208! 108,206 132,208 152,202! 146,170 146,132 141,116 128,111' : '108,111 95,115 91,130 90,160 84,204! 104,209 130,209 154,203! 147,164 146,130 141,115 128,111'), SOLEIL, { trame: 1, m: fil('M120 116Q124 160 122 210', 1.8) + fil('M126 116Q130 160 128 210', 1.2) + traits('92,160 100,168 108,166|146,164 138,172 131,172|96,186 100,194 99,206|144,184 141,192 143,204', 2) + tache(C('100,120 97,134 98,150 103,136'), '#fff3b0') }) +
        [128, 146, 164].map(y => fil(`M113 ${y}h20`, 4.6) + fil(`M113 ${y}h20`, 1.8, '#a8693a') + plat(tube([[116, y - 3, 4], [116, y + 3, 4]]), '#a8693a', ' stroke-width="1.3"')).join('') +
        plat(C('96,176! 111,175! 111,180! 96,181!'), '#f0a624', ' stroke-width="1.6"') + plat(C('133,175! 146,176! 146,181! 133,180!'), '#f0a624', ' stroke-width="1.6"'),
      col: vol(C('104,106 96,116 108,125 119,121! 130,125 142,116 134,106 128,112 118,115 109,112'), '#ffd95e', { dx: -2 })
    };
    case 2: return { // salopette
      j: { ...base, ch: 'basket', cch: CORAIL, long: 1.72, pant: '#4a78c4', w: [22, 19, 18], ourlet: '#bcd3f2', trame: 1 },
      b: { ...base, manche: '#ffe08a', mlong: .72, mw: [17, 17, 15], mray: CORAIL, bracelet: TURQ },
      torse: vol(C(TORSE.replace('99,176 101,190! 137,190! 138,176', '100,174! 137,174!')), '#ffe08a', { m: bandes([[118, 110], [118, 190]], 9, 3.6, CORAIL) }) +
        vol(C('104,138! 133,138! 135,158 139,174! 99,174! 103,158'), '#4a78c4', { trame: 1, m: fil('M100 164h38', 1.2, '#bcd3f2', ' stroke-dasharray="3 2.4"') }) +
        vol(C('110,146! 127,146! 127,158 118.5,162 110,158!'), '#5e8cd8', { dx: -1.5 }) + plat(tube([[122, 141, 3], [123, 150, 3]]), SOLEIL, ' stroke-width="1.3"') +
        plat(tube([[106, 141, 6], [103, 127, 6], [106, 113, 5]], 'p'), '#3b64ab') + bouton(106, 141) +
        plat(tube([[131, 141, 6], [140, 152, 6], [146, 170, 5]], 'r'), '#3b64ab') + bouton(131, 141) +
        etoile(118.6, 153, 4, CORAIL)
    };
    case 3: return { // officier
      j: { ...base, ch: 'botte', cch: '#33304a', tige: 1.12, revers: '#8a5a3a', long: 1.3, pant: '#f7f1e4', w: [20, 16, 14], tigeW: 18 },
      b: { ...base, manche: '#2a3f86', mlong: 1.8, mw: [16, 14, 15], mrev: CORAIL, mrevL: .34, gant: '#fff', mrevW: 4 },
      dos: vol(C(att ? '100,160! 78,178 50,214 34,226! 62,234 88,226 108,206 136,196! 134,160!' : '100,160! 92,190 82,222 70,246! 92,248 108,236 118,214! 130,236 148,246 164,240! 152,216 142,188 134,160!'), '#223370', { trame: 1, m: traits(att ? '96,176 76,204 48,225|104,186 88,212 66,230' : '100,180 94,214 84,242|138,184 144,214 156,238', 2) }),
      torse: vol(C(TORSE.replace('99,176 101,190! 137,190! 138,176', '100,174! 137,174!')), '#f7f1e4', { m: traits('118,126 119,150 118,180', 1.6) }) + vol(C('118,130! 104,142 103,160 106,176! 131,176! 134,160 133,140!'), CORAIL, { m: '' }) +
        vol(C('109,111 97,115 94,128 100,146 101,164 96,184! 110,180 112,160 108,142 119,132! 116,120'), '#2a3f86', { trame: 1 }) + vol(C('129,111 140,115 143,128 136,146 135,164 142,184! 128,180 127,160 131,142 119,132! 122,120'), '#2a3f86', { trame: 1 }) +
        [138, 149, 160].map(y => fil(`M107 ${y}h7M126 ${y}h7`, 3.4) + bouton(110 - (y - 138) * .06, y) + bouton(129, y)).join('') +
        plat(C('100,165! 137,165! 137,172! 100,172!'), '#8a5a3a') + plat(C('113,163! 124,163! 124,174! 113,174!'), SOLEIL),
      col: plat(C('112,111! 118,118 127,111! 131,128 125,133! 121,124 113,136! 108,124'), '#fff') +
        [[100, 116, 1], [139, 116, -1]].map(p => traits(`${p[0] - 8 * p[2]},118 ${p[0] - 10 * p[2]},128|${p[0] - 4 * p[2]},119 ${p[0] - 6 * p[2]},130|${p[0]},119 ${p[0] - 1 * p[2]},130`, 5) + traits(`${p[0] - 8 * p[2]},118 ${p[0] - 10 * p[2]},126|${p[0] - 4 * p[2]},119 ${p[0] - 6 * p[2]},128|${p[0]},119 ${p[0] - 1 * p[2]},128`, 2.6, SOLEIL) + plat(ell(p[0] - 3 * p[2], 117, 9, 4), SOLEIL)).join('')
    };
    case 4: return { // vagues
      j: { ...base, ch: 'sandale', cch: peau, long: 1.62, pant: MER, w: [24, 28, 34], trame: 1, sansPansement: 1 },
      b: { ...base, manche: '#f7f1e4', mlong: 1.62, mw: [18, 24, 34], mrev: TURQ, mrevL: .14, mrevW: 2 },
      torse: (() => {
        const seig = 'M0 0a7 7 0 0 1 14 0M3.6 0a3.4 3.4 0 0 1 6.8 0';
        let w = ''; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) w += G(`translate(${84 + j * 14 + (i % 2) * 7} ${172 + i * 7})`, `<path d="${seig}" fill="${TURQ}" stroke="#f7f1e4" stroke-width="1.6"/>`);
        return vol(C('109,111 97,115 94,130 100,146 101,162 94,196! 118,202 144,195! 136,162 136,146 142,130 139,115 128,111'), '#f7f1e4', { m: w + traits('104,122 108,136 118,148|136,142 128,150 121,152', 1.8) }) +
          vol(C('108,109! 114,109! 122,128 136,148! 131,154! 114,134'), TURQ, { dx: -1.5 }) + vol(C('130,109! 125,109! 118,124 101,146! 105,154! 124,132'), TURQ, { dx: -1.5 }) +
          vol(C('99,154! 137,153! 138,168! 99,169!'), CORAIL, { m: fil('M98 159h42M98 164h42', 1.2) }) + vol(C('106,160! 96,166 88,178 96,180! 104,172 108,164!'), CORAIL) + vol(C('108,162! 104,176 106,190 114,184! 112,172!'), CORAIL) + plat(ell(107, 162, 4, 4.6), '#ff8a70');
      })()
    };
    case 5: return { // perfecto + tulle
      j: { ...base, bas: '#fff', rayB: '#3a3354', ch: 'botte', cch: '#33304a', tige: 1.46, tigeW: 18 },
      b: { ...base, manche: '#3a3650', mlong: 1.84, mw: [17, 15, 13], mm: '', mrev: '#575272', mrevL: .12, mrevW: 1.5, bracelet: CORAIL },
      torse: vol(C(att ? '100,166! 84,184 70,214! 80,210 84,220! 94,212 102,222! 110,213 120,223! 128,213 138,220! 144,210 156,214! 146,186 136,166!' : '100,166! 86,184 78,212! 88,210 92,219! 101,212 108,222! 116,213 125,223! 133,213 142,220! 148,210 158,213! 150,186 136,166!'), PRUNE, { trame: 1, m: traits('104,176 96,196 92,216|114,178 112,198 109,220|124,178 128,198 126,220|132,176 142,196 143,216', 1.8) }) +
        vol(C('100,164! 90,180 88,200! 98,196 104,205! 112,197 120,206! 128,197 136,204! 142,196 150,198! 146,180 136,164!'), '#a06bdc', { m: traits('106,174 102,186 101,198|119,176 119,190 120,202|131,174 136,186 137,198', 1.6) }) +
        vol(C(TORSE.replace('99,176 101,190! 137,190! 138,176', '102,170! 135,170!')), '#ff8fa8', { m: etoile(118, 146, 11, '#fff') }) +
        vol(C('109,111 97,115 94,128 99,146 100,164! 110,166! 112,146 107,130 112,118'), '#3a3650', { trame: 1, m: tache(C('99,120 97,132 101,142 101,130'), '#8d87b5') }) + vol(C('129,111 140,115 143,128 137,146 137,164! 127,166! 126,146 130,130 125,118'), '#3a3650', { trame: 1 }) +
        fil('M111 122Q107 132 112 146L110 165M127 122Q131 134 126 146L128 165', 1.6, '#e8e4f5', ' stroke-dasharray="1.6 1.6"') + etoile(134, 131, 4, SOLEIL) + bouton(104, 134, TURQ, 3),
      col: vol(C('110,107! 101,113 106,128! 116,120!'), '#575272') + vol(C('128,107! 137,113 132,128! 122,120!'), '#575272')
    };
    case 6: return { // scaphandrière
      j: { ...base, ch: 'botte', cch: '#e8772e', bas: '#128a8c', long: 1.98, pant: '#128a8c', w: [19, 15, 12], tige: 1.62, tigeW: 17, revers: LAITON, sansPansement: 1 },
      b: { ...base, manche: '#128a8c', mlong: 1.8, mw: [14, 12, 11], gant: '#e8772e', mrev: LAITON, mrevL: .1 },
      dos: vol(tube([[92, 122, 20], [90, 146, 22], [92, 168, 20]]), LAITON, { o: '#c2742b', trame: 1 }) + fil('M92 114Q76 96 96 100', 5.4) + fil('M92 114Q76 96 96 100', 2.6, CORAIL),
      torse: vol(C(TORSE.replace('99,176 101,190! 137,190! 138,176', '100,174! 137,174!')), '#128a8c', { trame: 1, m: tache(C('95,116! 104,130 107,150 104,180 98,194! 90,190!'), '#0d5f70') + tache(C('143,116! 133,130 130,150 133,180 140,194! 150,190!'), '#0d5f70') }) +
        plat(ell(119, 146, 8.6, 8.6), LAITON) + tache(ell(119, 146, 5.6, 5.6), '#fff6e0') + fil('M119 146l3-4M119 146v0', 1.8, CORAIL) + fil('M108 126L113 139M131 126L125 139', 3.4) + fil('M108 126L113 139M131 126L125 139', 1.2, LAITON) +
        vol(C('98,166! 139,165! 140,175! 98,176!'), '#e8772e', { dx: -1 }) + [103, 128].map(x => plat(C(`${x},163! ${x + 9},163! ${x + 9},179! ${x},179!`), '#7d8aa8')).join(''),
      col: vol(C('102,110 100,118 108,125 119,127 131,125 139,118 136,110 128,116 118,118 109,116'), LAITON, { o: '#c2742b', dx: -1 }) + [106, 113, 126, 133].map(x => bouton(x, 120 + (x === 113 || x === 126 ? 2 : 0), '#ffe9a0', 1.5)).join('')
    };
    case 7: return { // cape de jungle
      j: { ...base, ch: 'botte', cch: '#8a5a3a', tige: 1.36, revers: '#c98f5a', bas: '#6b4a86', rayB: '#8a66a8', rayN: 14, long: .52, pant: '#e6c48a', w: [23, 23, 20], ourlet: '#c79c5c' },
      b: { ...base, manche: '#fff1cf', mlong: 1.1, mw: [15, 15, 15], bracelet: '#c98f5a' },
      dos: att ? vol(C('104,112! 84,122 56,130 28,126! 40,142 30,154! 50,158 52,176! 72,168 92,172 116,160!'), '#4a9a3c', { trame: 1 }) : '',
      torse: vol(C(TORSE.replace('99,176 101,190! 137,190! 138,176', '100,174! 137,174!')), '#e6c48a', { m: traits('102,180 110,184 118,183', 1.6) }) + plat(C('99,166! 138,166! 138,173! 99,173!'), '#8a5a3a') + bouton(119, 169.5, LAITON, 4),
      col: vol(C('108,108 92,114 80,130 74,152! 84,149 88,162! 97,153 104,166! 111,155 121,168! 128,155 138,163! 143,151 155,153! 154,132 146,116 130,108 119,114'), FEUILLE, { trame: 1, m: traits('116,116 100,130 89,156|119,117 117,140 120,162|124,116 138,130 144,150', 2.2, '#2f7a3a') + traits('104,126 98,126 90,132|96,136 92,136 84,142|118,130 111,136 107,148|118,142 126,146 131,154|131,124 138,124 146,130|137,134 144,136 150,144', 1.4, '#2f7a3a') + tache(C('96,118 86,130 82,142 92,130'), '#b5e87a') }) +
        fil('M136 122Q128 150 100 176', 5) + fil('M136 122Q128 150 100 176', 2.4, '#8a5a3a') + vol(C('82,172! 104,170! 106,188 94,194 82,190!'), '#a86a3c', { m: fil('M80 178Q94 186 108 177', 1.6) }) + bouton(94, 183, LAITON, 2.4) +
        plat(C('110,108 118,105 127,108 126,115 118,118 111,115'), '#ffb84d') + bouton(118.5, 113, CORAIL, 3)
    };
    default: return { // gilet de corsaire
      j: { ...base, ch: 'botte', cch: '#7a4630', tige: 1.4, revers: '#c98f5a', long: 1.12, pant: '#2e3f6e', w: [21, 20, 19], ourlet: '#4a62a0', trame: 1 },
      b: { ...base, manche: '#fff6e0', mlong: .86, mw: [16, 18, 18], mray: TURQ, mrev: '#fff6e0', mrevL: .12, bracelet: '#8a5a3a' },
      dos: vol(C(att ? '100,158! 80,176 52,196 26,200! 42,212 36,226! 64,220 84,224! 102,206 134,196! 134,158!' : '100,158! 90,186 76,208 60,218! 76,226 78,240! 94,232 106,236! 118,214! 128,226 142,230! 146,220 158,218! 146,190 135,158!'), '#d93d34', { trame: 1, m: traits(att ? '94,176 72,198 44,210|102,188 84,206 66,216' : '98,178 90,206 80,226|106,190 102,212 100,228|136,186 142,206 146,220', 2) }),
      torse: vol(C(TORSE.replace('99,176 101,190! 137,190! 138,176', '100,172! 137,172!')), '#fff6e0', { m: bandes([[118, 108], [118, 176]], 8, 3.8, TURQ) }) +
        vol(C('109,111 97,114 93,126 99,146 100,164 95,182! 109,186 112,164 108,144 113,124'), CORAIL, { trame: 1, m: tache(C('99,118 96,128 101,142 102,130'), '#ffa58f') }) + vol(C('129,111 140,114 144,126 137,146 136,164 141,182! 128,186 127,164 130,144 125,124'), CORAIL, { trame: 1 }) +
        [132, 145].map(y => bouton(106.6, y) + bouton(131.4, y)).join('') +
        vol(C('98,161! 137,159! 139,172! 98,175!'), SOLEIL, { m: traits('100,166 118,164 138,165|100,171 116,169 137,169', 1.5) }) + vol(C('104,168! 92,178 88,198 97,194 100,203! 108,186 110,172!'), SOLEIL, { m: trait('104,174 98,186 97,196', 1.6) }) + plat(ell(107, 169, 5, 5.6), '#ffd95e'),
      col: ''
    };
  }
}
/* ---- cheveux : repère de tête (crâne centré vers 120,64 ; menton 128,102) ---- */
function meches(l, c) { return traits(l, 2.2, c); }
function tresse(l, c, lien) {
  let o = '', n = l.length - 1;
  o += bord(tube([[l[n - 1][0], l[n - 1][1], 6], [l[n][0], l[n][1], 10], [2.2 * l[n][0] - 1.2 * l[n - 1][0], 2.2 * l[n][1] - 1.2 * l[n - 1][1], 0]], 'r', 'n'), c);
  for (let i = n - 1; i >= 0; i--) {
    const a = l[i], b = l[i + 1], t = ang(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = a[2] / 2;
    o += G(`translate(${r(a[0])} ${r(a[1])}) rotate(${r(t)})`, vol(C(`${-L * .15},0! ${L * .3},${-w * 1.05} ${L * .95},${-w * .8} ${L * 1.25},0! ${L * .95},${w * .8} ${L * .3},${w * 1.05}`), c, { dx: -1.5, dy: -2, m: trait(`${L * .1},${-w * .3} ${L * .6},${-w * .1} ${L * 1.1},${w * .1}`, 1.7) }));
  }
  const e = l[n];
  return o + G(`translate(${r(e[0])} ${r(e[1])}) rotate(${r(ang(l[n - 1], e))})`, plat(C('-3,-5.4! 3,-5.4! 3,5.4! -3,5.4!'), lien));
}
function cheveux(n, c, chap) { // renvoie {dos, avant, apres}
  const h = clair(c), s = mix(c, ENCRE, .55), v = (d, m, o) => vol(C(d), c, { trame: 1, m, dx: -4, dy: -3.5, ...(o || {}) });
  switch (n) {
    case 1: {
      const top = chap ? nuage(114, 74, 42, 34, 15, 5.5) : nuage(116, 56, 43, 39, 17, 6);
      const bcl = l => l.split('|').map(p => { const [x, y, k] = p.split(',').map(Number); return fil(`M${x} ${y}q${k}${-k} ${2 * k} 0q0 ${k * 1.2} ${-k * 1.1} ${k * .8}`, 1.7, s); }).join('');
      return {
        dos: vol(top, c, { trame: 1, dx: -6, dy: -5, m: bcl(chap ? '80,62,4|76,78,4|84,94,4|96,104,4|140,100,3' : '82,40,4|78,60,4|84,82,4|96,24,4|118,18,4|140,26,4|150,44,3|92,94,3') + (chap ? '' : traits('80,46 88,30 102,22|108,18 116,16 124,17', 3.4, h)) }),
        avant: vol(C('91,76! 86,66 92,58! 88,46 99,43! 101,32 113,35! 120,27 129,34! 139,31 142,42! 152,46 148,56! 150,64 145,66! 143,57 137,58! 134,50 127,54! 121,47 115,54! 107,50 104,59! 97,60 98,70!'), c, { m: bcl('98,50,3|112,42,3.4|128,42,3|138,50,2.4') })
      };
    }
    case 2: return {
      dos: tresse([[92, 86, 13], [82, 98, 15], [70, 107, 15], [57, 113, 14], [44, 115, 12], [33, 112, 10]], c, CORAIL) + v('140,38 118,30 98,38 88,58 88,84 100,98! 132,92! 146,62'),
      avant: v('90,82! 87,62 92,44 106,33 124,30 140,36 150,50 151,70! 146,62 142,52 134,43! 136,54 133,62! 126,56 122,42! 114,52 106,60 102,72! 98,70 96,76!', meches('124,33 110,42 98,62|128,34 140,42 147,56|116,34 102,42 93,58', s) + tache(C('98,46 106,38 116,35 106,43'), h)),
      apres: tresse([[146, 84, 11], [150, 96, 13], [151, 109, 14], [148, 122, 13], [143, 134, 11], [139, 144, 9]], c, CORAIL)
    };
    case 3: return {
      dos: v('140,36 116,28 96,34 86,48 78,52! 85,58 78,68! 86,72 82,84! 92,84 98,94! 128,84'),
      avant: v(chap ? '92,78! 86,62 90,44 106,33 126,30 144,38 152,54 153,68! 147,60 143,52! 144,62 138,67! 134,58 126,52! 126,62 117,66! 114,58 110,55! 106,66 98,68! 97,74!' : '92,78! 87,62 88,48 78,42! 90,40 94,34 88,22! 102,28 108,26 110,12! 118,22 126,24 138,14! 137,26 144,32 156,30! 149,40 153,54 153,68! 147,60 143,52! 144,62 138,67! 134,58 126,52! 126,62 117,66! 114,58 110,55! 106,66 98,68! 97,74!',
        meches('120,34 118,46 124,54|132,34 138,42 142,54|106,36 102,48 108,57|96,44 92,54 95,66', s) + tache(C('97,44! 104,38 112,37! 110,41 104,43'), h) + tache(C('120,35 128,34 134,38! 127,38'), h))
    };
    case 4: return {
      dos: (chap ? v('96,60! 82,58 66,66 54,82 46,104 32,112! 48,116 44,132 34,142! 58,140 72,124 78,104 92,92 102,78!', meches('90,68 70,78 60,104|92,76 76,92 66,122', s) + tache(C('78,64 66,74 58,90 68,78'), h))
        : v('106,30! 92,8 70,2 52,12 40,34 40,60 26,76! 42,78 42,94 32,108! 54,102 66,84 66,62 72,46 90,42 102,46!', meches('98,24 76,16 58,28 52,58|100,32 80,30 64,44 58,76', s) + tache(C('82,8 64,12 52,26 48,40 60,24'), h))) + v('140,38 118,30 98,36 88,54 90,76 100,88! 136,74'),
      avant: (chap ? '' : plat(tube([[98, 27, 8], [103, 34, 9], [104, 43, 8]]), TURQ)) +
        v('93,78! 87,62 91,46 104,35 124,30 142,37 152,52 154,72 148,88! 145,74 143,62 136,50! 128,58 116,62 102,62! 100,70 98,76!', meches('108,36 122,42 134,48|98,44 112,52 126,54|140,40 147,52 149,72', s) + tache(C('98,48 108,40 120,38 108,46'), h))
    };
    default: return {
      dos: v('140,36 118,25 96,31 82,46 70,56 50,58! 60,64 66,66 54,80 32,86! 48,90 60,88 54,104 38,116! 60,115 76,104 74,120 66,132! 88,124 104,104 134,92! 146,60', meches('86,52 74,68 56,80|92,62 80,86 58,106|94,76 88,102 74,124|80,58 70,64 60,64', s) + tache(C('78,56 68,72 52,83 66,80 80,68'), h)),
      avant: v((chap ? '91,82! 86,64 89,46 103,32 122,27 141,34' : '91,82! 86,64 89,46 100,34! 98,24 88,18! 102,19 112,27! 112,16 124,8! 120,18 126,26 141,32') + ' 152,46 160,62 166,64! 162,76 151,86! 149,72 144,58 137,46! 139,58 134,67! 128,60 123,46! 119,60 110,68! 109,60 107,54! 103,68 97,74! 95,76!', meches('124,30 126,42 132,56|132,32 142,42 150,62|112,31 106,44 107,54|102,36 95,50 95,66', s) + tache(C('96,50! 101,41 111,35! 109,42 103,49'), h) + tache(C('116,34 124,32 132,35! 124,37'), h))
    };
  }
}
/* ---- coiffes ---- */
function coiffe(n, hx) {
  switch (n) {
    case 1: return { // bandana
      dos: vol(C('92,54! 78,50 66,40 54,42! 60,50 52,58! 68,62 84,62 94,62!'), CORAIL) + vol(C('94,58! 82,64 74,76 62,80! 72,84 72,92! 86,84 92,74 98,64!'), CORAIL),
      av: vol(C('88,62! 87,44 98,29 120,23 141,29 152,46 153,54! 142,46 122,43 104,49'), CORAIL, { trame: 1, m: [[98, 46], [108, 34], [118, 40], [122, 28], [132, 36], [142, 34], [147, 46], [94, 56], [133, 45]].map(p => tache(ell(p[0], p[1], 2, 2), '#fff6e0')).join('') + traits('92,56 100,42 112,33', 1.8) }) + plat(ell(93, 59, 5, 6), '#ff8a70')
    };
    case 2: return { // tricorne
      dos: '', av: vol(C('106,22 100,2 84,-6 66,-2! 74,4 68,10! 80,14 78,22! 92,26 104,34!'), '#fff', { m: trait('104,28 92,8 74,1', 1.6) }) +
        vol(C('97,44! 98,20 112,12 130,13 143,24 146,44!'), '#2a3f86', { trame: 1 }) +
        vol(C('68,40! 84,42 92,32 102,26! 118,36 134,36 146,24! 152,36 162,42 174,38! 166,54 146,59 122,56 98,62 78,56'), '#2a3f86', { trame: 1, m: tache(C('90,46 104,42 122,45 108,46'), '#5a74c8') }) + fil('M68 40Q86 43 102 26Q124 42 146 24Q156 44 174 38', 5) + fil('M68 40Q86 43 102 26Q124 42 146 24Q156 44 174 38', 2.4, SOLEIL) +
        etoile(124, 45, 7, SOLEIL)
    };
    case 3: return { // béret
      dos: '', av: vol(C('91,48! 78,44 70,30 78,16 100,8 126,8 146,18 152,34 149,46! 134,40 112,40'), PRUNE, { trame: 1, dx: -4, m: tache(C('82,26 92,17 108,14 94,22 86,32'), '#a878dc') + traits('92,46 96,34 92,24|148,44 142,34 144,26', 1.8) }) + plat(tube([[90, 49, 6], [112, 41, 6], [134, 41, 6], [150, 47, 6]]), mix(PRUNE, ENCRE, .3)) + plat(tube([[106, 9, 4], [108, 2, 5]]), PRUNE) + etoile(136, 28, 6, SOLEIL)
    };
    case 4: return { // casque
      dos: '', av: fil(C('93,70 90,46 102,28 122,22 141,29 150,46', 1), 9) + fil(C('93,70 90,46 102,28 122,22 141,29 150,46', 1), 5, CORAIL) + fil(C('95,42 104,30 120,25', 1), 1.6, '#ffc2b5') +
        vol(ell(149, 60, 6, 11), '#33304a', { sw: 2 }) + vol(ell(94, 70, 11, 14), '#33304a', { trame: 1 }) + vol(ell(91, 70, 8, 11), CORAIL, { dx: -2 }) + fil('M87 73q2-5 4 0t4 0', 1.8, '#fff') + fil(C('90,84 90,98 108,96 116,94', 1), 4) + fil(C('90,84 90,98 108,96 116,94', 1), 1.6, '#8d87b5') + plat(ell(116, 94, 4, 3), CORAIL)
    };
    case 5: return { // antennes
      dos: '', av: fil(C('91,60 92,44 104,31 122,27 140,32 149,46', 1), 7) + fil(C('91,60 92,44 104,31 122,27 140,32 149,46', 1), 3.4, FEUILLE) +
        [['108,30 104,16 92,12 82,4', 80, 2], ['134,29 140,16 152,14 160,8', 163, 6]].map(a => fil(C(a[0], 1), 5) + fil(C(a[0], 1), 2, '#8fe06a') + vol(ell(a[1], a[2], 8, 8), '#ffe45c', { o: '#ff9d3b', sw: 2, m: tache(ell(a[1] - 3, a[2] - 3, 2.4, 2.4), '#fff') }) + traits(`${a[1] - 11},${a[2] - 5} ${a[1] - 17},${a[2] - 8}|${a[1] + 10},${a[2] - 6} ${a[1] + 15},${a[2] - 10}|${a[1] + 11},${a[2] + 5} ${a[1] + 17},${a[2] + 8}`, 2.4, '#ff9d3b')).join('')
    };
    case 6: return { // corail
      dos: '', av: [[[104, 34], [96, 20], [86, 14], CORAIL], [[98, 22], [101, 12], [98, 4], CORAIL], [[116, 30], [114, 14], [106, 4], '#ff8fa8'], [[114, 16], [120, 8], [122, -2], '#ff8fa8'], [[130, 30], [134, 14], [130, 4], CORAIL], [[133, 16], [142, 10], [146, 2], CORAIL], [[142, 36], [150, 26], [160, 22], '#ff8fa8']].map(b => bord(tube([[b[0][0], b[0][1], 7], [b[1][0], b[1][1], 6], [b[2][0], b[2][1], 5]]), b[3])).join('') +
        vol(C('90,56! 92,40 106,30 124,27 142,33 151,48! 140,41 122,38 104,43'), '#ffd873', { dx: -1 }) + [[98, 44], [148, 42]].map(p => plat(ell(p[0], p[1], 4, 4), '#fff')).join('') + etoile(123, 32, 9, TURQ, .2) + vol(C('104,42! 103,33 110,31 116,36!'), '#fff6e0', { sw: 1.5 }) + vol(C('131,34! 135,29 142,32 141,40!'), '#fff6e0', { sw: 1.5 })
    };
    case 7: return { // bonnet requin
      dos: vol(C('88,46! 74,44 62,34 52,18! 50,40 58,52 46,68! 66,68 84,64 92,60!'), '#5b8fb0', { trame: 1 }),
      av: vol(C('104,20! 100,2 88,-8! 112,-6 126,4 132,18!'), '#5b8fb0', { trame: 1 }) +
        vol(C('87,62! 84,42 94,22 118,14 142,20 155,40 157,56! 142,48 122,45 102,50'), '#6fa8c9', { trame: 1, dx: -4, m: tache(C('94,36 102,26 114,21 104,30'), '#c5e6f5') + traits('88,48 94,46 98,42|89,54 96,51 101,46', 1.8) }) +
        plat(C('87,62! 93,56 100,52! 101,61! 106,51! 111,48! 114,57! 118,47! 124,46! 128,55! 131,46! 137,47! 142,57! 144,49! 150,51! 155,62! 157,54! 154,50 140,42 122,39 102,44 90,52'), '#fff', ' stroke-width="1.6"') +
        plat(ell(112, 32, 4.4, 5), '#fff', ' stroke-width="1.5"') + tache(ell(113, 33, 2.2, 2.8), ENCRE) + plat(ell(141, 31, 3.6, 4.6), '#fff', ' stroke-width="1.5"') + tache(ell(142, 32, 1.8, 2.6), ENCRE)
    };
    default: return { dos: '', av: '' };
  }
}
function hero(look, e, vb) {
  look = Object.assign({ peau: 1, coiffure: 0, cheveux: 0, tenue: 0, coiffe: 0 }, look || {});
  e = POSES[e] ? e : 'neutre';
  const choix = (k, d) => OPTIONS[k][look[k]] || OPTIONS[k][d || 0];
  const peau = choix('peau', 1).couleur, cc = choix('cheveux').couleur, P = POSES[e], J = P.J || JAMBES;
  return feuille(() => {
    const T = tenue(look.tenue, peau, P, e), ch = [2, 3, 7].indexOf(look.coiffe) >= 0, H = cheveux(look.coiffure, cc, ch), K = coiffe(look.coiffe);
    const sp = ombre(peau), fonce = look.peau > 2;
    const enTete = s => rot(P.tete, 118, 106, G('translate(12.2 10.6) scale(.9)', s));
    // tête
    const sc = mix(cc, ENCRE, look.cheveux === 0 ? .4 : .3);
    const visage = vol(C('93,60 95,78 104,92 118,101 128,103 138,96 147,83 150,73 148,64 148,52 138,38 118,34 100,42'), peau, { dx: -2.5, dy: -2, m: tache(C('90,54! 150,46! 150,58 138,56 122,60 104,66 96,82! 90,80!'), sp) + (fonce ? tache(ell(131, 84, 1.6, 3), clair(peau)) : '') }) +
      vol(C('97,68 90,63 87,72 91,81 98,81'), peau, { dx: -1.5, m: trait('96,69 91,70 94,78', 1.5) }) +
      bord(C('92,84! 96,88 94,93 89,92 88,87'), '#fff6e0', ' stroke-width="1.4"') +
      joue(106, 88, fonce ? '#e0705a' : '#f0705f', .9) + joue(140, 86, fonce ? '#e0705a' : '#f0705f', .75) +
      ['112,87', '117,86', '115,90'].map(p => { p = p.split(','); return tache(ell(+p[0], +p[1], .8, .8), mix(peau, '#7a2b10', .55)); }).join('') +
      trait('130,79 133,84 129,85.4', 1.8, 0, .7) +
      oeil(113, 73, 9.6, 11, -1, e, { cils: 2, cil: 3.6 }) + oeil(138, 72, 7, 10.6, 1, e, { cils: 2, cil: 3.4 }) +
      sourcil(112, 58.6, 8.6, -1, e, sc, 4) + sourcil(139, 57.6, 6.6, 1, e, sc, 3.8) +
      (P.pv === 'bouche' ? '' : bouche(128, 92, e === 'joie' ? 9 : 6.6, e));
    const lianes = s => s ? halo(s, 4.6) : '';
    // porte-voix
    const mains = P.P[2];
    let pv = '';
    if (P.pv === 'epaule') pv = porteVoix(97, 134, 213, .98);
    if (P.pv === 'bas') pv = porteVoix(mains[0] - 6, mains[1] - 13, e === 'ko' ? 128 : 112, .92);
    if (P.pv === 'bouche') pv = porteVoix(141, 96, -9, 1.02, 1);
    const cap = T.dos || '';
    const brP = bras(P.P, T.b, e === 'attaque' ? 'ouverte' : 'poing', e !== 'attaque'), brL = bras(P.L, T.b, P.mL, P.mL !== 'ouverte' && P.mL !== 'poing');
    const haut = (att) => rot(P.inc, 118, 184, s0(att));
    const s0 = () => enTete(K.dos + H.dos) + cap;
    const corps = vol(tube([[118, 96, 13], [118, 114, 15]], 'p'), peau, { dx: 0, dy: -9, sw: 1.8 }) + T.torse + (T.col || '');
    const tete = halo(enTete(visage + H.avant + K.av), 4.4);
    const buste = P.pv === 'bouche'
      ? halo(brP, 4) + corps + tete + enTete(H.apres || '') + halo(pv + brL, 4.2)
      : (P.mL === 'hanche' || P.mL === 'molle' ? corps + brL : corps) + pv + halo(brP, 3.6) + tete + (H.apres ? lianes(enTete(H.apres)) : '') + (P.mL === 'hanche' || P.mL === 'molle' ? '' : halo(brL, 4));
    const tout = haut() + jambe(J.L, T.j, 1) + halo(jambe(J.P, T.j, 0) + (T.j.long ? tache(C('101,168! 138,168! 138,188 136,196! 126,196 119,203! 112,197 102,196! 101,184'), T.j.pant) + trait('119,186 120,196 119,206', 2) + traits('111,199 106,197 102,192|126,198 131,196 135,190', 1.6) : ''), 3.2) + rot(P.inc, 118, 184, buste);
    const fin = halo(tout, 4.4) + rot(P.inc, 118, 184, enTete(signes(e, 120, look.coiffe || look.coiffure === 1 ? 14 : 26, 34, 1.15, 1)));
    return P.dx ? G(`translate(${P.dx})`, fin) : fin;
  }, vb);
}

/* ---------- interface publique ---------- */
const DESSINS = {}, CADRES = { hero: '58 -3 126 126' };
window.PERSOS = {
  OPTIONS, NOMS: { hero: 'Toi' }, hero,
  dessin(id, e, look) {
    if (id === 'hero') return hero(look, e);
    const D = DESSINS[id]; if (!D) return feuille(() => '');
    return feuille(() => D(e || 'neutre'));
  },
  buste(id, e, look) {
    let v = CADRES[id] || '60 0 120 120';
    if (e === 'ko') { // la tête penche : le cadre la suit
      const b = v.split(' '), m = /^(muffle|shush|blank|zip|cork|mute|murk|hush|bouchon)/.test(id) ? 14 : -14;
      v = [+b[0] + m, +b[1] + 3, b[2], b[3]].join(' ');
    }
    if (id === 'hero') return hero(look, e, v);
    const D = DESSINS[id]; return feuille(() => D ? D(e || 'neutre') : '', v);
  },
  _: { DESSINS, CADRES, uid, r, mix, ombre, clair, pts, C, tube, spir: spirale, trait, traits, vol, plat, bord, tache, fil, ell, G, rot, halo, oeil, sourcil, bouche, etoile, goutte, veine, signes, joue, main, ang, entre, membre, bandes, nuage, chaussure, tresse, porteVoix, jambe, bras, cou, spirale,
    trame: () => `url(#${TR})`, ENCRE, PAPIER, SOLEIL, CORAIL, TURQ, MER, PRUNE, FEUILLE, LAITON }
};
})();
