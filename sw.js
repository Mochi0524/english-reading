// 自動產生：每次內容改變，版本號就會變，手機下次連網時會更新
const V='reader-9db2f3028f';
const FILES=["./", "./index.html", "./tool.html", "./scripts/M11505113_Assignment%20III_講稿.html", "./scripts/風險期末%202026-12-11.html", "./scripts/list.json", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// 先用快取（離線可開），有網路時順便更新
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(async c=>{
    const fresh=e.request.mode==='navigate'||e.request.url.endsWith('/list.json');
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;}).catch(()=>null);
    const hit=fresh?null:await c.match(e.request,{ignoreSearch:true});
    return hit||await net||await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?c.match('./'):Response.error());
  }));
});
