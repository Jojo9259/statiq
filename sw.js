const key='e72a91a54b25c2b2b9a7',files=["./", "./index.html", "./style.css", "./report.css", "./app.webmanifest", "./apple-touch-icon.png", "./icon.svg", "./offline.html", "./app.js", "./worker.js"]
const prefix='statiq-cache:'+self.registration.scope+':'
const cacheName=prefix+key
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
})())
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(cacheName).then(cache=>cache.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))
}
