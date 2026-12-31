// 학번은 두 자리 숫자로만 받는다. 99학번, 1999, 1999학번처럼 적어도 99만 남긴다. data-coh 를 붙인 칸에 저절로 걸린다
window.COH=function(v){var m=String(v==null?'':v).normalize('NFKC').match(/\d+/),d=m?m[0]:'';return d.length===1?'0'+d:d.length===2?d:/^(19|20)\d\d/.test(d)?d.slice(2,4):''};
window.COHT=function(c,k){c=String(c||'');return c?(k==='ms'?'석':k==='phd'?'박':'')+c:''};
window.COHF=function(c,k){var m=/^([석박])?\s*(\d+)/.exec(COHT(c,k));return m?(m[1]==='석'?'석사 ':m[1]==='박'?'박사 ':'')+m[2]+'학번':''};
(function(){function hit(e){var t=e.target;return t&&t.hasAttribute&&t.hasAttribute('data-coh')?t:null}
function keep(e){var t=hit(e);if(!t||e.isComposing)return;var m=t.value.normalize('NFKC').match(/\d+/),d=m?m[0]:'';if(d!==t.value)t.value=d}
document.addEventListener('input',keep);document.addEventListener('compositionend',function(e){if(hit(e))setTimeout(function(){keep({target:e.target})})});
document.addEventListener('focusout',function(e){var t=hit(e);if(t){keep({target:t});var c=COH(t.value);if(c)t.value=c}})})();
// 모든 게시글의 댓글·답글과 회원 알림. 읽고 쓰는 자격은 모두 서버 함수가 확인합니다.
// 붙이는 법: <div data-talk="글 번호" data-kind="post|member|event|note|work|equipment|collab"></div> 를 넣고 TALK.scan(감싼 요소)
window.TALK=(function(){
var U='https://uzfocbhtydbxtsginzkb.supabase.co',K='sb_publishable_O-jpvLawus2oC2YAvEy1Mw_4C_wAjet',SK='sb-uzfocbhtydbxtsginzkb-auth-token',meP=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function add(p){for(var i=1;i<arguments.length;i++)if(arguments[i])p.appendChild(arguments[i]);return p}
function btn(c,x,f){var b=el('button',c,x);b.type='button';b.onclick=f;return b}
function raw(){try{return JSON.parse(localStorage.getItem(SK)||'null')}catch(e){return null}}
function lib(){return window.supabase?Promise.resolve():new Promise(function(r,j){var x=document.createElement('script');x.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';x.onload=r;x.onerror=j;document.head.appendChild(x)})}
var fresh=null;
async function token(){var s=raw();if(!s)return null;if(s.access_token&&s.expires_at*1000>Date.now()+3e4)return s.access_token;
  if(!fresh)fresh=(async function(){await lib();var r=await window.supabase.createClient(U,K).auth.getSession();return r.data.session?r.data.session.access_token:null})();
  var t=await fresh;fresh=null;return t}
async function call(path,body){var t=await token();if(!t)throw new Error('로그인해 주세요.');
  var r=await fetch(U+'/rest/v1/'+path,{method:body?'POST':'GET',headers:{apikey:K,authorization:'Bearer '+t,'content-type':'application/json'},body:body?JSON.stringify(body):undefined}),x=await r.text(),d=null;try{d=x?JSON.parse(x):null}catch(e){}
  if(!r.ok)throw new Error(d&&d.message||'처리하지 못했습니다. 잠시 뒤 다시 시도해 주세요.');return d}
function rpc(n,b){return call('rpc/'+n,b||{})}
function me(){if(!meP)meP=(async function(){var s=raw();if(!s||!s.user)return null;var r=await call('profiles?select=id,status,role&id=eq.'+encodeURIComponent(s.user.id));return r&&r[0]||null})().catch(function(){return null});return meP}
function adm(p){return !!p&&p.status==='approved'&&(p.role==='admin'||p.role==='owner')}
function ago(t){var s=(Date.now()-Date.parse(t))/1000;if(s<60)return '방금';if(s<3600)return Math.floor(s/60)+'분 전';if(s<86400)return Math.floor(s/3600)+'시간 전';if(s<604800)return Math.floor(s/86400)+'일 전';return new Date(t).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'})}
var st=el('style');
st.textContent='.tk{border-top:1px solid var(--line);margin-top:16px;padding-top:6px;white-space:normal;cursor:default;text-align:left;min-height:20px}.tk .ci{padding:11px 0}.tk .ci+.ci,.tk .rs+.ci{border-top:1px solid var(--line)}.tk .rs{margin:0 0 6px 6px;padding-left:16px;border-left:3px solid var(--line)}.tk .hd1{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px}.tk .hd1 b{font-size:15px;color:var(--navy-800,var(--navy-800))}.tk .hd1 i{font-style:normal;font-size:12.5px;font-weight:700;color:var(--brass-deep);background:var(--brass-soft,var(--brass-soft));border-radius:5px;padding:1px 7px}.tk .hd1 span{font-size:13px;color:var(--ink-soft)}.tk .ci p{font-size:15.5px;line-height:1.7;color:var(--ink,var(--ink));white-space:pre-line;overflow-wrap:anywhere;margin:3px 0 0;padding:0}.tk .ci p em{font-style:normal;font-weight:700;color:var(--pnu);margin-right:6px}.tk .ci.rm p{color:var(--ink-soft)}.tk .ac{display:flex;gap:16px;margin-top:2px}.tk .ac button,.tk .lnk{background:none;border:0;padding:6px 0;font:inherit;font-size:14px;color:var(--pnu);cursor:pointer}.tk .ac button:hover,.tk .lnk:hover{text-decoration:underline;text-underline-offset:3px}.tk .ac button.d{color:var(--bad)}'
+'.tk .cw{display:flex;gap:8px;margin:10px 0 4px;align-items:flex-end}.tk .cw textarea{flex:1;min-width:0;box-sizing:border-box;min-height:48px;height:48px;border:1px solid var(--line-2);border-radius:9px;padding:11px 13px;font:inherit;font-size:16px;line-height:1.5;background:#fff;color:var(--ink,var(--ink));resize:none}.tk .cw button{flex:none;min-height:48px;padding:0 16px;border-radius:9px;border:1px solid var(--navy-800,var(--navy-800));background:var(--navy-800,var(--navy-800));color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}.tk .cw button.x{background:#fff;color:var(--navy-800,var(--navy-800))}.tk .cw button:disabled{opacity:.55}.tk .cm{font-size:14.5px;line-height:1.6;margin:6px 0 0;color:var(--bad)}.tk .cm:empty{display:none}.tk .g{font-size:14.5px;line-height:1.7;color:var(--ink-soft);margin:10px 0 4px}.tk .g a{display:inline!important;padding:0!important;color:var(--pnu);font-weight:700;text-decoration:underline;text-underline-offset:3px}'
+'.tkf{margin-top:14px;clear:both}.tkf>summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;min-height:36px;font-size:14.5px;font-weight:700;color:var(--pnu)}.tkf>summary::-webkit-details-marker{display:none}.tkf>summary::after{content:"";width:7px;height:7px;border:solid var(--pnu);border-width:0 2px 2px 0;transform:rotate(45deg);margin:-4px 0 0 9px}.tkf[open]>summary::after{transform:rotate(225deg);margin-top:4px}.tkf .tk{margin-top:4px}[data-post]{scroll-margin-top:96px}.tk-hl{outline:3px solid var(--brass-2);outline-offset:3px;border-radius:8px}'
+'.nb-b{position:relative;width:46px;height:46px;flex:none;display:inline-flex;align-items:center;justify-content:center;border:0;background:none;border-radius:10px;cursor:pointer;color:var(--navy-800,var(--navy-800))}.nb-b:hover{background:var(--paper)}.nb-b svg{width:25px;height:25px}.nb-b i{position:absolute;top:3px;right:1px;min-width:19px;height:19px;padding:0 5px;box-sizing:border-box;border-radius:10px;background:var(--bad);color:#fff;font:700 12px/19px Pretendard,sans-serif;text-align:center}.nb-b i:empty{display:none}'
+'.nb-p{position:fixed;z-index:400;width:410px;max-width:calc(100vw - 24px);max-height:min(620px,calc(100vh - 110px));display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:0 18px 50px rgba(16,42,67,.24);overflow:hidden;text-align:left}.nb-p[hidden]{display:none}.nb-h{display:flex;align-items:center;gap:16px;padding:14px 18px;border-bottom:1px solid var(--line)}.nb-h b{font-size:18px;color:var(--navy-800,var(--navy-800));margin-right:auto}.nb-h button,.nb-s .lk{background:none;border:0;padding:6px 0;font:inherit;font-size:14.5px;color:var(--pnu);cursor:pointer}.nb-l{overflow-y:auto;flex:1}.nb-l a{display:grid;grid-template-columns:10px 1fr;gap:0 10px;padding:14px 18px;border-bottom:1px solid var(--line);color:var(--ink,var(--ink));text-decoration:none}.nb-l a:hover{background:var(--paper)}.nb-l a.u{background:var(--paper)}.nb-l a.u::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--pnu);margin-top:8px}.nb-l a>div{grid-column:2;min-width:0}.nb-l strong{display:block;font-size:15.5px;line-height:1.5;font-weight:600;word-break:keep-all;overflow-wrap:anywhere}.nb-l a.u strong{font-weight:700}.nb-l span{display:block;font-size:14px;line-height:1.55;color:var(--ink-soft);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nb-l time{font-size:13px;color:var(--ink-soft)}.nb-e{padding:34px 22px;text-align:center;font-size:15px;line-height:1.7;color:var(--ink-soft);word-break:keep-all}.nb-m{display:block;width:100%;min-height:48px;padding:12px 18px;border:0;background:none;font:inherit;font-size:14.5px;color:var(--pnu);cursor:pointer;text-align:center}.nb-m:hover{background:var(--paper)}'
+'.nb-s{padding:6px 18px 18px;overflow-y:auto}.nb-s h4{font-size:15.5px;color:var(--navy-800,var(--navy-800));margin:16px 0 4px}.nb-s label{display:flex;align-items:center;gap:12px;min-height:46px;border-bottom:1px solid var(--line);font-size:15.5px;cursor:pointer;line-height:1.4}.nb-s label span{flex:1}.nb-s label small{display:block;font-size:13.5px;color:var(--ink-soft)}.nb-s input{width:21px;height:21px;accent-color:var(--pnu);flex:none}.nb-s p{font-size:14.5px;line-height:1.7;color:var(--ink-soft);margin:6px 0 0;word-break:keep-all}.nb-s .go{display:block;width:100%;min-height:48px;margin-top:10px;border:0;border-radius:10px;background:var(--navy-800,var(--navy-800));color:#fff;font:inherit;font-size:15.5px;font-weight:700;cursor:pointer}.nb-s .go.w{background:#fff;border:1px solid var(--navy-800,var(--navy-800));color:var(--navy-800,var(--navy-800))}'
+'@media(min-width:1025px){.has-nb .hd-cta{gap:4px}.has-nb .hd-cta .btn-line{padding-left:14px;padding-right:14px;white-space:nowrap}}@media(min-width:1025px){.has-nb nav.gnb a{padding-left:4px;padding-right:4px;font-size:14px}.has-nb .brand{gap:8px}.has-nb .brand .nm b{font-size:17.5px}.has-nb .brand img{height:38px;width:auto}}@media(max-width:560px){.has-nb .hd-cta{gap:0;margin-right:-8px}.has-nb .nb-b{width:42px}.has-nb .brand{gap:8px;min-width:0}.has-nb .brand img{width:58px;height:auto}.has-nb .brand .nm b{font-size:17.5px;white-space:nowrap}}@media(max-width:374px){.has-nb .hd{gap:8px}.has-nb .brand{gap:6px}.has-nb .brand .nm b{font-size:15px}.has-nb .brand img{width:44px}}'
+'@media(max-width:560px){.tk .cw{flex-wrap:wrap}.tk .cw textarea{flex:1 1 100%}.tk .cw button{flex:1}.nb-p{left:12px!important;right:12px!important;width:auto}.tk .rs{padding-left:12px;margin-left:2px}}';
document.head.appendChild(st);

/* ---------- 댓글 ---------- */
function put(id,n){[].forEach.call(document.querySelectorAll('[data-tc="'+id+'"]'),function(t){t.textContent=n?' · 댓글 '+n:''});[].forEach.call(document.querySelectorAll('[data-tf="'+id+'"]'),function(t){t.textContent='댓글'+(n?' '+n:' 쓰기')})}
var IO='IntersectionObserver' in window?new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting){IO.unobserve(e.target);load(e.target)}})},{rootMargin:'120px'}):null;
function scan(root){
  var L=[].filter.call((root||document).querySelectorAll('[data-talk]'),function(x){return !x._tk}),G={};if(!L.length)return;
  L.forEach(function(x){x._tk=1;x.classList.add('tk');x.addEventListener('click',function(e){e.stopPropagation()});var k=x.getAttribute('data-kind')||'member';x.setAttribute('data-kind',k);(G[k]=G[k]||[]).push(x.getAttribute('data-talk'));if(IO)IO.observe(x);else load(x)});
  if(raw())Object.keys(G).forEach(function(k){for(var i=0;i<G[k].length;i+=400)rpc('comment_counts',{p_kind:k,p_ids:G[k].slice(i,i+400)}).then(function(r){(r||[]).forEach(function(c){put(c.target,c.n)})}).catch(function(){})});
}
function fold(kind,id){var d=el('details','tkf'),s=el('summary',null,'댓글 쓰기'),t=el('div');s.setAttribute('data-tf',id);t.setAttribute('data-talk',id);t.setAttribute('data-kind',kind);d.addEventListener('click',function(e){e.stopPropagation()});return add(d,s,t)}
async function load(h){
  var p=raw()?await me():null;
  if(!p||p.status!=='approved'){h.textContent='';var g=el('p','g',p?'가입이 승인되면 댓글을 보고 쓸 수 있습니다. ':'댓글은 회원끼리 보고 씁니다. '),a=el('a',null,p?'마이페이지':'로그인');a.href='login.html';h.appendChild(add(g,a));return}
  try{draw(h,p,await rpc('comment_list',{p_kind:h.getAttribute('data-kind'),p_target:h.getAttribute('data-talk')})||[])}catch(e){h.textContent='';h.appendChild(el('p','cm',e.message))}
}
function box(ph,ok,v,run,close){var w=el('div','cw'),t=el('textarea'),m=el('p','cm'),o=el('div'),b=btn('',ok,async function(){if(!t.value.trim()){m.textContent='내용을 적어 주세요.';t.focus();return}b.disabled=true;m.textContent='';try{await run(t.value.trim())}catch(e){m.textContent=e.message;b.disabled=false}});
  m.setAttribute('role','status');t.maxLength=1000;t.placeholder=ph;t.setAttribute('aria-label',ph);t.value=v||'';function fit(){t.style.height='48px';t.style.height=Math.min(t.scrollHeight+2,240)+'px'}t.oninput=fit;add(w,t,b,close&&btn('x','닫기',close));add(o,w,m);o.focusIn=function(){t.focus({preventScroll:true});fit()};return o}
function draw(h,p,L){
  var kind=h.getAttribute('data-kind'),id=h.getAttribute('data-talk'),R=L.filter(function(c){return !c.parent_id}),again=function(){return load(h)};h.textContent='';put(id,L.filter(function(c){return !c.removed}).length);
  function item(c){var d=el('div','ci'+(c.removed?' rm':'')),f=el('div');
    if(c.removed)return add(d,el('p',null,'지운 댓글입니다.'));
    var t=el('span',null,ago(c.created_at)+(c.edited?' · 고침':''));t.title=new Date(c.created_at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'});
    var b=el('p');if(c.reply_name)b.appendChild(el('em',null,'@'+c.reply_name));b.appendChild(document.createTextNode(c.body));var a=el('div','ac');
    function form(o){f.textContent='';f.appendChild(o);o.focusIn()}
    a.appendChild(btn('','답글',function(){form(box(c.name+' 님께 답글','답글 쓰기','',async function(v){await rpc('comment_write',{p_kind:kind,p_target:id,p_reply:c.id,p_body:v});await again()},function(){f.textContent=''}))}));
    if(c.mine)a.appendChild(btn('','고치기',function(){form(box('댓글 고치기','저장',c.body,async function(v){await rpc('comment_edit',{p_id:c.id,p_body:v});await again()},function(){f.textContent=''}))}));
    if(c.mine||adm(p))a.appendChild(btn('d','지우기',async function(){if(!confirm('이 댓글을 지울까요?'))return;try{await rpc('comment_erase',{p_id:c.id});await again()}catch(e){f.textContent='';f.appendChild(el('p','cm',e.message))}}));
    return add(d,add(el('div','hd1'),el('b',null,c.name+(c.cohort?' '+c.cohort:'')),c.writer&&c.name!=='글쓴이'&&el('i',null,'글쓴이'),t),b,a,f)}
  R.forEach(function(c){var S=L.filter(function(x){return x.parent_id===c.id});while(S.length&&S[S.length-1].removed)S.pop();if(c.removed&&!S.length)return;h.appendChild(item(c));if(S.length){var r=el('div','rs');S.forEach(function(x){r.appendChild(item(x))});h.appendChild(r)}});
  h.appendChild(box('댓글을 남겨 주세요','댓글 쓰기','',async function(v){await rpc('comment_write',{p_kind:kind,p_target:id,p_reply:null,p_body:v});await again()}));
}
// 알림을 누르고 온 글을 찾아 펼친다
(function(){var q=new URLSearchParams(location.search),p=q.get('p'),n=q.get('n');if(n&&/^[0-9a-f-]{36}$/.test(n)&&raw())rpc('noti_read',{p_id:n}).then(function(){NB.tick()}).catch(function(){});
  if(!p&&!n)return;q.delete('p');q.delete('n');var s=q.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash);if(!p||!/^[0-9a-f-]{36}$/.test(p))return;window.TALK_P=p;
  var c=0,iv=setInterval(function(){var e=document.querySelector('[data-post="'+p+'"]');if(!e||!e.offsetParent&&c<20){if(++c>50)clearInterval(iv);return}clearInterval(iv);if(e.tagName==='DETAILS')e.open=true;else e.classList.add('open');var f=e.querySelector('.tkf');if(f)f.open=true;
    e.classList.add('tk-hl');function go(){e.scrollIntoView({block:'start'})}go();setTimeout(go,700);setTimeout(go,1600);setTimeout(function(){e.classList.remove('tk-hl')},3500)},250)})();

/* ---------- 알림 ---------- */
var NB={tick:function(){}};
(function(){
  var H=document.querySelector('.hd-cta');if(!H||!raw())return;
  var b=btn('nb-b',null,function(e){e.stopPropagation();P.hidden?open():shut()}),c=el('i'),P=el('div','nb-p'),off=[],who=null;
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.5a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4s2-1.5 2-6.5"/><path d="M10 19.5a2.2 2.2 0 0 0 4 0"/></svg>';b.appendChild(c);b.setAttribute('aria-label','알림');b.setAttribute('aria-expanded','false');P.hidden=true;P.setAttribute('role','dialog');P.setAttribute('aria-label','알림');
  H.insertBefore(b,H.firstChild);document.documentElement.classList.add('has-nb');document.body.appendChild(P);
  function shut(){P.hidden=true;b.setAttribute('aria-expanded','false')}
  document.addEventListener('click',function(e){if(!P.hidden&&!P.contains(e.target)&&e.target.isConnected)shut()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!P.hidden){shut();b.focus()}});window.addEventListener('resize',shut);
  function place(){var r=b.getBoundingClientRect();P.style.top=(r.bottom+8)+'px';P.style.right=Math.max(12,window.innerWidth-r.right-60)+'px'}
  NB.tick=function(){if(document.hidden)return;rpc('noti_unread').then(function(n){c.textContent=n?(n>99?'99+':n):'';b.setAttribute('aria-label',n?'읽지 않은 알림 '+n+'건':'알림')}).catch(function(){})};
  me().then(function(p){who=p;if(!p){b.remove();document.documentElement.classList.remove('has-nb');return}NB.tick();setInterval(NB.tick,12e4);document.addEventListener('visibilitychange',NB.tick)});
  async function open(){P.hidden=false;b.setAttribute('aria-expanded','true');place();list()}
  function head(t,x){P.textContent='';var h=el('div','nb-h');h.appendChild(el('b',null,t));x.forEach(function(y){h.appendChild(btn('',y[0],y[1]))});P.appendChild(h)}
  // 종을 열어 목록을 보면 확인한 것으로 칩니다. 새 알림만 먼저 보이고, 확인한 알림은 "지난 알림 보기"를 눌러야 나옵니다.
  async function list(){head('알림',[['설정',set]]);var L=el('div','nb-l'),seen=Promise.resolve();P.appendChild(L);L.appendChild(el('p','nb-e','불러오는 중입니다.'));
    function row(n){var a=el('a',n.unread?'u':''),d=el('div'),u=new URL(n.url,location.href);if(u.origin!==location.origin)return null;a.href=u.href;add(d,el('strong',null,n.title),n.body&&el('span',null,n.body),el('time',null,ago(n.created_at)));a.appendChild(d);
      a.onclick=async function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();await seen;var same=u.pathname===location.pathname&&u.search===location.search;location.href=u.href;if(same)location.reload()};return a}
    try{var r=await rpc('noti_list',{p_limit:60}),N=r.filter(function(n){return n.unread}),O=r.filter(function(n){return !n.unread});L.textContent='';
      if(!N.length)L.appendChild(el('p','nb-e',O.length?'새 알림이 없습니다.':'아직 알림이 없습니다. 내 글에 댓글이 달리거나 새 공지가 올라오면 여기에 나타납니다.'));
      N.forEach(function(n){var a=row(n);if(a)L.appendChild(a)});
      if(O.length){var m=btn('nb-m','지난 알림 보기',function(){m.remove();O.forEach(function(n){var a=row(n);if(a)L.appendChild(a)})});L.appendChild(m)}
      if(N.length)seen=rpc('noti_read',{p_id:null}).then(function(){c.textContent='';b.setAttribute('aria-label','알림')}).catch(function(){})}
    catch(e){L.textContent='';L.appendChild(el('p','nb-e',e.message))}}
  var KD=[['talk','댓글과 답글','내 글과 내 댓글에 달린 것'],['greet','인사와 문의','인사함으로 온 것'],['news','새 공지'],['event','행사 참가 신청'],['cong','경조사'],['mech','기계관','올린 글의 검토 결과, 기술 상담']];
  async function set(){head('알림 설정',[['목록으로',list]]);var S=el('div','nb-s');P.appendChild(S);
    try{off=await rpc('noti_prefs',{})}catch(e){S.appendChild(el('p',null,e.message));return}
    S.appendChild(el('h4',null,'받을 알림'));(adm(who)?KD.concat([['admin','운영자 알림','가입 신청, 제보, 검토할 글']]):KD).forEach(function(k){var l=el('label'),s=el('span',null,k[1]),i=el('input');i.type='checkbox';i.checked=off.indexOf(k[0])<0;if(k[2])s.appendChild(el('small',null,k[2]));
      i.onchange=async function(){var n=off.filter(function(x){return x!==k[0]});if(!i.checked)n.push(k[0]);try{off=await rpc('noti_prefs',{p_off:n});NB.tick()}catch(e){i.checked=!i.checked;alert(e.message)}};S.appendChild(add(l,s,i))});
    S.appendChild(el('p',null,'가입 승인과 회비 확인은 항상 알려 드립니다.'));var D=el('div');S.appendChild(D);dev(D)}
  async function dev(D){D.textContent='';D.appendChild(el('h4',null,'이 기기로 알림 받기'));var ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),alone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone,m=el('p');m.setAttribute('role','status');
    if(!who||who.status!=='approved'){D.appendChild(el('p',null,'가입이 승인된 뒤에 켤 수 있습니다.'));return}
    if(/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV/i.test(ua)){D.appendChild(el('p',null,'앱 안에서 연 화면에서는 켤 수 없습니다. 크롬이나 사파리로 pnu-me.org를 열어 켜 주세요.'));return}
    if(ios&&!alone){D.appendChild(el('p',null,'아이폰은 사파리의 공유 단추에서 "홈 화면에 추가"를 먼저 눌러 주세요. 홈 화면에 생긴 기계동문회 아이콘으로 열면 여기에 켜는 단추가 나옵니다.'));return}
    if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window)){D.appendChild(el('p',null,'이 브라우저는 기기 알림을 지원하지 않습니다. 홈페이지 위쪽의 종 모양에서는 그대로 보실 수 있습니다.'));return}
    if(Notification.permission==='denied'){D.appendChild(el('p',null,'이 브라우저에서 알림을 막아 두셨습니다. 주소 옆의 자물쇠를 눌러 알림을 허용한 뒤 새로 고쳐 주세요.'));return}
    var g=await navigator.serviceWorker.getRegistration('/').catch(function(){}),s=g?await g.pushManager.getSubscription():null;
    D.appendChild(el('p',null,s?'켜져 있습니다. 홈페이지를 닫아 두어도 알림이 옵니다.':'켜 두시면 홈페이지를 닫아도 휴대폰이나 컴퓨터로 알림이 옵니다.'));
    var x=btn('go'+(s?' w':''),s?'이 기기 알림 끄기':'이 기기 알림 켜기',async function(){x.disabled=true;m.textContent='';
      try{if(s){await rpc('push_drop',{p_endpoint:s.endpoint});await s.unsubscribe()}
        else{if(await Notification.requestPermission()!=='granted')throw new Error('알림을 허용하지 않으셔서 켜지 못했습니다.');var k=await rpc('push_public');if(!k)throw new Error('아직 준비 중입니다. 잠시 뒤 다시 해 주세요.');await navigator.serviceWorker.register('/sw.js');g=await navigator.serviceWorker.ready;var z=await g.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((k.length+3)%4)),function(q){return q.charCodeAt(0)})}),j=z.toJSON();
          try{await rpc('push_save',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth})}catch(e){await z.unsubscribe();throw e}}
        dev(D)}catch(e){x.disabled=false;m.textContent=e.message||'켜지 못했습니다.'}});add(D,x,m)}
})();
return {scan:scan,fold:fold};
})();
