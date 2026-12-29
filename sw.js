const prefix='tainaya-missiya-',version=prefix+'1.3.0'
const root=self.registration.scope
const assets=['','index.html','game.js','style.css','icon.svg','fox.webp','zagadki.html','manifest.webmanifest','192.png','512.png','novogodniy-kvest.html','snow.js'].map(x=>root+x)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 await c.addAll(assets.map(x=>new Request(x,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 u.search=''
 if(e.request.method!=='GET'||!assets.includes(u.href))return
 e.respondWith(caches.open(version).then(async c=>(await c.match(u.href))||fetch(e.request)))
})
