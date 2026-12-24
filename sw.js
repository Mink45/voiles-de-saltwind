// Permet de jouer sans internet. Changer le numéro à chaque mise à jour du jeu ;
// changer VOIX seulement quand les fichiers voix/*.bin changent (ils sont lourds).
const PREFIXE = "saltwind-", CACHE = PREFIXE + "jeu-1", VOIX = PREFIXE + "voix-1";
const FICHIERS = ["./", "index.html", "style.css", "art/decors.css", "art/persos.js", "art/persos2.js", "art/decors.js", "art/objets.js",
  "contenu/ile1.js", "contenu/ile2.js", "contenu/ile3.js", "contenu/ile4.js", "contenu/ile5.js", "contenu/ile6.js", "contenu/ile7.js", "contenu/ile8.js",
  "js/noyau.js", "js/questions.js", "js/jeux.js", "js/ecrans.js", "police/bangers-latin-400-normal.woff2", "police/grandstander-latin-wght-normal.woff2", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil((async () => {
  await (await caches.open(CACHE)).addAll(FICHIERS.map(f => new Request(f, { cache: "reload" })));
  await (await caches.open(VOIX)).add(new Request("voix/index.json", { cache: "reload" })).catch(() => {});
})()));
// n'efface que les anciennes versions de CE jeu : d'autres jeux partagent la même adresse
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIXE) && k !== CACHE && k !== VOIX) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(u.pathname.includes("/voix/") ? VOIX : CACHE), garde = await c.match(e.request, { ignoreSearch: true }); if (garde) return garde;
    try { const r = await fetch(e.request); if (r.ok && r.status === 200) e.waitUntil(c.put(e.request, r.clone()).catch(() => {})); return r; }
    catch { return (e.request.mode === "navigate" && await c.match("index.html")) || Response.error(); }
  })());
});
