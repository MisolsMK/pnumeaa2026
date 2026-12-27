// 기기 알림: 서버가 보낸 알림을 띄우고, 누르면 그 글로 갑니다. 화면을 저장해 두는 기능은 없습니다.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){var d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'부산대학교 기계동문회',{body:d.body||'',icon:'/assets/icon-192.png',badge:'/assets/favicon-32.png',tag:d.id,lang:'ko',data:{url:d.url||'',id:d.id}}))});
self.addEventListener('notificationclick',function(e){e.notification.close();var d=e.notification.data||{},u=new URL('/'+String(d.url||'').replace(/^\/+/,''),self.location.origin);
  if(u.origin!==self.location.origin)return;if(d.id)u.searchParams.set('n',d.id);
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(L){for(var i=0;i<L.length;i++)if('navigate' in L[i])return L[i].focus().then(function(c){return c.navigate(u.href)}).catch(function(){return self.clients.openWindow(u.href)});return self.clients.openWindow(u.href)}))});
