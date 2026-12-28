// 화면 맨 위: 로그인 전과 뒤에 보이는 것을 나누고, 어디서나 로그아웃할 수 있게 합니다. 모양은 assets/site.css의 .if-out .if-in .if-adm
// 여기서 정하는 것은 단추를 보일지뿐입니다. 실제 권한은 서버(DB)가 확인합니다.
// 맨 위 줄 왼쪽에 검색과 글자 크기 단추도 여기서 넣습니다.
(function(){
var U='https://uzfocbhtydbxtsginzkb.supabase.co',K='sb_publishable_O-jpvLawus2oC2YAvEy1Mw_4C_wAjet',D=document.documentElement,T=null;
function keys(){return Object.keys(localStorage).filter(function(k){return /^sb-.*-auth-token$/.test(k)})}
try{var k=keys()[0];if(k){D.classList.add('in');T=JSON.parse(localStorage.getItem(k));if(T&&T.user&&localStorage.getItem('pnume_adm')===T.user.id)D.classList.add('adm')}}catch(e){}
// 카카오톡방 안내 상자가 있던 화면이면, 화면을 그리기 전에 그 자리를 먼저 잡아 둡니다(높이는 member.js가 적어 둔 값). 아래가 밀리지 않게 하려는 것입니다.
try{var oc=JSON.parse(localStorage.getItem('pnume_oc')||'null'),pg=location.pathname.split('/').pop()||'index.html';if(oc&&oc.w===window.innerWidth&&oc.h){var oh=oc.h[pg];if(!oh)for(var ok in oc.h){oh=oc.h[ok];break}if(oh){D.classList.add('oc-wait');D.style.setProperty('--oc-h',oh+'px')}}}catch(e){}
function api(p,o){return fetch(U+p,Object.assign({headers:{apikey:K,authorization:'Bearer '+T.access_token}},o||{}))}
function role(r){D.classList.toggle('adm',!!r);try{r?localStorage.setItem('pnume_adm',T.user.id):localStorage.removeItem('pnume_adm')}catch(e){}}
// 글자 크기: 보통, 크게, 아주 크게. 고른 크기는 이 기기에 기억해 두고 화면이 그려지기 전에 맞춥니다.
var FZ=['','1.1','1.2'],FN=['보통','크게','아주 크게'];
// 글자를 키우면 화면이 그만큼 좁아진 셈이라, 좁은 화면용 메뉴로 바꿔 준다 (.nar: 줄 세 개 메뉴, .tiny: 맨 위 줄 줄임)
function fit(){var w=window.innerWidth/(+D.style.zoom||1);D.classList.toggle('nar',!!D.style.zoom&&w<1140);D.classList.toggle('tiny',w<385)}
window.addEventListener('resize',fit);
function fz(n,keep){n=FZ[n]==null?0:n;D.style.zoom=FZ[n];D.setAttribute('data-fz',n);fit();if(keep)try{n?localStorage.setItem('pnume_fz',n):localStorage.removeItem('pnume_fz')}catch(e){}
  [].forEach.call(document.querySelectorAll('.util .fz button'),function(b,i){b.setAttribute('aria-pressed',String(i===n))})}
try{var z=+localStorage.getItem('pnume_fz')||0;if(z)fz(z);else fit()}catch(e){}
function tools(){var w=document.querySelector('.util .wrap');if(!w||w.querySelector('.ut'))return;
  var u=document.createElement('span'),a=document.createElement('a'),g=document.createElement('span');u.className='ut';
  a.href='search.html';a.className='sr';a.innerHTML='<svg viewBox="0 0 20 20" width="13" height="13" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';a.appendChild(document.createTextNode('검색'));
  g.className='fz';g.setAttribute('role','group');g.setAttribute('aria-label','글자 크기');
  FN.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.textContent='가';b.title='글자 '+t;b.setAttribute('aria-label','글자 '+t);b.onclick=function(){fz(i,1)};g.appendChild(b)});
  u.appendChild(a);u.appendChild(g);w.insertBefore(u,w.firstChild);fz(+D.getAttribute('data-fz')||0)}
// 연결 위에 마우스를 올리거나 누르기 시작하면 다음 화면의 글만 미리 받아 둡니다(받기만 하고 실행하지는 않습니다). 지원하지 않는 브라우저는 그냥 지나갑니다.
try{if(HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){var sp=document.createElement('script');sp.type='speculationrules';sp.textContent=JSON.stringify({prefetch:[{where:{and:[{href_matches:'/*.html*'},{not:{selector_matches:'[target=_blank],[download],[data-out]'}}]},eagerness:'moderate'}]});document.head.appendChild(sp)}}catch(e){}
document.addEventListener('DOMContentLoaded',function(){
  tools();
  if(!D.classList.contains('in'))return;
  document.querySelectorAll('.hd-cta .btn-line,.drawer .auth .btn-line,footer a[href="login.html"]').forEach(function(b){if(b.textContent.trim()==='로그인')b.textContent='마이페이지'});
  if(T&&T.user&&T.access_token&&T.expires_at*1000>Date.now())api('/rest/v1/profiles?select=role,status&id=eq.'+T.user.id).then(function(r){return r.ok?r.json():null}).then(function(a){if(a)role(a[0]&&a[0].status==='approved'&&(a[0].role==='admin'||a[0].role==='owner'))}).catch(function(){});
});
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('[data-out]');if(!a)return;e.preventDefault();
  var end=function(){try{Object.keys(localStorage).forEach(function(k){if(/^sb-/.test(k)||k==='pnume_adm')localStorage.removeItem(k)})}catch(x){}location.href='index.html'};
  if(!T||!T.access_token)return end();
  Promise.race([api('/auth/v1/logout?scope=local',{method:'POST'}).catch(function(){}),new Promise(function(r){setTimeout(r,2500)})]).then(end);
});
})();
