/* newest version when online, saved copy when offline */
const C='hof-127',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','badge-96.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('hof-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('./'):Response.error()))))});
/* phone alerts */
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch{}const x=(v,n)=>String(v||'').slice(0,n);e.waitUntil(self.registration.showNotification(x(m.t,80)||'Fantasy Hall of Fame',{body:x(m.b,300),tag:x(m.k,150)||'hof',icon:'icon-192.png',badge:'badge-96.png',data:{g:x(m.g,20)}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const g=/^b:(live|mine)$/.test(e.notification.data?.g||'')?e.notification.data.g:'';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async a=>{const c=a.find(q=>q.url.startsWith(self.registration.scope));if(c){try{await c.focus();if(g)c.postMessage({hofGo:g});return}catch{}}return self.clients.openWindow('./'+(g?'?go='+g:''))}))});
