
const prefix='folio:'+self.registration.scope+':',version=prefix+'1.7.0-48c4173445d9'
const files=["index.html","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png","maskable-512.png"]
const absolute=file=>new URL(file,self.registration.scope).href
const home=absolute('index.html')
self.addEventListener('install',event=>event.waitUntil((async()=>{
let cache=await caches.open(version)
try{await cache.addAll(files.map(file=>new Request(absolute(file),{cache:'reload'})))}catch(error){await caches.delete(version);throw error}
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
for(let key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
await self.clients.claim()
})()))
self.addEventListener('message',event=>{if(event.data==='activate')event.waitUntil(self.skipWaiting())})
self.addEventListener('fetch',event=>{
let req=event.request,u=new URL(req.url)
if(req.method!=='GET'||u.origin!==self.location.origin)return
u.search='';u.hash=''
let key=u.href===self.registration.scope?home:u.href
if(!files.some(file=>absolute(file)===key))return
event.respondWith((async()=>{
let cache=await caches.open(version),saved=await cache.match(key)
if(saved)return saved
let response=await fetch(req)
if(response.ok&&response.type==='basic')await cache.put(key,response.clone())
return response
})())
})
