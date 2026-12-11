/* Delyse Worker – service worker. Ưu tiên mạng (luôn lấy bản mới khi có mạng), mất mạng thì dùng bản đã lưu. */
const CACHE='delyse_day-v2.9';
const CORE=['./','index.html','manifest.webmanifest','firebase-config.js','a/180.png','a/192.png','a/512.png','a/m512.png','a/logo.png','a/v.json'];
const CROSS=/^https:\/\/(www\.gstatic\.com\/firebasejs\/|fonts\.googleapis\.com\/|fonts\.gstatic\.com\/)/;
const SCOPE=new URL('./',self.registration.scope);
const keyOf=u=>u.origin===location.origin?u.origin+u.pathname:u.href; // bỏ ?query khi lưu
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(p=>{const u=new URL(p,SCOPE);return fetch(u.href,{cache:'reload'}).then(r=>{if(r.ok)return c.put(keyOf(u),r)})}))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith(CACHE.split('-')[0])).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),same=u.origin===location.origin;
  if(same?!u.pathname.startsWith(SCOPE.pathname):!CROSS.test(r.url))return;
  const key=keyOf(u);
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    try{const res=await fetch(r);if(res&&(res.ok||res.type==='opaque'))c.put(key,res.clone()).catch(()=>{});return res}
    catch(err){
      let hit=await c.match(key);
      if(!hit&&r.mode==='navigate')hit=await c.match(SCOPE.href)||await c.match(new URL('index.html',SCOPE).href);
      if(hit)return hit;throw err;
    }
  })());
});
