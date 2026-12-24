// Outils communs des essais : petit serveur + navigateur
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const RACINE = path.join(__dirname, ".."), T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png", ".webmanifest": "application/manifest+json", ".bin": "application/octet-stream" };
exports.servir = () => new Promise(ok => { const s = http.createServer((q, r) => { let f = path.join(RACINE, decodeURIComponent(q.url.split("?")[0])); if (f.endsWith("/")) f += "index.html"; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "Content-Type": T[path.extname(f)] || "text/plain" }); r.end(e ? "" : d); }); }).listen(0, () => ok([s, "http://localhost:" + s.address().port + "/"])); });
exports.page = async (nav, url, { w = 390, h = 844, etat = null, tactile = true } = {}) => {
  const c = await nav.newContext({ viewport: { width: w, height: h }, hasTouch: tactile }), p = await c.newPage(); p.erreurs = [];
  p.on("pageerror", e => p.erreurs.push(e.message + "\n" + (e.stack || "").split("\n").slice(1, 3).join("\n"))); p.on("console", m => { if (m.type() === "error" && !/404|Failed to load/.test(m.text())) p.erreurs.push("console: " + m.text()); });
  if (etat) await c.addInitScript(s => { if (!localStorage.getItem("saltwind-1")) localStorage.setItem("saltwind-1", s); }, JSON.stringify(etat)); await p.goto(url); await p.waitForSelector(".ecran-titre", { timeout: 15000 }); return p;
};
exports.nav = () => chromium.launch();
