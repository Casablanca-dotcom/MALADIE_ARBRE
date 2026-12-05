var V="tabib-v2";
var L=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
var X=["https://cdn.tailwindcss.com","https://cdn.jsdelivr.net/npm/marked/marked.min.js","https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css","https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=Tajawal:wght@400;500;700&display=swap"];

self.addEventListener("install",function(e){
  e.waitUntil(caches.open(V).then(function(c){
    return c.addAll(L).then(function(){
      return Promise.all(X.map(function(u){
        return fetch(u,{mode:"no-cors"}).then(function(r){return c.put(u,r)}).catch(function(){});
      }));
    });
  }));
  self.skipWaiting();
});

self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}));
  }));
  self.clients.claim();
});

self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.method!=="GET"||r.url.indexOf("generativelanguage.googleapis.com")>-1)return;
  e.respondWith(caches.match(r).then(function(hit){
    var net=fetch(r).then(function(res){
      if(res&&(res.ok||res.type==="opaque")){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}
      return res;
    }).catch(function(){return hit||caches.match("index.html")});
    return hit||net;
  }));
});
