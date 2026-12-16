/* حرب العرب — تخزين: الصور (i-*) تنزل مرة وحدة وتبقى بالجوال، والصفحة تفتح فوراً وتتحدث بالخلفية */
const C='arabwar-cache-v2';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const img=/\/i-[0-9a-f]{12}\.(webp|jpg|png)$/.test(u.pathname);
  const key=(r.mode==='navigate'||u.pathname.endsWith('/'))?new Request(u.origin+u.pathname.replace(/\/$/,'/index.html')):r;
  e.respondWith((async()=>{
    const cache=await caches.open(C),hit=await cache.match(key,{ignoreSearch:true});
    if(img){if(hit)return hit;const res=await fetch(r).catch(()=>null);if(res&&res.ok)cache.put(key,res.clone());return res||new Response('',{status:503})}
    const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok)cache.put(key,res.clone());return res}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    return (await net)||new Response('Offline',{status:503});
  })());
});
