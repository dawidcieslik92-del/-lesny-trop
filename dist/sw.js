// Network-first so a home-screen installation receives new releases when online.
// Offline fallback is best-effort and only serves previously cached static assets.
const version='lesny-trop-0.8.0';
const scope=new URL(self.registration.scope);
const staticExt=/\.(?:html|css|js|webp|png|glb|wasm|json|webmanifest)$/i;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('lesny-trop-')&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const isGamePage=req.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===new URL('index.html',scope).pathname);
 if(!isGamePage&&!staticExt.test(url.pathname))return;
 event.respondWith((async()=>{
  let cache=null;try{cache=await caches.open(version)}catch{}
  const key=isGamePage?new URL('index.html',scope).href:req;
  try{
   const response=await fetch(req,{cache:'no-cache'});
   if(response.ok&&cache)try{await cache.put(key,response.clone())}catch{}
   return response
  }catch(error){const previous=cache?await cache.match(key):null;if(previous)return previous;throw error}
 })());
});
