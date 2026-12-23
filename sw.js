var V='stats-app-v77',FILES=['./','index.html','laptop.html','manifest.webmanifest','manifest-laptop.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var rq=e.request; if(rq.method!=='GET')return;
  var nav=rq.mode==='navigate';
  function fromCache(){return caches.match(rq,{ignoreSearch:true}).then(function(m){return m||(nav?caches.match('index.html').then(function(i){return i||net;}):Response.error());});}
  var net=fetch(rq).then(function(r){if(r&&(r.ok||r.type==='opaque')){var cp=r.clone();caches.open(V).then(function(c){c.put(rq,cp);});}return r;});
  if(nav){ /* weak pitchside signal: give the network 3s, then use the saved copy */
    e.respondWith(Promise.race([net,new Promise(function(res,rej){setTimeout(function(){rej('slow');},3000);})]).catch(fromCache));
  } else { e.respondWith(net.catch(fromCache)); }
});
