// แคชตัวแอปให้เปิดได้ตอนไม่มีเน็ต: ตัวแอปดึงของใหม่ก่อน รูปใช้ของที่แคชไว้ก่อน
const V='tft-4',APP=['./','index.html','app.js','data.js','icon.svg','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(APP)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='img').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.origin===location.origin)e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
 else if(/ddragon|fonts\.(googleapis|gstatic)/.test(u.host))e.respondWith(caches.open('img').then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}))});
