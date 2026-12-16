/* حرب العرب — تخزين مؤقت: اللعبة تنزل مرة وحدة وبعدها تفتح من الجوال فوراً، والتحديث ينزل بالخلفية */
const C='arabwar-cache-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;           /* Firebase وأي موقع خارجي: بدون تخزين */
  const key=(r.mode==='navigate'||u.pathname.endsWith('/'))?new Request(u.origin+u.pathname.replace(/\/$/,'/index.html')):r;
  e.respondWith((async()=>{
    const cache=await caches.open(C),hit=await cache.match(key,{ignoreSearch:true});
    const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok)cache.put(key,res.clone());return res}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}                               /* يفتح فوراً من الجوال، ويحدّث بالخلفية */
    return (await net)||new Response('Offline',{status:503});
  })());
});
