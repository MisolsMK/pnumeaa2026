// 회원 기능: 행사 참가 신청 · 회비 · 댓글과 내 글 고치기 · 탈퇴
// 모든 자료는 서버(RLS와 함수)가 자격을 확인한 뒤에만 내어 줍니다. 화면은 표시만 맡습니다.
window.CLUB=(function(){
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function add(p){for(var i=1;i<arguments.length;i++)if(arguments[i])p.appendChild(arguments[i]);return p}
function btn(c,x,f){var b=el('button',c,x);b.type='button';b.onclick=f;return b}
function fld(t,n){var L=el('label','cf');return add(L,el('span',null,t),n)}
function inp(type,v,max){var n=type==='area'?el('textarea'):el('input');if(type!=='area')n.type=type;if(max)n.maxLength=max;if(v!=null)n.value=v;return n}
function sel(o,v){var n=el('select');o.forEach(function(x){var q=el('option',null,x[1]);q.value=x[0];n.appendChild(q)});if(v!=null)n.value=v;return n}
function msg(){var m=el('p','cm');m.setAttribute('role','status');return m}
function say(m,t,ok){m.textContent=t;m.className='cm'+(ok?' ok':'')}
function day(){return new Date(Date.now()+9*36e5).toISOString().slice(0,10)}
function kd(s){var a=String(s).slice(0,10).split('-');return a[0]+'. '+ +a[1]+'. '+ +a[2]+'.'}
function wd(s){return kd(s)+' ('+'일월화수목금토'[new Date(s+'T00:00:00Z').getUTCDay()]+')'}
function kt(t){return new Date(t).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'})}
function won(n){return Number(n).toLocaleString('ko-KR')+'원'}
function err(e){return (e&&e.message)||'처리하지 못했습니다. 잠시 뒤 다시 시도해 주세요.'}
function admin(p){return !!p&&p.status==='approved'&&(p.role==='admin'||p.role==='owner')}
function lab(p){return p.kind==='staff'&&p.staff_title?p.staff_title+' '+(p.name||''):p.name||''}
// 표 계산 프로그램이 수식으로 읽지 않도록 앞에 작은따옴표를 붙인다
function csv(name,rows){var t='\ufeff'+rows.map(function(r){return r.map(function(v){v=v==null?'':String(v);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'}).join(',')}).join('\r\n');
  var a=el('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},5000)}
var st=el('style');
st.textContent='.cb [hidden]{display:none!important}.cb .cf{display:block;margin:0 0 14px}.cb .cf>span{display:block;font-size:14px;font-weight:700;color:var(--navy-800);margin-bottom:6px}.cb input,.cb select,.cb textarea{width:100%;box-sizing:border-box;min-width:0;border:1px solid #BFCAD6;border-radius:9px;padding:11px 13px;font:inherit;font-size:16px;background:#fff;color:var(--ink)}.cb textarea{min-height:92px;resize:vertical}.cb .c2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.cb .ca{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.cb .cm{font-size:14.5px;line-height:1.6;margin:10px 0 0;color:#B3261E}.cb .cm:empty{display:none}.cb .cm.ok{color:#1d7a33}.cb .txb{background:none;border:0;padding:8px 2px;font:inherit;font-size:14px;color:#005AA9;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.cb .txb.d{color:#B3261E}.cb .bx{background:#F6F8FA;border-radius:12px;padding:18px;margin-top:14px}.cb .nt{font-size:14.5px;line-height:1.7;color:var(--ink-soft);margin:0 0 12px;word-break:keep-all}.cb .btn{cursor:pointer}'
+'.tk{border-top:1px solid #E3E8EF;margin-top:14px;padding-top:12px;white-space:normal;cursor:default}.tk .ci{padding:9px 0;border-bottom:1px solid #EEF1F5}.tk .ci b{font-size:14px;color:var(--navy-800)}.tk .ci time{font-size:13px;color:#667585;margin-left:8px}.tk .ci p{font-size:15px;line-height:1.7;color:var(--ink);white-space:pre-line;overflow-wrap:anywhere;margin:2px 0 0;padding:0}.tk .ci .txb{padding:4px 2px;margin-left:8px}.tk .ci.rm p{color:#667585}.tk .cw{display:flex;gap:8px;margin-top:12px;align-items:flex-end}.tk .cw textarea{min-height:46px;height:46px;flex:1}.tk .cw .btn{flex:none}'
+'.up{background:#fff;border:1px solid var(--line);border-radius:16px;padding:28px 30px;margin-bottom:18px;display:grid;grid-template-columns:104px 1fr;gap:6px 26px;align-items:start}.up .dd2{font-family:var(--serif);color:var(--navy-800);font-size:30px;font-weight:700;line-height:1.2}.up .dd2 small{display:block;font-family:inherit;font-size:14px;font-weight:400;color:var(--ink-soft);margin-top:4px}.up h3{font-family:var(--serif);font-size:23px;color:var(--navy-800);line-height:1.4;word-break:keep-all}.up dl{display:grid;grid-template-columns:64px 1fr;gap:3px 12px;font-size:15.5px;margin:12px 0}.up dt{color:var(--ink-soft)}.up dd{margin:0;overflow-wrap:anywhere;word-break:keep-all}.up .sm{font-size:15.5px;line-height:1.75;white-space:pre-line;margin:0 0 14px;overflow-wrap:anywhere}.up .on{font-size:15.5px;font-weight:700;color:#1d7a33;margin:0 0 10px}'
+'.tw{overflow-x:auto;margin-top:12px}.tw table{border-collapse:collapse;width:100%;font-size:14.5px}.tw th,.tw td{text-align:left;padding:9px 12px 9px 0;border-bottom:1px solid #E3E8EF;vertical-align:top;white-space:nowrap}.tw td.w{white-space:normal;min-width:140px}.tw th{color:var(--ink-soft);font-weight:700}.tw .off td{color:#667585}'
+'.my h4{font-size:16px;color:var(--navy-800);margin:26px 0 8px;padding-top:20px;border-top:1px solid #EEF1F5}.my .ln2{display:flex;justify-content:space-between;gap:4px 14px;flex-wrap:wrap;padding:10px 0;border-bottom:1px solid #EEF1F5;font-size:15px;line-height:1.6}.my .ln2 span{color:var(--ink-soft)}.my .ln2 .g{color:#1d7a33;font-weight:700}.my .ln2 .txb{padding:0 2px;margin-left:10px}'
+'@media(max-width:620px){.up{grid-template-columns:1fr;padding:22px 20px}.up .dd2 small{display:inline;margin-left:8px}.cb .c2{grid-template-columns:1fr}.up .ca .btn{flex:1 1 auto}}';
document.head.appendChild(st);

/* ---------- 댓글과 내 글 고치기 ---------- */
// box 안의 [data-talk="글 번호"]마다 댓글을, [data-tc="글 번호"]마다 댓글 수를 넣는다
async function talk(sb,me,box){
  var L=[].slice.call(box.querySelectorAll('[data-talk]:not([data-on])')),ids=L.map(function(x){return x.getAttribute('data-talk')}),C=[];if(!L.length)return;
  L.forEach(function(x){x.setAttribute('data-on','1');x.classList.add('cb','tk');x.addEventListener('click',function(e){e.stopPropagation()})});
  for(var i=0;i<ids.length;i+=100){var r=await sb.from('member_comments').select('id,post_id,author_id,author_name,author_cohort,body,removed_at,created_at').in('post_id',ids.slice(i,i+100)).order('created_at',{ascending:true}).limit(1000);if(!r.error)C=C.concat(r.data||[])}
  L.forEach(function(x){var id=x.getAttribute('data-talk');one(sb,me,x,id,C.filter(function(c){return c.post_id===id}))});
}
function one(sb,me,h,id,L){
  h.textContent='';var n=L.filter(function(c){return !c.removed_at}).length;
  [].forEach.call(document.querySelectorAll('[data-tc="'+id+'"]'),function(t){t.textContent=n?' · 댓글 '+n:''});
  // 답이 달리지 않은 끝쪽의 지운 댓글은 보이지 않게 한다
  while(L.length&&L[L.length-1].removed_at)L=L.slice(0,-1);
  async function again(){var r=await sb.from('member_comments').select('id,post_id,author_id,author_name,author_cohort,body,removed_at,created_at').eq('post_id',id).order('created_at',{ascending:true}).limit(1000);if(!r.error)one(sb,me,h,id,(r.data||[]).filter(function(c){return c.post_id===id}))}
  L.forEach(function(c){var d=el('div','ci'+(c.removed_at?' rm':''));
    if(c.removed_at)add(d,el('p',null,'지운 댓글입니다.'));
    else{add(d,el('b',null,(c.author_name||'동문')+(c.author_cohort?' '+c.author_cohort:'')),el('time',null,kt(c.created_at)));
      if(c.author_id===me.id||admin(me))d.appendChild(btn('txb d','지우기',async function(){if(!confirm('이 댓글을 지울까요?'))return;var r=await sb.rpc('comment_remove',{p_id:c.id});if(r.error){alert(err(r.error));return}again()}));
      d.appendChild(el('p',null,c.body))}
    h.appendChild(d)});
  var w=el('div','cw'),t=inp('area','',1000),m=msg(),b=btn('btn btn-line','댓글 쓰기',async function(){if(!t.value.trim()){say(m,'댓글을 적어 주세요.');return}b.disabled=true;var r=await sb.rpc('comment_add',{p_post:id,p_body:t.value});b.disabled=false;if(r.error){say(m,err(r.error));return}t.value='';again()});
  t.placeholder='댓글을 남겨 주세요';t.setAttribute('aria-label','댓글');t.oninput=function(){t.style.height='46px';t.style.height=Math.min(t.scrollHeight+2,220)+'px'};add(h,add(w,t,b),m);
}
function edit(sb,p,host,done){
  host.textContent='';host.classList.add('cb');var b=el('div','bx'),t=inp('text',p.title,80),y=inp('area',p.body||'',2000),d,pl,m=msg();y.style.minHeight='140px';b.addEventListener('click',function(e){e.stopPropagation()});
  add(b,fld('제목',t),fld('내용',y));if(p.meet_on){d=inp('date',p.meet_on);pl=inp('text',p.place||'',100);add(b,add(el('div','c2'),fld('모임 날짜',d),fld('장소',pl)))}
  var s=btn('btn btn-brass','저장',async function(){if(t.value.trim().length<2){say(m,'제목을 적어 주세요.');return}if(d&&!d.value){say(m,'모임 날짜를 골라 주세요.');return}
    var v={title:t.value.trim(),body:y.value.trim()||null};if(d){v.meet_on=d.value;v.place=pl.value.trim()||null}s.disabled=true;var r=await sb.from('member_posts').update(v).eq('id',p.id).select('id');s.disabled=false;
    if(r.error||!r.data||!r.data.length){say(m,r.error?err(r.error):'고치지 못했습니다. 새로 고친 뒤 다시 해 주세요.');return}done()});
  add(b,el('p','nt','사진을 바꾸려면 글을 지우고 다시 올려 주세요.'),add(el('div','ca'),s,btn('btn btn-line','닫기',function(){host.textContent=''})),m);host.appendChild(b);t.focus({preventScroll:true});
}

/* ---------- 행사 참가 신청 ---------- */
async function upcoming(host,EV,sb,me){
  var t=day(),L=EV.filter(function(e){return e.status==='published'&&e.held_on>=t}).sort(function(a,b){return a.held_on<b.held_on?-1:1}),H={},M={},ok=me&&me.status==='approved';
  if(ok&&L.length){var a=await sb.rpc('event_heads'),b=await sb.from('event_signups').select('event_id,guests,note,status').eq('user_id',me.id);(a.data||[]).forEach(function(x){H[x.event_id]=x.heads});(b.data||[]).forEach(function(x){if(x.status==='going')M[x.event_id]=x})}
  host.textContent='';host.classList.add('cb');
  L.forEach(function(e){
    var c=el('article','up'),l=el('div','dd2',+e.held_on.slice(5,7)+'. '+ +e.held_on.slice(8)+'.'),r=el('div'),dl=el('dl'),n=Math.round((Date.parse(e.held_on)-Date.parse(t))/864e5),mine=M[e.id],full=e.capacity&&(H[e.id]||0)>=e.capacity,closed=e.signup_until&&e.signup_until<t;
    l.appendChild(el('small',null,n?n+'일 남음':'오늘'));add(r,el('h3',null,e.title));
    [['일시',wd(e.held_on)+(e.time_text?' '+e.time_text:'')],['장소',e.place],['참가비',e.fee_text],['신청',!e.signup?null:(e.signup_until?kd(e.signup_until)+'까지':'받는 중')+(e.capacity?' · 정원 '+e.capacity+'명':'')+(ok?' · 지금 '+(H[e.id]||0)+'명':'')]].forEach(function(x){if(x[1])add(dl,el('dt',null,x[0]),el('dd',null,x[1]))});
    add(r,dl);if(e.summary||e.body)add(r,el('p','sm',e.body||e.summary));
    var ac=el('div','ca'),fb=el('div'),m=msg();
    if(mine)add(r,el('p','on','참가 신청을 하셨습니다'+(mine.guests?' (본인 포함 '+(1+mine.guests)+'명)':'')+'.'));
    if(e.signup||mine){
      if(ok){
        if(mine){if(!closed&&e.signup)ac.appendChild(btn('btn btn-line','신청 고치기',function(){form(e,mine,fb)}));ac.appendChild(btn('btn btn-line','신청 취소',async function(){if(!confirm('「'+e.title+'」 참가 신청을 취소할까요?'))return;var q=await sb.rpc('event_signup',{p_event:e.id,p_on:false});if(q.error){say(m,err(q.error));return}upcoming(host,EV,sb,me)}))}
        else if(closed)add(r,el('p','nt','신청이 마감되었습니다. 문의는 사무국(051-510-1463)으로 해 주세요.'));
        else if(full)add(r,el('p','nt','정원이 찼습니다. 취소하는 분이 있으면 다시 신청하실 수 있습니다.'));
        else ac.appendChild(btn('btn btn-brass','참가 신청',function(){form(e,null,fb)}));
      }else if(me)add(r,el('p','nt','가입 승인을 받으시면 이 자리에서 신청하실 수 있습니다.'));
      else if(closed)add(r,el('p','nt','신청이 마감되었습니다.'));
      else{var g=el('a','btn btn-brass','로그인하고 신청하기');g.href='login.html';g.onclick=function(){try{sessionStorage.setItem('pnume_next',JSON.stringify(['events.html#upcoming',Date.now()]))}catch(x){}};add(ac,g);add(r,el('p','nt','승인 회원이 신청하실 수 있습니다. 아직 회원이 아니시면 먼저 가입해 주세요.'))}
    }
    if(admin(me)){var ls=el('div');ac.appendChild(btn('txb','운영자: 신청자 보기',function(){if(ls.firstChild)ls.textContent='';else heads(sb,e,ls)}))}
    add(r,ac,fb,m,admin(me)?ls:null);add(c,l,r);host.appendChild(c)});
  function form(e,mine,fb){
    fb.textContent='';var b=el('div','bx'),g=sel([0,1,2,3,4,5,6,7,8,9,10].map(function(i){return [i,i?i+'명':'본인만']}),mine?mine.guests:0),y=inp('area',mine?mine.note:'',300),m=msg();y.placeholder='예) 채식합니다 / 늦게 도착합니다';
    var s=btn('btn btn-brass',mine?'고친 내용 보내기':'신청하기',async function(){s.disabled=true;var q=await sb.rpc('event_signup',{p_event:e.id,p_on:true,p_guests:+g.value,p_note:y.value.trim()||null});s.disabled=false;if(q.error){say(m,err(q.error));return}upcoming(host,EV,sb,me)});
    add(b,fld('함께 오시는 분',g),fld('전할 말 (선택)',y),el('p','nt','운영자가 행사 준비를 위해 성명, 학번, 소속과 마이페이지에 적은 연락처를 함께 봅니다. 행사와 정산이 끝나면 지웁니다.'),add(el('div','ca'),s,btn('btn btn-line','닫기',function(){fb.textContent=''})),m);fb.appendChild(b);g.focus({preventScroll:true})}
  return L.length;
}
async function heads(sb,e,h){
  h.classList.add('cb');h.textContent='';h.appendChild(el('p','nt','신청자를 불러오는 중입니다.'));var r=await sb.rpc('event_signup_list',{p_event:e.id});h.textContent='';if(r.error){h.appendChild(el('p','nt',err(r.error)));return}
  var L=r.data||[],G=L.filter(function(x){return x.status==='going'});
  add(h,el('p','nt',G.length?'신청 '+G.length+'건, 함께 오는 분까지 '+G.reduce(function(a,x){return a+1+x.guests},0)+'명입니다.'+(L.length>G.length?' 취소 '+(L.length-G.length)+'건.':''):'아직 신청이 없습니다.'));if(!L.length)return;
  var T=el('table'),hd=['성명','학번','소속','전화','이메일','함께','전할 말','신청일'],tr=el('tr');hd.forEach(function(x){tr.appendChild(el('th',null,x))});T.appendChild(tr);
  var row=function(x){return [x.name,x.cohort,x.company,x.phone,x.contact_email,x.guests||'',x.note,x.status==='cancelled'?'취소':kt(x.created_at)]};
  L.forEach(function(x){var q=el('tr',x.status==='cancelled'?'off':'');row(x).forEach(function(v,i){q.appendChild(el('td',i===6?'w':'',v||''))});T.appendChild(q)});
  add(h,btn('btn btn-line','명단 내려받기 (엑셀에서 열림)',function(){csv('참가신청_'+e.held_on+'.csv',[hd].concat(L.map(row)))}),add(el('div','tw'),T));
}

/* ---------- 마이페이지: 행사 · 회비 · 탈퇴 ---------- */
var KIND={annual:'연회비',life:'평생회비'},ST={reported:'사무국 확인 중',confirmed:'확인',void:'취소'},FEE={annual:50000,life:300000};
function dn(d){return d.kind==='life'?'평생회비':d.year+'년 연회비'}
function years(){var y=+day().slice(0,4);return [y+1,y,y-1,y-2,y-3].map(function(v){return [v,v+'년']})}
async function mine(host,sb,p){
  host.classList.add('cb','my');host.textContent='';if(p.status!=='approved')return;
  var a=await sb.from('event_signups').select('event_id,guests,status,events(title,held_on)').eq('user_id',p.id),b=await sb.from('dues').select('*').eq('user_id',p.id).order('paid_on',{ascending:false}),t=day();host.textContent='';
  var E=(a.data||[]).filter(function(x){return x.status==='going'&&x.events}).sort(function(x,y){return x.events.held_on<y.events.held_on?1:-1}),D=(b.data||[]).filter(function(x){return x.status!=='void'}),y=+t.slice(0,4);
  host.appendChild(el('h4',null,'참가 신청한 행사'));if(!E.length)host.appendChild(el('p','nt','신청한 행사가 없습니다.'));
  E.forEach(function(x){var l=el('div','ln2'),k=el('a',null,x.events.title);k.href='events.html#upcoming';k.style.cssText='font-weight:600;color:var(--navy-800)';add(l,k,el('span',null,kd(x.events.held_on)+(x.guests?' · '+(1+x.guests)+'명':'')+(x.events.held_on<t?' · 지난 행사':'')));host.appendChild(l)});
  host.appendChild(el('h4',null,'회비'));
  var life=D.some(function(d){return d.kind==='life'&&d.status==='confirmed'}),yr=D.some(function(d){return d.kind==='annual'&&d.year===y&&d.status==='confirmed'});
  host.appendChild(el('p','nt',b.error?'회비 내역을 불러오지 못했습니다.':life?'평생회원이십니다. 고맙습니다.':yr?y+'년 연회비 납부가 확인되었습니다. 고맙습니다.':D.length?'사무국이 통장을 확인하면 표시가 바뀝니다.':'홈페이지에 적힌 납부 내역이 없습니다. 이미 내셨다면 아래에서 알려 주세요. 사무국이 통장을 확인해 적어 드립니다.'));
  D.forEach(function(d){var l=el('div','ln2'),s=el('span',d.status==='confirmed'?'g':'',ST[d.status]);add(l,el('b',null,dn(d)+' '+won(d.amount)),add(el('span',null,kd(d.paid_on)+' 입금 · '),s));
    if(d.status==='reported')l.lastChild.appendChild(btn('txb d','거두기',async function(){if(!confirm('납부 알림을 거둘까요?'))return;var r=await sb.rpc('dues_withdraw',{p_id:d.id});if(r.error)alert(err(r.error));mine(host,sb,p)}));host.appendChild(l)});
  var fb=el('div'),ac=el('div','ca'),lk=el('a','btn btn-line','회비 안내와 계좌');lk.href='fee.html';ac.style.marginTop='12px';if(!life&&!b.error)ac.appendChild(btn('btn btn-line','회비를 냈다고 알리기',function(){
    fb.textContent='';var x=el('div','bx'),k=sel([['annual','연회비 50,000원'],['life','평생회비 300,000원']]),yy=sel(years(),y),n=inp('number',FEE.annual),d=inp('date',t),w=inp('text',(p.name||'')+String(p.cohort||'').replace('학번',''),40),m=msg(),yf=fld('어느 해 회비인가요',yy);d.max=t;n.min=1;n.inputMode='numeric';
    k.onchange=function(){n.value=FEE[k.value];yf.hidden=k.value==='life'};
    var s=btn('btn btn-brass','보내기',async function(){if(!(+n.value>0)){say(m,'입금한 금액을 적어 주세요.');return}if(!d.value||d.value>t){say(m,'입금한 날짜를 확인해 주세요.');return}s.disabled=true;var r=await sb.rpc('dues_report',{p_kind:k.value,p_year:k.value==='annual'?+yy.value:null,p_amount:Math.round(+n.value),p_paid_on:d.value,p_payer:w.value.trim()||null});s.disabled=false;if(r.error){say(m,err(r.error));return}mine(host,sb,p)});
    add(x,fld('회비 종류',k),yf,add(el('div','c2'),fld('입금한 금액 (원)',n),fld('입금한 날짜',d)),fld('입금자명',w),add(el('div','ca'),s,btn('btn btn-line','닫기',function(){fb.textContent=''})),m);fb.appendChild(x);k.focus({preventScroll:true})}));
  add(host,add(ac,lk),fb);
}
function leave(host,sb,p){
  host.classList.add('cb');host.textContent='';host.style.textAlign='center';var fb=el('div');fb.style.textAlign='left';
  add(host,btn('txb','회원 탈퇴',function(){if(fb.firstChild){fb.textContent='';return}var b=el('div','bx'),m=msg();
    if(p.role!=='member'){add(b,el('p','nt','운영자는 권한을 먼저 내려놓은 뒤에 탈퇴할 수 있습니다. 주 관리자에게 말씀해 주세요.'));fb.appendChild(b);return}
    var i=inp('text','',10),s=btn('btn btn-line','탈퇴하기',async function(){if(i.value.trim()!=='탈퇴합니다'){say(m,'"탈퇴합니다"라고 적어 주세요.');return}s.disabled=true;say(m,'처리하는 중입니다.',1);
      var r=await sb.functions.invoke('withdraw',{body:{confirm:'탈퇴합니다'}});if(r.error||!r.data||!r.data.ok){var t='';try{t=(await r.error.context.json()).error}catch(e){}s.disabled=false;say(m,t||'처리하지 못했습니다. 사무국(051-510-1463)으로 연락해 주세요.');return}
      try{await sb.auth.signOut({scope:'local'})}catch(e){}host.closest('.auth-card').innerHTML='<h3>탈퇴 처리를 마쳤습니다</h3><p class="desc">회원 정보와 올리신 글, 사진을 지웠습니다. 그동안 함께해 주셔서 고맙습니다.</p><a class="btn btn-line" href="index.html">첫 화면으로</a>'});
    i.placeholder='탈퇴합니다';add(b,el('p','nt','탈퇴하면 회원 정보, 명부, 올린 글과 댓글, 사진, 인사와 상담 기록, 행사 신청, 회비 표시가 바로 지워지고 되돌릴 수 없습니다. 다시 가입하시면 승인을 새로 받으셔야 합니다.'),fld('계속하려면 "탈퇴합니다"라고 적어 주세요',i),add(el('div','ca'),s,btn('btn btn-line','닫기',function(){fb.textContent=''})),m);fb.appendChild(b)}),fb);
}
/* ---------- 운영자: 회비 ---------- */
async function dues(host,sb){
  host.classList.add('cb');var a=await sb.from('dues').select('*').order('created_at',{ascending:false}).limit(2000),b=await sb.from('profiles').select('id,name,cohort,kind,staff_title,status').order('name');host.textContent='';
  if(a.error||b.error){host.appendChild(el('p','nt','회비 내역을 불러오지 못했습니다.'));return}
  var P={},D=a.data||[],y=+day().slice(0,4),W=D.filter(function(d){return d.status==='reported'}),OKD=D.filter(function(d){return d.status==='confirmed'});(b.data||[]).forEach(function(p){P[p.id]=p});
  function nm(id){var p=P[id];return p?lab(p)+(p.cohort?' '+p.cohort:''):'탈퇴한 회원'}
  async function set(d,s,q){if(q&&!confirm(q))return;var r=await sb.rpc('dues_admin_set',{p_id:d.id,p_status:s});if(r.error)alert(err(r.error));dues(host,sb)}
  add(host,el('p','nt','확인을 기다리는 알림 '+W.length+'건 · '+y+'년 연회비 '+OKD.filter(function(d){return d.kind==='annual'&&d.year===y}).length+'명 · 평생회원 '+OKD.filter(function(d){return d.kind==='life'}).length+'명'));
  W.forEach(function(d){var x=el('div','bx');add(x,el('b',null,nm(d.user_id)+' · '+dn(d)+' '+won(d.amount)),el('p','nt',kd(d.paid_on)+' 입금했다고 알림'+(d.payer?' · 입금자명 '+d.payer:'')),add(el('div','ca'),btn('btn btn-brass','통장에서 확인했습니다',function(){set(d,'confirmed')}),btn('txb d','맞지 않음',function(){set(d,'void','이 알림을 취소로 바꿀까요?')})));host.appendChild(x)});
  var fb=el('div'),ac=el('div','ca');ac.style.marginTop='14px';
  ac.appendChild(btn('btn btn-line','납부 적기',function(){fb.textContent='';var x=el('div','bx'),u=sel([['','회원을 골라 주세요']].concat((b.data||[]).filter(function(p){return p.status==='approved'}).map(function(p){return [p.id,nm(p.id)]}))),k=sel([['annual','연회비'],['life','평생회비']]),yy=sel(years(),y),n=inp('number',FEE.annual),d=inp('date',day()),w=inp('text','',200),m=msg(),yf=fld('어느 해',yy);k.onchange=function(){n.value=FEE[k.value];yf.hidden=k.value==='life'};
    var s=btn('btn btn-brass','저장',async function(){if(!u.value){say(m,'회원을 골라 주세요.');return}if(!(+n.value>0)||!d.value){say(m,'금액과 날짜를 확인해 주세요.');return}s.disabled=true;var r=await sb.rpc('dues_admin_add',{p_user:u.value,p_kind:k.value,p_year:k.value==='annual'?+yy.value:null,p_amount:Math.round(+n.value),p_paid_on:d.value,p_memo:w.value.trim()||null});s.disabled=false;if(r.error){say(m,err(r.error));return}dues(host,sb)});
    add(x,fld('회원',u),add(el('div','c2'),fld('회비 종류',k),yf,fld('금액 (원)',n),fld('입금한 날짜',d)),fld('메모 (운영자와 본인이 봅니다)',w),add(el('div','ca'),s,btn('btn btn-line','닫기',function(){fb.textContent=''})),m);fb.appendChild(x)}));
  var hd=['회원','회비','금액','입금일','상태','메모'];
  if(D.length)ac.appendChild(btn('btn btn-line','내역 내려받기 (엑셀에서 열림)',function(){csv('회비내역_'+day()+'.csv',[hd].concat(D.map(function(d){return [nm(d.user_id),dn(d),d.amount,d.paid_on,ST[d.status],d.memo||d.payer]})))}));
  add(host,ac,fb);
  if(OKD.length){var de=el('details'),T=el('table'),tr=el('tr');de.style.marginTop='12px';var su=el('summary',null,'확인한 내역 '+OKD.length+'건');su.style.cssText='cursor:pointer;font-weight:700;padding:8px 0;font-size:15px';['회원','회비','금액','입금일',''].forEach(function(h){tr.appendChild(el('th',null,h))});T.appendChild(tr);
    OKD.forEach(function(d){var q=el('tr');[nm(d.user_id),dn(d),won(d.amount),kd(d.paid_on)].forEach(function(v){q.appendChild(el('td',null,v))});q.appendChild(add(el('td'),btn('txb d','취소로 바꾸기',function(){set(d,'void',nm(d.user_id)+'의 '+dn(d)+' 확인을 취소로 바꿀까요?')})));T.appendChild(q)});add(de,su,add(el('div','tw'),T));host.appendChild(de)}
}
return {talk:talk,edit:edit,upcoming:upcoming,heads:heads,mine:mine,leave:leave,dues:dues,day:day};
})();
