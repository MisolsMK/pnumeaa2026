// 회원 마당의 한 줄 근황([data-more="notes"]) · 동문 채용([data-more="jobs"]) · 옛 사진 기록관([data-more="photos"])
// 모두 승인 회원만 봅니다. 내용은 서버가 승인 여부를 확인한 뒤에만 내어 줍니다.
(function(){
var U='https://uzfocbhtydbxtsginzkb.supabase.co',K='sb_publishable_O-jpvLawus2oC2YAvEy1Mw_4C_wAjet';
var N=document.querySelector('[data-more="notes"]'),J=document.querySelector('[data-more="jobs"]'),P=document.querySelector('[data-more="photos"]');
if(!N&&!J&&!P)return;
var sb=null,ME=null,ADM=false,OK=false;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(c,x,f){var b=el('button',c,x);b.type='button';if(f)b.onclick=f;return b}
function add(p){for(var i=1;i<arguments.length;i++)if(arguments[i])p.appendChild(arguments[i]);return p}
function day(){return new Date(Date.now()+9*36e5).toISOString().slice(0,10)}
function kd(s){var a=String(s).slice(0,10).split('-');return +a[0]+'. '+ +a[1]+'. '+ +a[2]+'.'}
function ago(t){var d=new Date(new Date(t).getTime()+9*36e5).toISOString().slice(0,10);return d===day()?'오늘':kd(d)}
function lib(){return window.supabase?Promise.resolve():new Promise(function(r,j){var x=document.createElement('script');x.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';x.onload=r;x.onerror=j;document.head.appendChild(x)})}
async function who(){try{await lib();sb=window.supabase.createClient(U,K);var s=(await sb.auth.getSession()).data.session;if(!s)return;ME=(await sb.from('profiles').select('id,name,status,role').eq('id',s.user.id).maybeSingle()).data;OK=!!ME&&ME.status==='approved';ADM=OK&&(ME.role==='admin'||ME.role==='owner')}catch(e){}}
function fld(label,n,tip){var L=el('label','cf');L.appendChild(el('span',null,label));L.appendChild(n);if(tip)L.appendChild(el('small',null,tip));return L}
function inp(type,v,max){var n=type==='area'?el('textarea'):el('input');if(type!=='area')n.type=type;if(max)n.maxLength=max;if(v!=null)n.value=v;return n}
function sel(o,v){var n=el('select');o.forEach(function(x){var q=el('option',null,x);q.value=x;n.appendChild(q)});if(v!=null)n.value=v;return n}
function say(m,t,ok){m.textContent=t;m.className='cm'+(ok?' ok':'')}
function err(e){var t=(e&&e.message)||'';return /[가-힣]/.test(t)?t:'처리하지 못했습니다. 잠시 뒤 다시 시도해 주세요.'}
function msg(){var m=el('p','cm');m.setAttribute('role','status');return m}
function chk(text){var L=el('label','ck'),c=el('input');c.type='checkbox';add(L,c,el('span',null,text));L._c=c;return L}
function chips(L,cur,pick){var w=el('div','mo-ch');L.forEach(function(x){var b=btn(null,x[1]+(x[2]!=null?' '+x[2]:''),function(){pick(x[0])});b.setAttribute('aria-pressed',String(x[0]===cur));w.appendChild(b)});return w}
function yr(c){var m=/\d+/.exec(c),n=m?+m[0]:NaN;return isNaN(n)?9999:n>99?n:n>=46?1900+n:2000+n}
function gate(box,what){box.classList.add('cmy');box.textContent='';var p=el('p','mo-in',what+' 승인 회원만 볼 수 있습니다. ');box.appendChild(p)}

var st=el('style');
st.textContent='.cmy{color:var(--ink)}.cmy [hidden]{display:none!important}.cmy .cf{display:block;margin-bottom:14px}.cmy .cf>span{display:block;font-size:14px;font-weight:700;color:var(--navy-800);margin-bottom:6px}.cmy .cf>small{display:block;font-size:13.5px;color:var(--ink-mute);margin-top:5px}.cmy input:not([type=file]):not([type=checkbox]),.cmy select,.cmy textarea{width:100%;box-sizing:border-box;border:1px solid var(--line-2);border-radius:9px;padding:11px 13px;font:inherit;font-size:16px;background:#fff;color:inherit;min-width:0}.cmy textarea{min-height:120px;resize:vertical}.cmy input[type=file]{font:inherit;font-size:14px;max-width:100%}.cmy .cm{font-size:14.5px;min-height:22px;margin:8px 0 0;color:var(--bad)}.cmy .cm.ok{color:var(--ok)}.cmy .c2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.cmy .ca{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.cmy .btn{cursor:pointer}.cmy .txb{background:none;border:0;padding:6px 2px;font:inherit;font-size:14px;color:var(--pnu);text-decoration:underline;text-underline-offset:3px;cursor:pointer}.cmy .txb.d{color:var(--bad)}'
+'.cmy .ck{display:flex;gap:9px;align-items:flex-start;font-size:14.5px;line-height:1.6;color:var(--ink-soft);margin:4px 0 14px;cursor:pointer}.cmy .ck input{width:18px;height:18px;margin-top:3px;flex:none}'
+'.mo-h{font-family:var(--serif);font-size:21px;color:var(--navy-800);line-height:1.4}.mo-in{font-size:15px;line-height:1.7;color:var(--ink-soft);margin:6px 0 18px;max-width:70ch;word-break:keep-all}'
+'.mo-ch{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 18px}.mo-ch button{font:inherit;font-size:14px;border:1px solid var(--line-2);background:#fff;color:var(--ink-soft);border-radius:999px;padding:7px 14px;cursor:pointer}.mo-ch button[aria-pressed=true]{background:var(--navy-800);border-color:var(--navy-800);color:#fff;font-weight:700}'
+'.mo-w{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:start;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:8px}.mo-w textarea{min-height:58px!important;height:58px}.mo-w .btn{height:58px}.mo-cn{font-size:13px;color:var(--ink-mute);text-align:right;margin-bottom:18px}'
+'.mo-g{margin-bottom:22px}.mo-g>h4{font-size:15px;font-weight:700;color:var(--brass-deep);border-bottom:2px solid var(--brass);display:inline-block;padding-bottom:3px;margin-bottom:6px}'
+'.mo-n{display:grid;grid-template-columns:minmax(120px,190px) 1fr auto;gap:6px 18px;align-items:baseline;padding:13px 2px;border-bottom:1px solid var(--line)}.mo-n b{font-size:15.5px;color:var(--navy-800)}.mo-n b small{display:block;font-size:13px;font-weight:400;color:var(--ink-mute);margin-top:2px}.mo-n p{font-size:16px;line-height:1.7;word-break:keep-all;overflow-wrap:anywhere}.mo-n i{font-style:normal;font-size:13px;color:var(--ink-mute);white-space:nowrap}.mo-n>span{display:flex;gap:10px;align-items:baseline;justify-content:flex-end}'
+'.mo-fm{border:1px solid var(--line);border-radius:14px;padding:4px 20px;margin-bottom:22px;background:#fff}.mo-fm>summary{cursor:pointer;font-weight:700;color:var(--navy-800);padding:14px 0;font-size:15.5px}.mo-fm[open]{padding-bottom:20px}.mo-fm[open]>summary{border-bottom:1px solid var(--line);margin-bottom:18px}'
+'.mo-j{border:1px solid var(--line);border-radius:14px;background:#fff;margin-bottom:12px;overflow:hidden}.mo-j>summary{list-style:none;cursor:pointer;padding:18px 20px;display:grid;grid-template-columns:1fr auto;gap:6px 16px;align-items:center}.mo-j>summary::-webkit-details-marker{display:none}.mo-j .tg{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13.5px;color:var(--ink-mute)}.mo-j .tg em{font-style:normal;font-weight:700;font-size:13px;color:var(--pnu);background:var(--pnu-soft);border-radius:6px;padding:2px 9px}.mo-j .tg em.e{background:var(--paper);color:var(--ink-mute)}.mo-j h4{font-size:17.5px;line-height:1.45;color:var(--navy-800);margin-top:7px;word-break:keep-all}.mo-j .co{font-size:14.5px;color:var(--ink-soft);margin-top:3px}.mo-j .dd{font-family:var(--serif);font-weight:700;font-size:19px;color:var(--brass-deep);white-space:nowrap;text-align:right}.mo-j .dd.h{color:var(--bad)}.mo-j .dd small{display:block;font-family:var(--sans);font-size:12.5px;font-weight:400;color:var(--ink-mute)}.mo-j .bd{margin:0 20px;padding:16px 0 20px;border-top:1px solid var(--line)}.mo-j .bd p.tx{font-size:16px;line-height:1.8;white-space:pre-line;word-break:keep-all;overflow-wrap:anywhere;max-width:72ch}.mo-j .bd dl{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;font-size:14.5px;margin:14px 0}.mo-j .bd dt{color:var(--ink-mute)}.mo-j .bd dd{overflow-wrap:anywhere}.mo-j.end{opacity:.72}'
+'.mo-pg{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px}.mo-p{position:relative;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:#fff;cursor:pointer;padding:0;font:inherit;color:inherit;text-align:left;display:block;width:100%}.mo-p:hover{border-color:var(--line-2);box-shadow:0 8px 24px rgba(16,42,67,.09)}.mo-p .im{display:block;aspect-ratio:4/3;background:var(--navy-100)}.mo-p img{width:100%;height:100%;object-fit:cover;display:block;filter:sepia(.12)}.mo-p .cp{display:block;padding:11px 13px 13px}.mo-p .cp b{display:block;font-size:15px;line-height:1.45;color:var(--navy-800);word-break:keep-all}.mo-p .cp i{font-style:normal;font-size:13px;color:var(--ink-mute)}.mo-p .y{position:absolute;left:10px;top:10px;background:rgba(11,31,51,.82);color:#fff;font-family:var(--serif);font-weight:700;font-size:14px;border-radius:6px;padding:2px 9px}.mo-p .w{position:absolute;right:10px;top:10px;background:var(--brass);color:var(--navy-900);font-size:12.5px;font-weight:700;border-radius:6px;padding:2px 8px}.mo-p .w.r{background:var(--bad);color:#fff}'
+'.mo-d{margin:auto;border:0;border-radius:16px;padding:0;max-width:min(880px,94%);width:100%;box-shadow:0 24px 70px rgba(11,31,51,.4)}.mo-d::backdrop{background:rgba(11,31,51,.72)}.mo-d img{display:block;width:100%;max-height:52vh;object-fit:contain;background:#0B1F33}.mo-d .tx{padding:18px 22px 22px}.mo-d h4{font-family:var(--serif);font-size:20px;color:var(--navy-800);line-height:1.4}.mo-d .mt{font-size:14px;color:var(--ink-mute);margin-top:4px}.mo-d .nt{font-size:15.5px;line-height:1.75;margin-top:10px;white-space:pre-line;word-break:keep-all}.mo-d .rv{background:var(--brass-soft);border-radius:9px;padding:10px 14px;font-size:14.5px;margin-top:12px}.mo-d .ca{margin-top:16px}'
+'.mo-no{color:var(--ink-soft);font-size:15px;padding:22px 2px}'
+'@media(max-width:640px){.cmy .c2{grid-template-columns:1fr}.mo-n{grid-template-columns:1fr auto}.mo-n p{grid-column:1/-1;grid-row:2}.mo-w{grid-template-columns:1fr}.mo-w .btn{height:auto}.mo-j>summary{grid-template-columns:1fr}.mo-j .dd{text-align:left}.mo-pg{grid-template-columns:repeat(2,1fr);gap:10px}.mo-fm{padding:4px 16px}}';
document.head.appendChild(st);

/* ---------- 한 줄 근황 ---------- */
var NC='';
async function notes(){
  N.classList.add('cmy');var r=await sb.rpc('class_note_list');N.textContent='';
  add(N,el('h3','mo-h','학번별 한 줄 근황'),el('p','mo-in','요즘 어떻게 지내는지 한 줄만 남겨 주세요. 이직, 이사, 수상, 출간, 손주 소식 무엇이든 좋습니다. 승인 회원만 봅니다.'));
  var t=inp('area','',200),m=msg(),cn=el('p','mo-cn','0 / 200'),w=el('div','mo-w');t.placeholder='예) 올해 3월 창원으로 옮겨 설계 일을 계속합니다.';t.setAttribute('aria-label','한 줄 근황');
  t.oninput=function(){cn.textContent=t.value.length+' / 200'};
  var go=btn('btn btn-brass','남기기',async function(){if(t.value.trim().length<4){say(m,'네 글자 이상 적어 주세요.');return}go.disabled=true;var q=await sb.rpc('class_note_add',{p_body:t.value});go.disabled=false;if(q.error){say(m,err(q.error));return}NC='';notes()});
  add(w,t,go);add(N,w,cn,m);
  if(r.error){N.appendChild(el('p','mo-no','근황을 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.'));return}
  var D=r.data||[];if(!D.length){N.appendChild(el('p','mo-no','아직 남긴 근황이 없습니다. 첫 줄을 남겨 주세요.'));return}
  var G={};D.forEach(function(x){var k=x.staff?'교직원':(x.cohort?(window.COHF||function(c){return c+'학번'})(x.cohort):'학번 미상');(G[k]=G[k]||[]).push(x)});
  var KS=Object.keys(G).sort(function(a,b){return yr(a)-yr(b)});
  N.appendChild(chips([['','전체',D.length]].concat(KS.map(function(k){return [k,k,G[k].length]})),NC,function(v){NC=v;notes()}));
  (NC?[NC]:KS).forEach(function(k){if(!G[k])return;var g=el('div','mo-g');g.appendChild(el('h4',null,k));
    G[k].forEach(function(x){var row=el('div','mo-n'),b=el('b',null,x.name||'동문');if(x.company)b.appendChild(el('small',null,x.company));
      var bd=el('p',null,x.body);
      add(row,b,bd,add(el('span'),el('i',null,ago(x.created_at)),x.mine&&btn('txb','고치기',function(){if(bd.querySelector('textarea'))return;var ta=inp('area',x.body,200),em=msg(),ca=el('div','ca');ta.style.cssText='min-height:64px;height:64px';
          add(ca,btn('btn btn-brass btn-sm','저장',async function(){if(ta.value.trim().length<4){say(em,'네 글자 이상 적어 주세요.');return}var q=await sb.rpc('class_note_edit',{p_id:x.id,p_body:ta.value});if(q.error)say(em,err(q.error));else notes()}),btn('txb','그만두기',function(){notes()}));bd.textContent='';add(bd,ta,ca,em);ta.focus()}),
        (x.mine||ADM)&&btn('txb d','지우기',async function(){if(!confirm('이 근황을 지울까요?'))return;var q=await sb.rpc('class_note_remove',{p_id:x.id});if(q.error)alert(err(q.error));else notes()})));
      g.appendChild(row)});N.appendChild(g)});
}

/* ---------- 동문 채용 ---------- */
var KIND=['신입','경력','신입·경력','인턴·현장실습','기타'];
function jobForm(x,done){
  var D=el('details','mo-fm');D.appendChild(el('summary',null,x?'공고 고치기':'채용 공고 올리기'));if(x)D.open=true;
  var co=inp('text',x?x.company:'',60),ti=inp('text',x?x.title:'',80),ki=sel(KIND,x?x.kind:'경력'),pl=inp('text',x&&x.place||'',60),cl=inp('date',x&&x.closes_on||''),bd=inp('area',x?x.body:'',1500),ur=inp('url',x&&x.apply_url||'',300),ct=inp('text',x&&x.contact||'',100),ag=chk('회사에서 밖에 알려도 되는 내용입니다. 마감일이 지나면 목록에서 내려갑니다.'),m=msg(),a=el('div','c2'),b=el('div','c2'),c=el('div','c2');
  cl.min=day();ur.placeholder='https://';ti.placeholder='예) 구조해석 엔지니어 (경력 3년 이상)';ct.placeholder='예) 인사팀 이메일이나 전화';
  var go=btn('btn btn-brass',x?'고친 내용 저장':'올리기',async function(){
    if(co.value.trim().length<1||ti.value.trim().length<4){say(m,'회사 이름과 제목(네 글자 이상)을 적어 주세요.');return}
    if(bd.value.trim().length<10){say(m,'하는 일과 자격을 열 글자 이상 적어 주세요.');return}
    if(ur.value.trim()&&!/^https:\/\/\S+$/.test(ur.value.trim())){say(m,'지원 주소는 https:// 로 시작해야 합니다.');return}
    if(!ur.value.trim()&&!ct.value.trim()){say(m,'지원 주소나 연락처 가운데 하나는 적어 주세요.');return}
    if(!ag._c.checked){say(m,'아래 확인 사항에 표시해 주세요.');return}
    go.disabled=true;var q=await sb.rpc('job_save',{p_id:x?x.id:null,p_company:co.value,p_title:ti.value,p_body:bd.value,p_place:pl.value,p_kind:ki.value,p_apply_url:ur.value.trim(),p_contact:ct.value,p_closes_on:cl.value||null,p_agreed:true});go.disabled=false;
    if(q.error){say(m,err(q.error));return}done()});
  add(a,fld('회사',co),fld('구분',ki));add(b,fld('근무지',pl),fld('마감일',cl,'비워 두면 직접 닫을 때까지 보입니다.'));add(c,fld('지원 주소',ur),fld('연락처',ct,'승인 회원에게만 보입니다.'));
  add(D,a,fld('제목',ti),b,fld('하는 일과 자격',bd),c,ag,add(el('div','ca'),go,x&&btn('txb','그만두기',done)),m);return D}
async function jobs(edit){
  J.classList.add('cmy');var r=await sb.rpc('job_list');J.textContent='';
  add(J,el('h3','mo-h','동문 채용'),el('p','mo-in','동문이 다니거나 운영하는 회사의 채용 소식입니다. 후배를 찾는 선배, 자리를 찾는 후배가 여기서 만납니다. 마감일이 지나면 목록에서 내려갑니다.'));
  if(r.error){J.appendChild(el('p','mo-no','채용 소식을 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.'));return}
  var D=r.data||[],T=day();
  J.appendChild(jobForm(edit||null,function(){jobs()}));
  if(!D.length){J.appendChild(el('p','mo-no','지금 올라온 채용 소식이 없습니다. 사람을 찾고 계시면 위에서 올려 주세요.'));return}
  D.forEach(function(x){var d=el('details','mo-j'+(x.ended?' end':'')),s=el('summary'),l=el('div'),tg=el('div','tg'),dd=el('div','dd');
    add(tg,el('em',x.ended?'e':null,x.ended?'마감':x.kind),x.place&&el('span',null,x.place));add(l,tg,el('h4',null,x.title),el('div','co',x.company));
    if(x.closes_on){var n=Math.round((new Date(x.closes_on)-new Date(T))/864e5);dd.textContent=x.ended?'마감':n===0?'오늘 마감':'D-'+n;if(!x.ended&&n<=7)dd.classList.add('h');dd.appendChild(el('small',null,kd(x.closes_on)+' 까지'))}else if(!x.ended){dd.textContent='상시';dd.appendChild(el('small',null,'채용 때까지'))}
    add(s,l,dd);d.appendChild(s);
    var b=el('div','bd'),dl=el('dl');b.appendChild(el('p','tx',x.body));
    function kv(k,v){if(v)add(dl,el('dt',null,k),v.nodeType?add(el('dd'),v):el('dd',null,v))}
    kv('연락처',x.contact);kv('올린 분',(x.owner_name||'동문')+(x.owner_cohort?' '+x.owner_cohort:''));kv('올린 날',ago(x.created_at));b.appendChild(dl);
    var ca=el('div','ca');if(x.apply_url&&/^https:\/\//.test(x.apply_url)){var a=el('a','btn btn-brass','지원하러 가기');a.href=x.apply_url;a.target='_blank';a.rel='noopener noreferrer';ca.appendChild(a)}
    if(x.mine)ca.appendChild(btn('txb','고치기',function(){jobs(x).then(function(){J.querySelector('.mo-fm').scrollIntoView({behavior:'smooth',block:'start'})})}));
    if((x.mine||ADM)&&x.status==='open')ca.appendChild(btn('txb','마감하기',async function(){if(!confirm('이 공고를 마감할까요? 목록에서 내려갑니다.'))return;var q=await sb.rpc('job_close',{p_id:x.id});if(q.error)alert(err(q.error));else jobs()}));
    if(x.mine||ADM)ca.appendChild(btn('txb d','지우기',async function(){if(!confirm('이 공고를 지울까요? 되돌릴 수 없습니다.'))return;var q=await sb.rpc('job_remove',{p_id:x.id});if(q.error)alert(err(q.error));else jobs()}));
    b.appendChild(ca);d.appendChild(b);J.appendChild(d)});
}

/* ---------- 옛 사진 기록관 ---------- */
var PK=['행사','수업·실습','건물·풍경','동아리·모임','기타'],PF='',DLG=null;
function dlg(){if(DLG)return DLG;DLG=el('dialog','mo-d cmy');DLG.addEventListener('click',function(e){if(e.target===DLG)DLG.close()});document.body.appendChild(DLG);return DLG}
function show(x,src){var d=dlg(),i=el('img'),t=el('div','tx'),ca=el('div','ca'),m=msg();d.textContent='';i.src=src;i.alt=x.title;
  add(t,el('h4',null,x.title),el('p','mt',[x.year?x.year+'년':'연도 모름',x.kind,'올린 분 '+(x.owner_name||'동문')+(x.owner_cohort?' '+x.owner_cohort:'')].join(' · ')),x.note&&el('p','nt',x.note));
  if(x.status!=='published')t.appendChild(el('p','rv',(x.status==='review'?'운영자 확인을 기다리는 사진입니다.':'싣지 못한 사진입니다.')+(x.review_note?' '+x.review_note:'')));
  if(ADM&&x.status!=='published')ca.appendChild(btn('btn btn-brass','기록관에 싣기',async function(){var q=await sb.rpc('old_photo_review',{p_id:x.id,p_ok:true,p_note:null});if(q.error)say(m,err(q.error));else{d.close();photos()}}));
  if(ADM&&x.status==='review')ca.appendChild(btn('btn btn-line','돌려보내기',async function(){var w=prompt('올린 분께 전할 까닭을 적어 주세요. (예: 졸업앨범 개인 사진)');if(w==null)return;var q=await sb.rpc('old_photo_review',{p_id:x.id,p_ok:false,p_note:w});if(q.error)say(m,err(q.error));else{d.close();photos()}}));
  if(x.mine||ADM)ca.appendChild(btn('txb','설명 고치기',function(){if(t.querySelector('.c2'))return;var y=inp('number',x.year||''),ti=inp('text',x.title,80),ki=sel(PK,x.kind),nt=inp('area',x.note||'',500),a2=el('div','c2'),bx=el('div');y.min=1946;y.max=new Date().getFullYear();nt.style.minHeight='84px';bx.style.marginTop='16px';
    add(a2,fld('찍은 해',y,'모르면 비워 두세요.'),fld('분류',ki));add(bx,fld('제목',ti),a2,fld('설명',nt),btn('btn btn-brass','고친 내용 저장',async function(){var yy=y.value?parseInt(y.value,10):null;if(ti.value.trim().length<2){say(m,'사진 제목을 적어 주세요.');return}if(yy!=null&&(yy<1946||yy>new Date().getFullYear())){say(m,'연도는 1946년부터 올해 사이로 적어 주세요.');return}
      var q=await sb.rpc('old_photo_edit',{p_id:x.id,p_year:yy,p_title:ti.value,p_note:nt.value,p_kind:ki.value});if(q.error)say(m,err(q.error));else{d.close();photos()}}));t.insertBefore(bx,ca);ti.focus()}));
  if(x.mine||ADM)ca.appendChild(btn('txb d','지우기',async function(){if(!confirm('이 사진을 지울까요? 되돌릴 수 없습니다.'))return;var q=await sb.rpc('old_photo_remove',{p_id:x.id});if(q.error){say(m,err(q.error));return}try{await MM.drop(sb,q.data)}catch(e){}d.close();photos()}));
  if(x.status==='published'&&!x.mine)ca.appendChild(btn('txb','이 사진을 내려 달라고 하기',async function(){var w=prompt('사진 속 본인이거나 내려야 할 까닭이 있으면 적어 주세요. 바로 가려 두고 운영자가 확인합니다.');if(w==null)return;var q=await sb.rpc('old_photo_flag',{p_id:x.id,p_reason:w});if(q.error)say(m,err(q.error));else{d.close();photos()}}));
  ca.appendChild(btn('btn btn-line','닫기',function(){d.close()}));add(t,ca,m);add(d,i,t);d.showModal()}
function photoForm(){
  var D=el('details','mo-fm');D.appendChild(el('summary',null,'옛 사진 올리기'));
  var f=inp('file'),y=inp('number',''),ti=inp('text','',80),ki=sel(PK,'행사'),nt=inp('area','',500),ag=chk('내가 찍었거나 올려도 되는 사진입니다. 졸업앨범의 개인 사진이 아니며, 사진 속 분이 원하면 내리는 데 동의합니다.'),m=msg(),a=el('div','c2');
  f.accept='image/*';y.min=1946;y.max=new Date().getFullYear();y.placeholder='예) 1988';ti.placeholder='예) 기계관 앞 졸업여행 출발';nt.placeholder='언제 어디서 찍었는지, 누가 함께 있는지 아는 만큼 적어 주세요.';nt.style.minHeight='84px';
  var go=btn('btn btn-brass','올리기',async function(){var file=f.files[0],yy=y.value?parseInt(y.value,10):null;
    if(!file){say(m,'사진을 골라 주세요.');return}if(ti.value.trim().length<2){say(m,'사진 제목을 적어 주세요.');return}
    if(yy!=null&&(yy<1946||yy>new Date().getFullYear())){say(m,'연도는 1946년부터 올해 사이로 적어 주세요.');return}
    if(!ag._c.checked){say(m,'아래 확인 사항에 표시해 주세요.');return}
    go.disabled=true;say(m,'사진을 올리는 중입니다.',1);var path=null;
    try{path=await MM.put(sb,ME.id,await MM.shrink(file));var q=await sb.rpc('old_photo_add',{p_path:path,p_year:yy,p_title:ti.value,p_note:nt.value,p_kind:ki.value,p_agreed:true});if(q.error)throw q.error;photos()}
    catch(e){if(path)try{await MM.drop(sb,path)}catch(z){}go.disabled=false;say(m,err(e))}});
  add(a,fld('찍은 해',y,'모르면 비워 두세요.'),fld('분류',ki));add(D,fld('사진',f,'한 장씩 올립니다. 크기는 알아서 줄여 올립니다.'),fld('제목',ti),a,fld('설명',nt),ag,go,m);return D}
async function photos(){
  P.classList.add('cmy');var r=await sb.rpc('old_photo_list');P.textContent='';
  add(P,el('h3','mo-h','옛 사진 기록관'),el('p','mo-in','행사와 실습, 건물, 단체 사진을 모읍니다. 서랍 속 사진 한 장이 동기들에게는 큰 선물입니다. 졸업앨범의 개인 사진은 싣지 않고, 운영자가 확인한 뒤에 보입니다. 사진 속 본인이 원하면 바로 내립니다.'));
  P.appendChild(photoForm());
  if(r.error){P.appendChild(el('p','mo-no','사진을 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.'));return}
  var D=r.data||[];if(!D.length){P.appendChild(el('p','mo-no','아직 올라온 사진이 없습니다. 첫 사진을 올려 주세요.'));return}
  function dec(x){return x.status!=='published'?'확인 중':x.year?Math.floor(x.year/10)*10+'년대':'연도 모름'}
  var C={};D.forEach(function(x){var k=dec(x);C[k]=(C[k]||0)+1});
  var KS=Object.keys(C).sort(function(a,b){return (a==='확인 중'?-1:parseInt(a)||9999)-(b==='확인 중'?-1:parseInt(b)||9999)});if(PF&&!C[PF])PF='';
  P.appendChild(chips([['','전체',D.length]].concat(KS.map(function(k){return [k,k,C[k]]})),PF,function(v){PF=v;photos()}));
  var g=el('div','mo-pg');D.filter(function(x){return !PF||dec(x)===PF}).forEach(function(x){var b=btn('mo-p'),im=el('span','im'),i=el('img'),c=el('span','cp');i.alt=x.title;i.loading='lazy';i.setAttribute('data-mm',x.path);im.appendChild(i);
    add(c,el('b',null,x.title),el('i',null,x.kind+' · '+(x.owner_name||'동문')+(x.owner_cohort?' '+x.owner_cohort:'')));add(b,im,x.year&&el('span','y',x.year),x.status!=='published'&&el('span','w'+(x.status==='returned'?' r':''),x.status==='review'?'확인 중':'실리지 않음'),c);
    b.onclick=function(){if(i.src)show(x,i.src)};g.appendChild(b)});
  P.appendChild(g);try{await MM.paint(sb,g)}catch(e){}
}

who().then(function(){
  [[N,'한 줄 근황은',notes],[J,'동문 채용은',jobs],[P,'옛 사진 기록관은',photos]].forEach(function(x){if(!x[0])return;if(OK)x[2]();else gate(x[0],x[1])});
});
})();
