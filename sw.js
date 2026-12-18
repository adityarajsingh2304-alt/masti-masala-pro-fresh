const CACHE='masti-masala-shell-v222';
const SHELL=['./','./index.html','./app.html','./style.css?v197','./professional-web.css?v1','./hiiclub-ui.css?v5','./responsive-video.css?v14','./app.js?v227','./supabase-config.js','./brand-logo.svg','./manifest.webmanifest','./profile-welcome.css?v1','./profile-welcome.js?v1','./data-deletion.html','./agency.html','./agency-site.css?v2'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('masti-masala-shell-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);if(url.origin!==self.location.origin)return;
 if(url.pathname.includes('/functions/v1/')||url.pathname.includes('/rest/v1/')||url.pathname.includes('/auth/v1/'))return;
 if(req.mode==='navigate'){
  event.respondWith(fetch(req).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}return response;}).catch(()=>caches.match(req).then(hit=>hit||caches.match('./app.html'))));
  return;
 }
 if(/\.(?:js|css|svg|webmanifest)$/.test(url.pathname)){
  event.respondWith(fetch(req).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}return response;}).catch(()=>caches.match(req).then(hit=>hit||caches.match(url.pathname.replace(/^.*\//,'./')))));
 }
});