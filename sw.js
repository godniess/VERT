'use strict';
const CACHE='vert-program-v10';
const ROOT=new URL('./',self.location.href);
const INDEX=new URL('index.html',ROOT).href;
const GUIDE=new URL('guides-v10.js',ROOT).href;
const OPTIONAL=['manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll([INDEX,GUIDE].map(url=>new Request(url,{cache:'reload'})));
 await Promise.allSettled(OPTIONAL.map(file=>cache.add(new Request(new URL(file,ROOT),{cache:'reload'}))));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(/^vert-program-v\d+$/.test(key)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
 const core=url.pathname===ROOT.pathname||url.pathname===new URL(INDEX).pathname;
 if(req.mode==='navigate'&&core){event.respondWith((async()=>{
  try{const res=await fetch(req,{cache:'no-cache'});if(res.ok&&(await res.clone().text()).includes('guides-v10.js')){try{const cache=await caches.open(CACHE);await cache.put(INDEX,res.clone())}catch(e){}return res}}catch(e){}
  return await (await caches.open(CACHE)).match(INDEX)||Response.error();
 })());return;}
 if(url.pathname===new URL(GUIDE).pathname){event.respondWith((async()=>{try{const res=await fetch(req,{cache:'no-cache'});if(res.ok){try{const c=await caches.open(CACHE);await c.put(GUIDE,res.clone())}catch(e){}return res}}catch(e){}return await (await caches.open(CACHE)).match(GUIDE)||Response.error()})());return;}
 if(OPTIONAL.some(file=>url.pathname===new URL(file,ROOT).pathname))event.respondWith((async()=>await caches.match(req)||fetch(req))());
});
