const prefix='tainaya-missiya-',version=prefix+'1.6.2'
const root=self.registration.scope
const assets=['','index.html','igra-s-podarkom.html','game.js','style.css','icon.svg','fox.webp','zagadki.html','manifest.webmanifest','192.png','512.png','novogodniy-kvest.html','snow.js','detektiv.html'].map(x=>root+x)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 await c.addAll(assets.map(x=>new Request(x,{cache:'reload'})))
 try{await c.add(new Request(root+'daily.html',{cache:'reload'}))}catch{}
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 u.search=''
 if(e.request.method!=='GET')return
 if(u.href===root+'daily.html'){
  e.respondWith((async()=>{
   const c=await caches.open(version)
   try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok){await c.put(u.href,r.clone());return r}}
   catch{}
   return (await c.match(u.href))||Response.redirect(root,302)
  })())
  return
 }
 if(!assets.includes(u.href))return
 e.respondWith(caches.open(version).then(async c=>(await c.match(u.href))||fetch(e.request)))
})
