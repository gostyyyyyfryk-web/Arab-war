/* حرب العرب — v4: + ملفات Firebase تنحفظ بالجوال عشان الاتصال يصير أسرع.
   v3: الصفحة دايماً من النت أول (آخر تحديث)، والصور تنحفظ بالجوال */
const C='arabwar-cache-v3';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k!=='arabwar-cache-v2')await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method==='GET'&&u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')){e.respondWith((async()=>{const c=await caches.open(C);const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);try{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone())}catch(x){}return res})());return}
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const img=/\/i-[0-9a-f]{12}\.(webp|jpg|png)$/.test(u.pathname);
  e.respondWith((async()=>{
    if(img){for(const n of [C,'arabwar-cache-v2']){const hit=await (await caches.open(n)).match(r,{ignoreSearch:true});if(hit)return hit}
      const res=await fetch(r).catch(()=>null);if(res&&res.ok)(await caches.open(C)).put(r,res.clone());return res||new Response('',{status:503})}
    const nav=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html');
    const key=nav?new Request(u.origin+u.pathname.replace(/\/$/,'/index.html')):r;const cache=await caches.open(C);
    try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),nav?6000:8000);const res=await fetch(r,{cache:'no-store',signal:ctl.signal});clearTimeout(t);if(res&&res.ok)cache.put(key,res.clone());return res}
    catch(err){const hit=(await cache.match(key,{ignoreSearch:true}))||(await (await caches.open('arabwar-cache-v2')).match(key,{ignoreSearch:true}));return hit||new Response('Offline',{status:503})}
  })());
});
