const CACHE_NAME='tiger-cow-music-v42';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.png','./logo.webp','./story-music.webp','./story-moonlight.webp','./IMG_2641.jpeg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok)caches.open(CACHE_NAME).then(c=>c.put(e.request,r.clone()));return r}).catch(async()=>await caches.match(e.request)||new Response('网络不可用',{status:503})))});
