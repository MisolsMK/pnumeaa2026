// 회원 관련 공통 기능: 로그인 뒤 보던 화면으로 돌아가기, 동문 카카오톡방 안내.
// 카카오톡방 주소와 참여코드는 승인 회원에게만 서버가 내어 줍니다. 이 파일에 적지 마세요.
(function(){
function signed(){try{return Object.keys(localStorage).some(function(k){return /^sb-.*-auth-token$/.test(k)})}catch(e){return false}}
var PG=location.pathname.split('/').pop()||'index.html';
if(PG!=='login.html')document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="login.html"],[onclick*="openLogin"]');if(a&&!signed())try{sessionStorage.setItem('pnume_next',JSON.stringify([PG+location.hash,Date.now()]))}catch(x){}},true);
var U='https://uzfocbhtydbxtsginzkb.supabase.co',K='sb_publishable_O-jpvLawus2oC2YAvEy1Mw_4C_wAjet',B=document.querySelectorAll('[data-openchat]');
if(!B.length)return;
var st=document.createElement('style');
st.textContent='.oc{display:flex;align-items:center;justify-content:space-between;gap:16px 28px;flex-wrap:wrap;background:var(--brass-soft,var(--brass-soft));border-radius:14px;padding:20px 24px;color:var(--navy-800,var(--navy-800));text-align:left}.oc>div{flex:1 1 340px;min-width:0}.oc b.t{display:block;font-family:var(--serif,serif);font-size:18.5px;line-height:1.45}.oc p{font-size:14.5px;line-height:1.7;margin:4px 0 0;color:var(--ink-soft);word-break:keep-all}.oc p b{color:var(--navy-800,var(--navy-800))}.oc .go{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 22px;border-radius:10px;font-weight:800;font-size:15px;background:var(--navy-800,var(--navy-800));color:#fff;text-decoration:none;white-space:nowrap}.oc .go.k{background:#FEE500;color:#191600}.oc .go:hover{filter:brightness(.96)}.oc .cd{border:1px dashed var(--brass-deep);background:#fff;border-radius:8px;padding:3px 10px;font:inherit;font-weight:800;cursor:pointer;color:inherit}@media(max-width:560px){.oc{padding:18px}.oc .go{width:100%}}';
document.head.appendChild(st);
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function draw(title,lines,href,label,kakao,code){[].forEach.call(B,function(h){
  h.textContent='';var o=el('section','oc'),d=el('div');o.setAttribute('aria-label','동문 카카오톡방 안내');d.appendChild(el('b','t',title));
  lines.forEach(function(l){d.appendChild(el('p',null,l))});
  if(code){var p=el('p',null,'참여코드 '),c=el('button','cd',code);c.type='button';c.title='눌러서 복사';c.onclick=function(){navigator.clipboard.writeText(code).then(function(){c.textContent='복사했습니다';setTimeout(function(){c.textContent=code},1500)}).catch(function(){})};p.appendChild(c);d.appendChild(p)}
  o.appendChild(d);var a=el('a','go'+(kakao?' k':''),label);a.href=href;if(kakao){a.target='_blank';a.rel='noopener noreferrer'}o.appendChild(a);h.appendChild(o);h.hidden=false});keep()}
// 안내 상자가 늦게 끼어들면 그 아래가 한꺼번에 밀립니다. 그래서 지난번에 안내가 있었는지와 상자 높이만 이 기기에 적어 두었다가,
// 다음에는 자리를 먼저 잡습니다. 주소와 참여코드는 적어 두지 않습니다.
var CK='pnume_oc',C=null,KIND='g',GT='선후배와 교직원이 소식을 나누는 방입니다. 이름과 학번을 쓰는 방이라, 입장 주소는 가입 승인을 받은 분께만 보여 드립니다.';
try{C=JSON.parse(localStorage.getItem(CK)||'null')}catch(e){}
function keep(){var k=KIND;(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){try{var o=B[0].firstChild;if(!o)return;var H=(C&&C.w===innerWidth&&C.h)||{};H[PG]=Math.round(o.getBoundingClientRect().height);C={k:k,w:innerWidth,h:H};localStorage.setItem(CK,JSON.stringify(C))}catch(e){}document.documentElement.classList.remove('oc-wait')})}
function none(){document.documentElement.classList.remove('oc-wait');[].forEach.call(B,function(h){h.hidden=true;h.textContent=''});try{localStorage.removeItem(CK)}catch(e){}}
// 자리는 head.js가 화면을 그리기 전에 잡아 둡니다(html.oc-wait). 손님에게는 지난번과 같은 안내를 바로 그립니다.
if(C&&C.k==='g'&&!signed())draw('동문 카카오톡방이 열려 있습니다',[GT],'login.html','로그인하고 들어가기');
function guest(wait){return fetch(U+'/rest/v1/rpc/openchat_open',{method:'POST',headers:{apikey:K,'content-type':'application/json'},body:'{}'}).then(function(r){return r.ok?r.json():false}).then(function(on){if(!on)return none();KIND=wait?'w':'g';
  draw('동문 카카오톡방이 열려 있습니다',[wait?'가입 승인을 기다리고 계십니다. 승인되면 이 자리에 입장 버튼이 나옵니다.':GT],'login.html',wait?'마이페이지':'로그인하고 들어가기')})}
function lib(){return window.supabase?Promise.resolve():new Promise(function(r,j){var x=document.createElement('script');x.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';x.onload=r;x.onerror=j;document.head.appendChild(x)})}
(async function(){
  if(!signed())return guest();
  await lib();var sb=window.supabase.createClient(U,K),s=(await sb.auth.getSession()).data.session;if(!s)return guest();
  var p=(await sb.from('profiles').select('status').eq('id',s.user.id).maybeSingle()).data;if(!p||p.status!=='approved')return guest(true);
  var r=(await sb.from('member_links').select('url,code,active').eq('key','openchat').maybeSingle()).data;
  if(!r||!r.active||!/^https:\/\/open\.kakao\.com\//.test(r.url))return none();KIND='m';
  draw('동문 카카오톡방에 들어오세요',["대화명은 '학번 이름 지역'으로 적어 주세요. 예) 05 홍길동 창원. 교직원은 '교수 홍길동', '조교 김철수'처럼 직함과 이름을 적습니다.",'주소는 아는 동문께만 전해 주시고, 공개된 곳에는 올리지 말아 주세요.'],r.url,'카카오톡방 들어가기',true,r.code);
})().catch(function(){if(!B[0].firstChild)document.documentElement.classList.remove('oc-wait')});
})();
