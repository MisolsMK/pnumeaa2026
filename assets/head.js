// 화면 맨 위: 로그인 전과 뒤에 보이는 것을 나누고, 어디서나 로그아웃할 수 있게 합니다. 모양은 assets/site.css의 .if-out .if-in .if-adm
// 여기서 정하는 것은 단추를 보일지뿐입니다. 실제 권한은 서버(DB)가 확인합니다.
(function(){
var U='https://uzfocbhtydbxtsginzkb.supabase.co',K='sb_publishable_O-jpvLawus2oC2YAvEy1Mw_4C_wAjet',D=document.documentElement,T=null;
function keys(){return Object.keys(localStorage).filter(function(k){return /^sb-.*-auth-token$/.test(k)})}
try{var k=keys()[0];if(k){D.classList.add('in');T=JSON.parse(localStorage.getItem(k));if(T&&T.user&&localStorage.getItem('pnume_adm')===T.user.id)D.classList.add('adm')}}catch(e){}
function api(p,o){return fetch(U+p,Object.assign({headers:{apikey:K,authorization:'Bearer '+T.access_token}},o||{}))}
function role(r){D.classList.toggle('adm',!!r);try{r?localStorage.setItem('pnume_adm',T.user.id):localStorage.removeItem('pnume_adm')}catch(e){}}
document.addEventListener('DOMContentLoaded',function(){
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
