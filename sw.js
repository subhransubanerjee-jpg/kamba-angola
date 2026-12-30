/* Kamba Angola offline service worker */
const CORE="kamba-513e662543",FILES=["./", "data.json", "fonts/dela-ext.woff2", "fonts/dela.woff2", "fonts/is-400.woff2", "fonts/is-600.woff2", "fonts/is-700.woff2", "fonts/is-ext-400.woff2", "fonts/is-ext-600.woff2", "fonts/is-ext-700.woff2", "geo.json", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/qr.png", "index.html", "lib/d3.min.js", "lib/topojson-client.min.js", "manifest.webmanifest", "pois.json"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CORE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("kamba-")&&k!==CORE)await caches.delete(k);await self.clients.claim();})()));
const net=async(q,key)=>{const r=await fetch(q);if(r.ok){const c=await caches.open(CORE);c.put(key||q,r.clone());}return r;};
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 if(e.request.mode==="navigate"){e.respondWith(net(e.request,"index.html").catch(()=>caches.match("index.html")));return;}
 if(/\.json$/.test(u.pathname)){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>{const n=net(e.request);if(h){n.catch(()=>{});return h;}return n;}));return;}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||net(e.request)));});
