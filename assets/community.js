// 지역 모임([data-region]) · 소모임([data-region="club"]) · 소식지 내려받기([data-library]) · 명예의 전당([data-hall])
// 회원 글과 회원용 파일은 승인 회원에게만 서버가 내어 줍니다.
(function(){
var U='https://uzfocbhtydbxtsginzkb.supabase.co',K='sb_publishable_O-jpvLawus2oC2YAvEy1Mw_4C_wAjet';
var RG=document.querySelectorAll('[data-region]'),LB=document.querySelector('[data-library]'),HL=document.querySelector('[data-hall]');
if(!RG.length&&!LB&&!HL)return;
var sb=null,ME=null,ADM=false,OK=false,WAIT=false;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(c,x,f){var b=el('button',c,x);b.type='button';if(f)b.onclick=f;return b}
function lnk(c,x,h){var a=el('a',c,x);a.href=h;return a}
function add(p){for(var i=1;i<arguments.length;i++)if(arguments[i])p.appendChild(arguments[i]);return p}
function day(){return new Date(Date.now()+9*36e5).toISOString().slice(0,10)}
function kd(s){var a=s.split('-');return +a[0]+'. '+ +a[1]+'. '+ +a[2]+'. ('+'일월화수목금토'[new Date(s+'T00:00:00Z').getUTCDay()]+')'}
function signed(){try{return Object.keys(localStorage).some(function(k){return /^sb-.*-auth-token$/.test(k)})}catch(e){return false}}
function pub(q){return fetch(U+'/rest/v1/'+q,{headers:{apikey:K}}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function lib(){return window.supabase?Promise.resolve():new Promise(function(r,j){var x=document.createElement('script');x.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';x.onload=r;x.onerror=j;document.head.appendChild(x)})}
async function who(){if(!signed())return;try{await lib();sb=window.supabase.createClient(U,K);var s=(await sb.auth.getSession()).data.session;if(!s)return;ME=(await sb.from('profiles').select('id,name,status,role').eq('id',s.user.id).maybeSingle()).data;OK=!!ME&&ME.status==='approved';WAIT=!OK;ADM=OK&&(ME.role==='admin'||ME.role==='owner')}catch(e){}}
function fld(label,n){var L=el('label','cf');L.appendChild(el('span',null,label));L.appendChild(n);return L}
function inp(type,v,max){var n=type==='area'?el('textarea'):el('input');if(type!=='area')n.type=type;if(max)n.maxLength=max;if(v!=null)n.value=v;return n}
function sel(o,v){var n=el('select');o.forEach(function(x){var q=el('option',null,x[1]);q.value=x[0];n.appendChild(q)});if(v!=null)n.value=v;return n}
function say(m,t,ok){m.textContent=t;m.className='cm'+(ok?' ok':'')}
function err(e){return (e&&e.message)||'처리하지 못했습니다. 잠시 뒤 다시 시도해 주세요.'}
var st=el('style');
st.textContent='.cmy{color:var(--ink)}.cmy [hidden]{display:none!important}.cmy .btn{cursor:pointer}.cmy .cf{display:block;margin-bottom:14px}.cmy .cf>span{display:block;font-size:14px;font-weight:700;color:var(--navy-800);margin-bottom:6px}.cmy input:not([type=file]),.cmy select,.cmy textarea{width:100%;box-sizing:border-box;border:1px solid #BFCAD6;border-radius:9px;padding:11px 13px;font:inherit;font-size:16px;background:#fff;color:inherit;min-width:0}.cmy textarea{min-height:120px;resize:vertical}.cmy input[type=file]{font:inherit;font-size:14px;max-width:100%}.cmy .cm{font-size:14.5px;min-height:22px;margin:8px 0 0;color:#B3261E}.cmy .cm.ok{color:#1d7a33}.cmy .c2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.cmy .ca{display:flex;flex-wrap:wrap;gap:8px}.cmy .bx{background:#fff;border:1px solid var(--line);border-radius:14px;padding:24px;margin:18px 0}.cmy .txb{background:none;border:0;padding:6px 2px;font:inherit;font-size:14px;color:#005AA9;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.cmy .txb.d{color:#B3261E}'
+'.rg-c{display:grid;grid-template-columns:repeat(auto-fill,minmax(142px,1fr));gap:10px;margin-bottom:26px}.rg-c button{text-align:left;background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:15px 17px;font:inherit;cursor:pointer;color:inherit;min-height:84px}.rg-c button:hover{border-color:var(--navy-700)}.rg-c button[aria-pressed=true]{background:var(--navy-800);border-color:var(--navy-800);color:#fff}.rg-c b{display:block;font-size:16px;line-height:1.4;word-break:keep-all}.rg-c span{display:block;font-size:13.5px;color:var(--ink-soft);margin-top:4px}.rg-c button[aria-pressed=true] span{color:#C6D1DD}'
+'.rg-h{border-bottom:2px solid var(--navy-800);padding-bottom:16px;margin-bottom:4px;display:flex;justify-content:space-between;align-items:flex-end;gap:14px 24px;flex-wrap:wrap}.rg-h>div:first-child{flex:1 1 320px}.rg-h h3{font-family:var(--serif);font-size:24px;color:var(--navy-800);line-height:1.4}.rg-h p{font-size:15.5px;line-height:1.75;margin-top:5px;max-width:64ch;word-break:keep-all;white-space:pre-line}.cmy h4{font-size:16px;color:var(--navy-800);margin:28px 0 6px}'
+'.rg-m{display:grid;grid-template-columns:136px 1fr auto;gap:8px 20px;align-items:start;padding:18px 0;border-bottom:1px solid var(--line)}.rg-m .dt{font-weight:800;color:var(--brass-deep);font-size:15.5px}.rg-m b{font-size:17px;color:var(--navy-800);display:block;line-height:1.45}.rg-m p{font-size:15px;line-height:1.7;white-space:pre-line;overflow-wrap:anywhere;margin-top:4px}.rg-m .go{white-space:nowrap}.rg-m img,.rg-p img{max-width:100%;max-height:460px;border-radius:10px;margin-top:10px;display:block}'
+'.rg-p{border-bottom:1px solid var(--line);padding:4px 0}.rg-p summary{cursor:pointer;padding:13px 0;font-size:16px;font-weight:600;color:var(--navy-800);display:flex;justify-content:space-between;gap:6px 18px;flex-wrap:wrap;list-style:none}.rg-p summary::-webkit-details-marker{display:none}.rg-p summary span{font-weight:400;font-size:13.5px;color:var(--ink-soft)}.rg-p p{font-size:15.5px;line-height:1.8;white-space:pre-line;overflow-wrap:anywhere;padding-bottom:12px}.rg-e{display:flex;gap:4px 20px;padding:11px 0;border-bottom:1px solid var(--line);font-size:15.5px;flex-wrap:wrap}.rg-e span{color:var(--ink-soft);flex:0 0 136px}.rg-e a{color:var(--navy-800);font-weight:600}.rg-e a:hover{text-decoration:underline}.cmy .no{font-size:15.5px;color:var(--ink-soft);padding:14px 0;line-height:1.75;word-break:keep-all}.cmy .lk{background:#EEF3F8;border-radius:12px;padding:20px 22px;margin-top:22px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;font-size:15.5px;line-height:1.7;word-break:keep-all}.cmy .lk>span{flex:1 1 280px}'
+'.lb-i{display:grid;grid-template-columns:118px 1fr;gap:22px;align-items:start;padding:22px 0;border-bottom:1px solid var(--line)}.lb-i img,.lb-i i{width:118px;aspect-ratio:210/297;object-fit:cover;border:1px solid var(--line);border-radius:6px;display:block;background:var(--navy-800)}.lb-i b{font-family:var(--serif);font-size:19px;color:var(--navy-800);display:block;line-height:1.4}.lb-i .is{font-size:14px;color:var(--brass-deep);font-weight:700}.lb-i p{font-size:15.5px;line-height:1.75;margin:6px 0 12px;word-break:keep-all}.lb-i .nt{font-size:13.5px;color:var(--ink-soft);margin:10px 0 0}'
+'.hl-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:0 28px}.hl-g>div{border-top:1px solid var(--line);padding:16px 0}.hl-g b{display:block;font-family:var(--serif);font-size:18px;color:var(--navy-800)}.hl-g span{display:block;font-size:14px;color:var(--ink-soft);line-height:1.6}.hl-y{font-size:15px;font-weight:800;color:var(--brass-deep);margin:26px 0 0}.hl-r{display:grid;grid-template-columns:64px 1fr auto;gap:4px 18px;padding:13px 0;border-bottom:1px solid var(--line);font-size:16px;align-items:baseline}.hl-r time{color:var(--ink-soft);font-size:14.5px}.hl-r b{color:var(--navy-800)}.hl-r span{color:var(--ink-soft);font-size:14.5px;margin-left:8px}.hl-r em{font-style:normal;font-weight:700;text-align:right}.hm{display:flex;justify-content:space-between;gap:10px;align-items:center;border-top:1px solid var(--line);padding:8px 0;font-size:14.5px}.hm>span:last-child{white-space:nowrap}'
+'@media(max-width:600px){.cmy .c2{grid-template-columns:1fr}.cmy .bx{padding:18px}.rg-c{grid-template-columns:1fr 1fr}.rg-c button{padding:13px 14px}.rg-m{grid-template-columns:1fr}.rg-m .go .btn{width:100%}.lb-i{grid-template-columns:84px 1fr;gap:16px}.lb-i img,.lb-i i{width:84px}.lb-i .btn{width:100%;margin:0 0 8px}.hl-r{grid-template-columns:1fr auto}.hl-r time{grid-column:1/-1}.hl-r span{display:block;margin:0}.rg-e span{flex-basis:100%}}';
document.head.appendChild(st);
async function shrink(f){if(!/^image\//.test(f.type))throw new Error('사진 파일만 올릴 수 있습니다.');var b=await createImageBitmap(f,{imageOrientation:'from-image'}),s=Math.min(1,1600/Math.max(b.width,b.height)),c=el('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(function(r){c.toBlob(r,'image/jpeg',.85)})}

/* ---------- 지역 모임 ---------- */
var CH=[],EV=[],PO=[],JN=[];
function club(R){return R.getAttribute('data-region')==='club'}
function of(R){var k=club(R)?'club':'region';return CH.filter(function(c){return c.kind===k})}
async function region(){
  RG.forEach(function(R){R.classList.add('cmy')});
  try{CH=await (ADM?sb.from('chapters').select('*').order('sort').then(function(r){if(r.error)throw r.error;return r.data}):pub('chapters?select=*&order=sort'));EV=await pub('events?select=id,title,held_on,chapter&chapter=not.is.null&order=held_on.desc').catch(function(){return []})}
  catch(e){RG.forEach(function(R){R.textContent='';R.appendChild(el('p','no','모임을 불러오지 못했습니다. 잠시 뒤 새로 고쳐 주세요.'))});return}
  if(OK){var a=await sb.from('member_posts').select('id,title,body,image_url,image_path,author_id,author_name,author_cohort,created_at,chapter,meet_on,place').eq('category','region').order('created_at',{ascending:false}).limit(300),b=await sb.rpc('meet_list');PO=a.data||[];JN=b.data||[];if(window.TALK_P)PO.forEach(function(p){if(p.id===window.TALK_P){var c=CH.filter(function(x){return x.key===p.chapter})[0];if(c)[].forEach.call(RG,function(R){if(club(R)===(c.kind==='club'))R._cur=c.key})}})}
  RG.forEach(function(R){var L=of(R);if(!L.some(function(c){return c.key===R._cur}))R._cur=(L[0]||{}).key||'';drawRegion(R)});
}
function by(p){return (p.author_name||'동문')+(p.author_cohort?' '+p.author_cohort:'')}
function mine(p){return OK&&(ADM||p.author_id===ME.id)}
function rm(p){return btn('txb d','지우기',async function(){if(!confirm('「'+p.title+'」 글을 지울까요? 되돌릴 수 없습니다.'))return;var r=await sb.from('member_posts').delete().eq('id',p.id);if(r.error)alert(err(r.error));else await MM.drop(sb,p.image_path);region()})}
function tk(p){var d=el('div');d.setAttribute('data-talk',p.id);return d}
function own(p,w){if(p.author_id!==ME.id)return null;var b=btn('txb','고치기',function(){var h=el('div');b.parentNode.insertBefore(h,b);CLUB.edit(sb,p,h,region)});b.style.marginRight='12px';return b}
function drawRegion(R){
  setTimeout(function(){if(OK){MM.paint(sb,R);CLUB.talk(sb,ME,R)}});R.textContent='';var t=day(),g=el('div','rg-c');g.setAttribute('role','group');g.setAttribute('aria-label',club(R)?'소모임 고르기':'지역 고르기');
  of(R).forEach(function(c){var n=PO.filter(function(p){return p.chapter===c.key&&p.meet_on&&p.meet_on>=t}).length,b=btn('',null,function(){R._cur=c.key;drawRegion(R)});b.setAttribute('aria-pressed',String(c.key===R._cur));add(b,el('b',null,c.name),el('span',null,c.status==='hidden'?'숨김':n?'다가오는 모임 '+n+'건':club(R)?(c.area||'')+(c.status==='active'?' · 활동 중':' · 확인 중'):c.status==='active'?'활동 중':'준비 중'));g.appendChild(b)});R.appendChild(g);
  var c=CH.filter(function(x){return x.key===R._cur})[0];if(!c)return;
  var h=el('div','rg-h'),l=el('div');add(l,el('h3',null,c.name));if(c.lead)add(l,el('p',null,c.lead));
  add(l,el('p',null,c.intro||(club(R)?'첫 모임을 열어 주실 분을 기다립니다.':(c.area||c.name)+'에 계신 동문의 모임을 준비합니다. 첫 모임을 열어 주실 분을 기다립니다.')));h.appendChild(l);
  var ac=el('div','ca'),fb=el('div');if(OK)ac.appendChild(btn('btn btn-brass','모임 열기 · 글쓰기',function(){form(fb,c,R)}));else if(c.status!=='active')ac.appendChild(lnk('btn btn-line','사무국에 알리기','together.html#help'));
  if(ADM)ac.appendChild(btn('btn btn-line',club(R)?'모임 정보 고치기':'지역 정보 고치기',function(){chForm(fb,c,R)}));h.appendChild(ac);R.appendChild(h);R.appendChild(fb);
  var ps=PO.filter(function(p){return p.chapter===c.key}),up=ps.filter(function(p){return p.meet_on&&p.meet_on>=t}).sort(function(a,b){return a.meet_on<b.meet_on?-1:1}),ot=ps.filter(function(p){return up.indexOf(p)<0}),ev=EV.filter(function(e){return e.chapter===c.key});
  if(OK){
    R.appendChild(el('h4',null,'다가오는 모임'));if(!up.length)R.appendChild(el('p','no','아직 잡힌 모임이 없습니다. 날짜와 장소를 정해 첫 모임을 열어 보세요.'));
    up.forEach(function(p){var w=el('div','rg-m'),m=el('div'),J=JN.filter(function(j){return j.post_id===p.id}),me=J.some(function(j){return j.mine});
      w.setAttribute('data-post',p.id);w.appendChild(el('div','dt',kd(p.meet_on)));add(m,el('b',null,p.title));if(p.place)add(m,el('p',null,'장소: '+p.place));if(p.body)add(m,el('p',null,p.body));if(p.image_url||p.image_path){var i=el('img');if(p.image_path)i.setAttribute('data-mm',p.image_path);else i.src=p.image_url;i.alt='';i.loading='lazy';m.appendChild(i)}
      add(m,el('p','no',J.length?'참석 '+J.length+'명: '+J.map(function(j){return j.name+(j.cohort?'('+String(j.cohort).replace('학번','')+')':'')}).join(', '):'아직 참석 신청이 없습니다.'));add(m,el('span','no',by(p)));if(mine(p))add(m,document.createTextNode(' '),own(p,m),rm(p));w.appendChild(m);
      var go=el('div','go'),b=btn('btn '+(me?'btn-line':'btn-brass'),me?'참석 취소':'참석합니다',async function(){b.disabled=true;var r=await sb.rpc('meet_join',{p_post:p.id,p_on:!me});if(r.error)alert(err(r.error));region()});go.appendChild(b);w.appendChild(go);var z=tk(p);z.style.gridColumn='1/-1';z.style.marginTop='4px';w.appendChild(z);R.appendChild(w)});
    if(ot.length){R.appendChild(el('h4',null,'이야기와 지난 모임'));ot.forEach(function(p){var d=el('details','rg-p'),s=el('summary',null,p.title);d.setAttribute('data-post',p.id);var tc=el('span');tc.setAttribute('data-tc',p.id);s.appendChild(el('span',null,(p.meet_on?kd(p.meet_on)+' 모임 · ':'')+by(p)+' · '+new Date(p.created_at).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'})));s.lastChild.appendChild(tc);d.appendChild(s);if(p.place)add(d,el('p',null,'장소: '+p.place));add(d,el('p',null,p.body||''));if(p.image_url||p.image_path){var i=el('img');if(p.image_path)i.setAttribute('data-mm',p.image_path);else i.src=p.image_url;i.alt='';i.loading='lazy';d.appendChild(i)}if(mine(p))add(d,own(p,d),rm(p));d.appendChild(tk(p));R.appendChild(d)})}
  }
  if(ev.length){R.appendChild(el('h4',null,'행사 기록'));ev.forEach(function(e){var r=el('div','rg-e');add(r,el('span',null,kd(e.held_on)),lnk('',e.title,'events.html#e-'+e.id.slice(0,8)));R.appendChild(r)})}
  if(!OK){var k=el('div','lk');add(k,el('span',null,WAIT?'가입 승인을 기다리고 계십니다. 승인되면 모임 일정과 글을 보고 참석을 신청하실 수 있습니다.':'모임 일정과 동문들의 글은 로그인한 승인 회원께 보여 드립니다. 참석 신청도 이 자리에서 하실 수 있습니다.'),lnk('btn btn-brass',WAIT?'마이페이지':'로그인','login.html'));R.appendChild(k)}
  if(ADM){var ad=el('p');ad.style.marginTop='26px';ad.appendChild(btn('txb',club(R)?'운영자: 소모임 새로 만들기':'운영자: 지역 새로 만들기',function(){chForm(fb,null,R);fb.scrollIntoView({behavior:'smooth',block:'center'})}));R.appendChild(ad)}
}
function form(h,c,R){
  h.textContent='';var b=el('div','bx'),k=sel([['meet','모임을 엽니다 (참석 신청을 받습니다)'],['talk','이야기를 나눕니다']]),r=sel(of(R).filter(function(x){return x.status!=='hidden'}).map(function(x){return [x.key,x.name]}),c.key),d=inp('date'),p=inp('text','',100),t=inp('text','',80),y=inp('area','',2000),f=inp('file'),m=el('p','cm'),w=el('div','c2');d.min=day();f.accept='image/*';t.placeholder=club(R)?'예) 2월 정기 산행':'예) 창원 번개 모임';p.placeholder=club(R)?'예) 수락산역 1번 출구':'예) 창원 상남동 ○○식당';m.setAttribute('role','status');
  add(w,fld('모임 날짜',d),fld('장소',p));k.onchange=function(){w.hidden=k.value!=='meet'};
  var s=btn('btn btn-brass','올리기',async function(){
    if(t.value.trim().length<2){say(m,'제목을 적어 주세요.');return}if(k.value==='meet'&&(!d.value||d.value<day())){say(m,'오늘 이후의 모임 날짜를 골라 주세요.');return}
    s.disabled=true;say(m,'올리는 중입니다.',1);var n=null;
    try{var img=null;if(f.files[0])img=n=await MM.put(sb,ME.id,await MM.shrink(f.files[0]));
      var q=await sb.from('member_posts').insert({category:'region',chapter:r.value,title:t.value.trim(),body:y.value.trim()||null,image_path:img,author_id:ME.id,meet_on:k.value==='meet'?d.value:null,place:k.value==='meet'?p.value.trim()||null:null});if(q.error)throw q.error;R._cur=r.value;await region()}
    catch(e){if(n)await MM.drop(sb,n);s.disabled=false;say(m,err(e))}});
  var a=el('div','ca');add(a,s,btn('btn btn-line','닫기',function(){h.textContent=''}));var g=el('div','c2');add(g,fld('무엇을 올리시나요',k),fld(club(R)?'소모임':'지역',r));
  add(b,g,w,fld('제목',t),fld('내용',y),fld('사진 (선택)',f),a,m);h.appendChild(b);t.focus({preventScroll:true});
}
function chForm(h,c,R){
  h.textContent='';var b=el('div','bx'),x=c||{status:'prep',sort:(CH.length+1)*10},n=inp('text',x.name,40),ar=inp('text',x.area,60),l=inp('text',x.lead,120),i=inp('area',x.intro,900),s=sel([['active','활동 중'],['prep',club(R)?'확인 중':'준비 중'],['hidden','숨기기']],x.status),o=inp('number',x.sort),m=el('p','cm'),w=el('div','c2'),w2=el('div','c2');l.placeholder='예) 회장 홍길동(85) · 총무 김동문(02)';m.setAttribute('role','status');
  var go=btn('btn btn-brass','저장',async function(){if(n.value.trim().length<2){say(m,'모임 이름을 적어 주세요.');return}var v={name:n.value.trim(),area:ar.value.trim()||null,lead:l.value.trim()||null,intro:i.value.trim()||null,status:s.value,sort:+o.value||100},q;
    if(c)q=await sb.from('chapters').update(v).eq('key',c.key).select('key');else{v.kind=club(R)?'club':'region';v.key='x'+Array.from(crypto.getRandomValues(new Uint8Array(8)),function(z){return String.fromCharCode(97+z%26)}).join('');q=await sb.from('chapters').insert(v).select('key')}
    if(q.error||!q.data.length){say(m,q.error?err(q.error):'저장하지 못했습니다.');return}R._cur=q.data[0].key;region()}),a=el('div','ca');
  add(a,go,btn('btn btn-line','닫기',function(){h.textContent=''}));add(w,fld('모임 이름',n),fld(club(R)?'하는 일':'지역 범위',ar));add(w2,fld('상태',s),fld('순서 (작을수록 앞)',o));add(b,w,fld('이끄는 분 (공개됩니다. 본인 동의를 받고 적어 주세요)',l),fld('소개',i),w2,a,m);h.appendChild(b);
}

/* ---------- 소식지 ---------- */
async function library(){
  LB.classList.add('cmy');var d;try{d=await pub('library?select=*&order=sort_on.desc')}catch(e){return}LB.textContent='';if(!d.length&&!ADM)return;
  d.forEach(function(x){var w=el('div','lb-i'),v;if(/^assets\/newsletter\//.test(x.public_url||'')){v=el('img');v.src=x.public_url.replace(/\.pdf$/,'.jpg');v.alt=x.title+' 표지';v.onerror=function(){v.replaceWith(el('i'))}}else v=el('i');
    var m=el('div'),a=el('div','ca'),msg=el('p','cm');msg.setAttribute('role','status');add(m,x.issue&&el('span','is',x.issue),el('b',null,x.title),x.summary&&el('p',null,x.summary));
    if(x.member_path&&OK)a.appendChild(btn('btn btn-brass','원본 내려받기 (PDF)',async function(){say(msg,'파일을 준비하는 중입니다.',1);var r=await sb.storage.from('member-files').createSignedUrl(x.member_path,120,{download:x.title+' '+(x.issue||'')+'.pdf'});if(r.error){say(msg,'파일을 불러오지 못했습니다. 사무국에 알려 주세요.');return}say(msg,'내려받기를 시작했습니다.',1);location.href=r.data.signedUrl}));
    if(x.public_url&&!(x.member_path&&OK)){var p=lnk('btn btn-brass','내려받기 (PDF)',x.public_url);p.download=(x.title+' '+(x.issue||'')).trim()+'.pdf';p.target='_blank';p.rel='noopener';a.appendChild(p)}
    if(x.public_url){var o=lnk('btn btn-line',x.member_path&&OK?'공개본 보기':'화면에서 보기',x.public_url);o.target='_blank';o.rel='noopener';a.appendChild(o)}
    m.appendChild(a);
    if(x.member_path&&!OK){var n=el('p','nt',x.public_url?'살림살이와 기부 명단, 연락처까지 실린 원본은 ':'이 소식지는 승인 회원께만 드립니다. ');if(WAIT)n.appendChild(document.createTextNode('가입 승인 뒤에 받으실 수 있습니다.'));else{var q=lnk('','로그인','login.html');q.style.cssText='color:#005AA9;font-weight:700;text-decoration:underline';add(n,q,document.createTextNode('하신 승인 회원께 드립니다.'))}m.appendChild(n)}
    if(ADM)m.appendChild(btn('txb d','지우기',async function(){if(!confirm('「'+x.title+'」 소식지를 지울까요? 올린 파일도 함께 지워집니다.'))return;var r=await sb.from('library').delete().eq('id',x.id);if(r.error){say(msg,err(r.error));return}if(x.member_path)await sb.storage.from('member-files').remove([x.member_path]);var pf=(x.public_url||'').split('/public-files/')[1];if(pf)await sb.storage.from('public-files').remove([pf]);library()}));
    m.appendChild(msg);add(w,v,m);LB.appendChild(w)});
  if(ADM){var D=el('details','bx'),s=el('summary',null,'운영자: 소식지 올리기');s.style.cssText='cursor:pointer;font-weight:700';D.appendChild(s);
    var t=inp('text','',100),i=inp('text','',40),y=inp('area','',300),f1=inp('file'),f2=inp('file'),dt=inp('date',day()),m=el('p','cm'),w=el('div','c2');f1.accept=f2.accept='application/pdf';i.placeholder='예) 2027년 3월';m.setAttribute('role','status');
    var go=btn('btn btn-brass','올리기',async function(){var a=f1.files[0],b=f2.files[0];if(t.value.trim().length<2){say(m,'제목을 적어 주세요.');return}if(!a&&!b){say(m,'PDF 파일을 골라 주세요.');return}if([a,b].some(function(z){return z&&(z.type!=='application/pdf'||z.size>31457280)})){say(m,'30MB 이하의 PDF만 올릴 수 있습니다.');return}
      go.disabled=true;say(m,'올리는 중입니다.',1);var n1=null,n2=null;try{var r;if(a){n1=crypto.randomUUID()+'.pdf';r=await sb.storage.from('member-files').upload(n1,a,{contentType:'application/pdf'});if(r.error){n1=null;throw r.error}}if(b){n2=crypto.randomUUID()+'.pdf';r=await sb.storage.from('public-files').upload(n2,b,{contentType:'application/pdf'});if(r.error){n2=null;throw r.error}}
        r=await sb.from('library').insert({title:t.value.trim(),issue:i.value.trim()||null,summary:y.value.trim()||null,sort_on:dt.value||day(),member_path:n1,public_url:n2?sb.storage.from('public-files').getPublicUrl(n2).data.publicUrl:null});if(r.error)throw r.error;library()}
      catch(e){if(n1)await sb.storage.from('member-files').remove([n1]);if(n2)await sb.storage.from('public-files').remove([n2]);go.disabled=false;say(m,err(e))}});
    add(w,fld('제목',t),fld('호수',i));var pp=el('div');pp.style.marginTop='16px';add(pp,w,fld('소개',y),fld('회원용 PDF (승인 회원만 받습니다. 금액·계좌·연락처가 있으면 여기에)',f1),fld('공개용 PDF (누구나 받습니다)',f2),fld('발행일',dt),go,m);D.appendChild(pp);LB.appendChild(D)}
}

/* ---------- 명예의 전당 ---------- */
var SEC=[['veritas','Veritas club (1억 원 이상)'],['libertas','Libertas club (1천만 원 이상)'],['beneficium','Beneficium club (100만 원 이상)'],['scholar','기계동문장학'],['cohort','학번 동기회'],['company','후원 기업·기관'],['gift','기부 기록']];
async function hall(){
  HL.classList.add('cmy');var d;try{d=await pub('honors?select=*&order=sort,given_on.desc.nullslast,name')}catch(e){return}
  var S=function(k){return d.filter(function(x){return x.section===k})},H=function(id){return document.getElementById(id)};
  var v=S('veritas'),g=H('hlV');if(v.length){g.textContent='';v.forEach(function(x){var c=el('div');add(c,el('b',null,x.name),el('span',null,x.note||''));g.appendChild(c)})}
  var grid=function(id,a,sub){var w=H(id);w.textContent='';w.closest('section').hidden=!a.length;a.forEach(function(x){var c=el('div');add(c,el('b',null,x.name));sub(x).forEach(function(z){if(z)c.appendChild(el('span',null,z))});w.appendChild(c)})},nm=function(x){return [x.note]};
  grid('hlL',S('libertas'),nm);grid('hlB',S('beneficium'),nm);grid('hlS',S('scholar'),nm);var am=function(x){return [x.note,[x.amount,x.given_on&&x.given_on.slice(0,7).replace('-0','-').replace('-','. ')+'.'].filter(Boolean).join(' · ')]};grid('hlK',S('cohort'),am);grid('hlC',S('company'),am);
  var w=H('hlG'),yr='';w.textContent='';S('gift').sort(function(a,b){return (a.given_on||'')<(b.given_on||'')?1:-1}).forEach(function(x){var y=(x.given_on||'').slice(0,4);if(y!==yr){yr=y;w.appendChild(el('p','hl-y',y?y+'년':'날짜 미상'))}var r=el('div','hl-r'),n=el('div');add(n,el('b',null,x.name),x.note&&el('span',null,x.note));add(r,el('time',null,x.given_on?+x.given_on.slice(5,7)+'. '+ +x.given_on.slice(8)+'.':''),n,el('em',null,x.amount||''));w.appendChild(r)});
  if(ADM)hallAdm(d);
}
function hallAdm(d){
  var h=document.getElementById('manage');h.hidden=false;h.textContent='';h.classList.add('cmy');var D=el('div','bx'),E=null;add(D,el('h4',null,'운영자: 명단 관리'),el('p','no','학부 자료로 확인한 분만 올려 주세요. 성함과 금액은 누구나 볼 수 있습니다.'));
  var s=sel(SEC),n=inp('text','',60),o=inp('text','',120),a=inp('text','',60),g=inp('date'),q=inp('number',100),m=el('p','cm'),w=el('div','c2');n.placeholder='예) 홍길동 동문';o.placeholder='예) 85학번 · ○○산업 / 장학금';a.placeholder='예) 100만 원';m.setAttribute('role','status');
  var go=btn('btn btn-brass','올리기',async function(){if(n.value.trim().length<2){say(m,'성함이나 기관 이름을 적어 주세요.');return}var v={section:s.value,name:n.value.trim(),note:o.value.trim()||null,amount:a.value.trim()||null,given_on:g.value||null,sort:+q.value||100},r=E?await sb.from('honors').update(v).eq('id',E).select('id'):await sb.from('honors').insert(v).select('id');if(r.error||!r.data.length){say(m,r.error?err(r.error):'저장하지 못했습니다.');return}hall()}),no=btn('btn btn-line','새로 쓰기',function(){hallAdm(d)});
  add(w,fld('구분',s),fld('성함 · 기관',n),fld('학번 · 소속 · 용도',o),fld('금액',a),fld('날짜',g),fld('순서 (작을수록 앞)',q));var ac=el('div','ca');add(ac,go,no);add(D,w,ac,m);
  SEC.forEach(function(k){var L=d.filter(function(x){return x.section===k[0]});if(!L.length)return;var z=el('details');z.style.marginTop='14px';var u=el('summary',null,k[1]+' · '+L.length+'건');u.style.cssText='cursor:pointer;font-weight:700;padding:6px 0';z.appendChild(u);L.forEach(function(x){var r=el('div','hm'),t=el('span');add(r,el('span',null,[x.name,x.note,x.amount,x.given_on].filter(Boolean).join(' · ')));
    add(t,btn('txb','고치기',function(){E=x.id;s.value=x.section;n.value=x.name;o.value=x.note||'';a.value=x.amount||'';g.value=x.given_on||'';q.value=x.sort;go.textContent='고친 내용 저장';D.scrollIntoView({behavior:'smooth'})}),document.createTextNode(' '),btn('txb d','지우기',async function(){if(!confirm(x.name+' 기록을 지울까요?'))return;var r=await sb.from('honors').delete().eq('id',x.id);if(r.error)say(m,err(r.error));else hall()}));r.appendChild(t);z.appendChild(r)});D.appendChild(z)});h.appendChild(D);
  if(location.hash==='#manage'&&!h.dataset.s){h.dataset.s=1;h.scrollIntoView()}
}
who().then(function(){if(RG.length)region();if(LB)library();if(HL)hall()});
})();
