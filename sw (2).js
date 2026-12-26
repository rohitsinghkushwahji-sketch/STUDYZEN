// Network first, saved copy when offline. Account and AI requests are never cached.
const C="studyzen-v1",CDN=["cdn.jsdelivr.net","cdnjs.cloudflare.com","fonts.googleapis.com","fonts.gstatic.com"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(["./",
 "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js",
 "https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.2/marked.min.js",
 "https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.1.6/purify.min.js"
].map(u=>fetch(u,u==="./"?{}:{mode:"no-cors"}).then(r=>c.put(u,r))))))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||(u.origin!==location.origin&&!CDN.includes(u.hostname)))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:r.mode==="navigate"}).then(x=>x||Response.error())))});
