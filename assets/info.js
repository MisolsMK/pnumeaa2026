// 기계인 달력([data-more="cal"]) · 지원사업 공고([data-more="grants"]) · 산업·정책 소식([data-more="policy"]) · 통합 검색([data-more="search"]) · 뉴스 후보함([data-more="leads"], 운영자)
// 달력과 공고는 누구나 봅니다. 검색은 보는 사람의 권한만큼만 서버가 찾아 줍니다.
(function(){
var U='https://uzfocbhtydbxtsginzkb.supabase.co',K='sb_publishable_O-jpvLawus2oC2YAvEy1Mw_4C_wAjet';
function q(n){return document.querySelector('[data-more="'+n+'"]')}
var C=q('cal'),G=q('grants'),S=q('search'),L=q('leads'),PO=q('policy');
if(!C&&!G&&!S&&!L&&!PO)return;
var sb=null,ME=null,ADM=false,OK=false;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(c,x,f){var b=el('button',c,x);b.type='button';if(f)b.onclick=f;return b}
function lnk(c,x,h,out){var a=el('a',c,x);a.href=h;if(out){a.target='_blank';a.rel='noopener noreferrer'}return a}
function add(p){for(var i=1;i<arguments.length;i++)if(arguments[i])p.appendChild(arguments[i]);return p}
function day(){return new Date(Date.now()+9*36e5).toISOString().slice(0,10)}
function wd(s){return '일월화수목금토'[new Date(s+'T00:00:00Z').getUTCDay()]}
function md(s){var a=s.split('-');return +a[1]+'. '+ +a[2]+'. ('+wd(s)+')'}
function ymd(s){var a=s.split('-');return +a[0]+'. '+ +a[1]+'. '+ +a[2]+'.'}
function left(s){return Math.round((new Date(s)-new Date(day()))/864e5)}
function signed(){try{return Object.keys(localStorage).some(function(k){return /^sb-.*-auth-token$/.test(k)})}catch(e){return false}}
// DB에 보내는 공개 조회는 키를 주소에 붙여 보냅니다. 머리(header)에 실으면 브라우저가 요청마다 사전 확인을 한 번 더 보내 그만큼 늦어집니다.
function pub(p,body){return (body?fetch(U+'/rest/v1/'+p,{method:'POST',headers:{apikey:K,'content-type':'application/json'},body:JSON.stringify(body)}):fetch(U+'/rest/v1/'+p+(p.indexOf('?')<0?'?':'&')+'apikey='+K)).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function lib(){return window.supabase?Promise.resolve():new Promise(function(r,j){var x=document.createElement('script');x.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';x.onload=r;x.onerror=j;document.head.appendChild(x)})}
async function who(){if(!signed())return;try{await lib();sb=window.supabase.createClient(U,K);var s=(await sb.auth.getSession()).data.session;if(!s)return;ME=(await sb.from('profiles').select('id,name,status,role').eq('id',s.user.id).maybeSingle()).data;OK=!!ME&&ME.status==='approved';ADM=OK&&(ME.role==='admin'||ME.role==='owner')}catch(e){}}
function fld(label,n,tip){var x=el('label','cf');x.appendChild(el('span',null,label));x.appendChild(n);if(tip)x.appendChild(el('small',null,tip));return x}
function inp(type,v,max){var n=type==='area'?el('textarea'):el('input');if(type!=='area')n.type=type;if(max)n.maxLength=max;if(v!=null)n.value=v;return n}
function sel(o,v){var n=el('select');o.forEach(function(x){var z=el('option',null,x);z.value=x;n.appendChild(z)});if(v!=null)n.value=v;return n}
function say(m,t,ok){m.textContent=t;m.className='cm'+(ok?' ok':'')}
function err(e){var t=(e&&e.message)||'';return /duplicate|unique/i.test(t)?'이미 들어 있는 주소입니다.':/[가-힣]/.test(t)?t:'처리하지 못했습니다. 입력한 내용을 다시 확인해 주세요.'}
function msg(){var m=el('p','cm');m.setAttribute('role','status');return m}
function chips(A,cur,pick){var w=el('div','if-ch');A.forEach(function(x){var b=btn(x[3]||null,x[1]+(x[2]!=null?' '+x[2]:''),function(){pick(x[0])});b.setAttribute('aria-pressed',String(x[0]===cur));w.appendChild(b)});return w}
function https(u){return /^https:\/\/\S+$/.test(u||'')}

var st=el('style');
st.textContent='.cmy{color:var(--ink)}.cmy [hidden]{display:none!important}.cmy .cf{display:block;margin-bottom:14px}.cmy .cf>span{display:block;font-size:14px;font-weight:700;color:var(--navy-800);margin-bottom:6px}.cmy .cf>small{display:block;font-size:13.5px;color:var(--ink-mute);margin-top:5px}.cmy input:not([type=file]):not([type=checkbox]),.cmy select,.cmy textarea{width:100%;box-sizing:border-box;border:1px solid var(--line-2);border-radius:9px;padding:11px 13px;font:inherit;font-size:16px;background:#fff;color:inherit;min-width:0}.cmy textarea{min-height:96px;resize:vertical}.cmy .cm{font-size:14.5px;min-height:22px;margin:8px 0 0;color:var(--bad)}.cmy .cm.ok{color:var(--ok)}.cmy .c2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.cmy .c3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0 14px}.cmy .ca{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.cmy .btn{cursor:pointer}.cmy .txb{background:none;border:0;padding:6px 2px;font:inherit;font-size:14px;color:var(--pnu);text-decoration:underline;text-underline-offset:3px;cursor:pointer}.cmy .txb.d{color:var(--bad)}'
+'.if-in{font-size:15.5px;line-height:1.75;color:var(--ink-soft);margin:0 0 20px;max-width:72ch;word-break:keep-all}'
+'.if-ch{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 22px}.if-ch button{font:inherit;font-size:14px;border:1px solid var(--line-2);background:#fff;color:var(--ink-soft);border-radius:999px;padding:7px 14px;cursor:pointer;display:inline-flex;align-items:center;gap:7px}.if-ch button[aria-pressed=true]{background:var(--navy-800);border-color:var(--navy-800);color:#fff;font-weight:700}.if-ch button::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--kc,transparent);display:none}.if-ch button[class]::before{display:block}'
+'.k0{--kc:#102A43}.k1{--kc:#005AA9}.k2{--kc:#1B7431}.k3{--kc:#C89342}.k4{--kc:#B3261E}.k5{--kc:#7A8794}'
+'.if-fm{border:1px dashed var(--line-2);border-radius:14px;padding:4px 20px;margin:0 0 24px;background:#fff}.if-fm>summary{cursor:pointer;font-weight:700;color:var(--navy-800);padding:14px 0;font-size:15px}.if-fm[open]{padding-bottom:20px}.if-fm[open]>summary{border-bottom:1px solid var(--line);margin-bottom:18px}'
+'.if-sub{display:flex;flex-wrap:wrap;gap:10px;align-items:center;background:var(--navy-800);color:#fff;border-radius:14px;padding:18px 22px;margin-bottom:26px}.if-sub b{font-size:16px;margin-right:auto;line-height:1.5}.if-sub b small{display:block;font-weight:400;font-size:13.5px;color:var(--on-navy)}.if-sub a{font-size:14px;font-weight:700;border-radius:8px;padding:9px 14px;background:var(--brass);color:var(--navy-900);white-space:nowrap}.if-sub a.l{background:none;border:1px solid rgba(255,255,255,.45);color:#fff}'
+'.if-mo{display:grid;grid-template-columns:232px 1fr;gap:28px;padding:26px 0;border-top:1px solid var(--line)}.if-mo:first-of-type{border-top:0;padding-top:0}.if-mg h3{font-family:var(--serif);font-size:22px;color:var(--navy-800);margin-bottom:10px}.if-mg h3 small{font-family:var(--sans);font-size:14px;font-weight:400;color:var(--ink-mute);margin-left:6px}.if-gr{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;font-size:13px;text-align:center}.if-gr i{font-style:normal;color:var(--ink-mute);font-size:12px;padding-bottom:4px}.if-gr span{aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:7px;color:var(--ink-soft)}.if-gr span.e{background:var(--kc);color:#fff;font-weight:700}.if-gr span.k3.e{color:var(--navy-900)}.if-gr span.t{outline:2px solid var(--brass);outline-offset:-2px}.if-gr span.p{opacity:.45}'
+'.if-ev{display:grid;grid-template-columns:118px 1fr auto;gap:4px 16px;align-items:baseline;padding:13px 0;border-bottom:1px solid var(--line)}.if-ev:last-child{border-bottom:0}.if-ev .dt{font-weight:700;color:var(--navy-800);font-size:15px;line-height:1.5}.if-ev .dt small{display:block;font-weight:400;color:var(--ink-mute);font-size:13px}.if-ev h4{font-size:16.5px;line-height:1.5;color:var(--ink);word-break:keep-all}.if-ev h4 a{color:var(--pnu);text-decoration:underline;text-underline-offset:3px}.if-ev .mt{font-size:14px;color:var(--ink-mute);margin-top:3px;line-height:1.6;word-break:keep-all}.if-ev em{font-style:normal;font-size:12.5px;font-weight:700;color:#fff;background:var(--kc);border-radius:6px;padding:2px 8px;margin-right:7px;white-space:nowrap}.if-ev em.k3{color:var(--navy-900)}.if-ev .dd{font-family:var(--serif);font-weight:700;color:var(--brass-deep);font-size:15px;white-space:nowrap;display:flex;gap:10px;align-items:baseline;justify-content:flex-end}.if-ev.p{opacity:.55}'
+'.if-gg{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px}.if-g{background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px 22px;display:flex;flex-direction:column;min-width:0}.if-g .tp{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.if-g .tp em{font-style:normal;font-size:13px;font-weight:700;color:var(--pnu);background:var(--pnu-soft);border-radius:6px;padding:2px 9px}.if-g .tp b{margin-left:auto;font-family:var(--serif);font-size:19px;color:var(--brass-deep)}.if-g .tp b.h{color:var(--bad)}.if-g h4{font-size:17px;line-height:1.5;color:var(--navy-800);margin:12px 0 6px;word-break:keep-all}.if-g .ag{font-size:14px;color:var(--ink-mute)}.if-g p{font-size:15px;line-height:1.7;color:var(--ink-soft);margin-top:10px;word-break:keep-all;overflow-wrap:anywhere}.if-g .pr{font-size:14px;color:var(--ink);margin-top:10px}.if-g .ft{margin-top:auto;padding-top:14px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}.if-g .ft a{color:var(--pnu);font-weight:700;font-size:14.5px;text-decoration:underline;text-underline-offset:3px}.if-g.end{opacity:.6}'
+'.if-no{color:var(--ink-soft);font-size:15.5px;padding:26px 2px}'
+'.if-sf{display:grid;grid-template-columns:1fr auto;gap:10px;margin-bottom:10px}.if-sf input{font-size:18px!important;padding:14px 16px!important;border-radius:12px!important}.if-sf .btn{padding:0 26px;font-size:16px}.if-sn{font-size:14.5px;color:var(--ink-mute);margin-bottom:26px;line-height:1.6}.if-sn a{color:var(--pnu);font-weight:700;text-decoration:underline;text-underline-offset:3px}'
+'.if-sk{margin-bottom:28px}.if-sk>h3{font-size:15px;color:var(--brass-deep);border-bottom:2px solid var(--brass);display:inline-block;padding-bottom:3px;margin-bottom:4px}.if-sk>h3 small{font-weight:400;color:var(--ink-mute);margin-left:6px}.if-r{display:block;padding:14px 2px;border-bottom:1px solid var(--line);color:inherit}.if-r:hover b{color:var(--pnu)}.if-r b{display:block;font-size:17px;line-height:1.5;color:var(--navy-800);word-break:keep-all}.if-r span{display:block;font-size:15px;line-height:1.65;color:var(--ink-soft);margin-top:3px;overflow-wrap:anywhere}.if-r i{font-style:normal;font-size:13px;color:var(--ink-mute);display:block;margin-top:4px}.if-r mark{background:var(--brass-soft);color:inherit;border-radius:3px;padding:0 1px}'
+'.if-ld{display:grid;grid-template-columns:1fr auto;gap:8px 16px;align-items:start;padding:14px 0;border-bottom:1px solid var(--line)}.if-ld b{font-size:15.5px;line-height:1.5;color:var(--navy-800);word-break:keep-all}.if-ld p{font-size:14.5px;line-height:1.65;color:var(--ink-soft);margin-top:4px}.if-ld i{font-style:normal;font-size:13px;color:var(--ink-mute);display:block;margin-top:4px}.if-ld .ca{justify-content:flex-end}'
+'@media(max-width:760px){.if-mo{grid-template-columns:1fr;gap:16px}.if-mg{max-width:300px}.if-ev{grid-template-columns:86px 1fr}.if-ev .dd{grid-column:2}.cmy .c2,.cmy .c3{grid-template-columns:1fr}.if-gg{grid-template-columns:1fr}.if-sf{grid-template-columns:1fr}.if-sf .btn{padding:13px}.if-sub b{flex-basis:100%}.if-ld{grid-template-columns:1fr}.if-ld .ca{justify-content:flex-start}}';
document.head.appendChild(st);

/* ---------- 기계인 달력 ---------- */
var KD=['동문회','학부','학회','전시','시험','기타'],CF='';
function kc(k){var i=KD.indexOf(k);return 'k'+(i<0?5:i)}
async function cal(ed){
  C.classList.add('cmy');var T=day(),a=T.slice(0,8)+'01',z=new Date(Date.UTC(+T.slice(0,4),+T.slice(5,7)+13,0)).toISOString().slice(0,10),D;
  try{D=await pub('rpc/calendar_list',{p_from:a,p_to:z})}catch(e){C.textContent='';C.appendChild(el('p','if-no','일정을 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.'));return}
  C.textContent='';
  var sub=el('div','if-sub'),b=el('b',null,'내 휴대폰 달력에 넣어 두기');b.appendChild(el('small',null,'한 번 넣어 두면 새 일정이 저절로 따라옵니다.'));
  add(sub,b,lnk(null,'달력 앱에 구독','webcal://pnu-me.org/calendar.ics'),lnk('l','구글 달력에 넣기','https://calendar.google.com/calendar/r?cid='+encodeURIComponent('webcal://pnu-me.org/calendar.ics'),1),lnk('l','파일로 받기','calendar.ics'));C.appendChild(sub);
  C.appendChild(el('p','if-in','동문회 행사와 학부 일정, 기계 분야 학회와 전시회, 기술사 시험 일정을 한곳에 모았습니다. 날짜와 장소는 주최 쪽 사정으로 바뀔 수 있으니 가시기 전에 원문을 확인해 주세요.'));
  if(ADM)C.appendChild(calForm(ed));
  var n={};D.forEach(function(x){n[x.kind]=(n[x.kind]||0)+1});
  C.appendChild(chips([['','전체',D.length]].concat(KD.filter(function(k){return n[k]}).map(function(k){return [k,k,n[k],kc(k)]})),CF,function(v){CF=v;cal()}));
  var V=D.filter(function(x){return !CF||x.kind===CF});
  if(!V.length){C.appendChild(el('p','if-no','이 기간에 올라온 일정이 없습니다.'));return}
  var M={};V.forEach(function(x){var e=x.ends_on||x.starts_on,d=new Date(x.starts_on+'T00:00:00Z');for(var g=0;g<24;g++){var k=d.toISOString().slice(0,7);if(k>=a.slice(0,7))(M[k]=M[k]||[]).push(x);d=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1));if(d.toISOString().slice(0,10)>e)break}});
  Object.keys(M).sort().forEach(function(k){var y=+k.slice(0,4),m=+k.slice(5,7),box=el('section','if-mo'),mg=el('div','if-mg'),h=el('h3',null,m+'월'),gr=el('div','if-gr'),ls=el('div');h.appendChild(el('small',null,y+'년'));
    '일월화수목금토'.split('').forEach(function(w){gr.appendChild(el('i',null,w))});
    var f=new Date(Date.UTC(y,m-1,1)).getUTCDay(),dn=new Date(Date.UTC(y,m,0)).getUTCDate();for(var i=0;i<f;i++)gr.appendChild(el('span'));
    for(var d=1;d<=dn;d++){var ds=k+'-'+(d<10?'0':'')+d,c=el('span',null,d),hit=M[k].filter(function(x){return x.starts_on<=ds&&(x.ends_on||x.starts_on)>=ds})[0];if(hit){c.className=kc(hit.kind)+' e';c.title=hit.title}if(ds===T)c.classList.add('t');else if(ds<T)c.classList.add('p');gr.appendChild(c)}
    add(mg,h,gr);
    M[k].sort(function(p,q){return p.starts_on<q.starts_on?-1:p.starts_on>q.starts_on?1:0}).forEach(function(x){var e=x.ends_on&&x.ends_on!==x.starts_on?x.ends_on:null,past=(e||x.starts_on)<T,r=el('div','if-ev'+(past?' p':'')),dt=el('div','dt',md(x.starts_on)),bd=el('div'),h4=el('h4'),mt=el('div','mt'),lf=left(x.starts_on);
      if(e)dt.appendChild(el('small',null,'~ '+md(e)));
      if(https(x.url))h4.appendChild(lnk(null,x.title,x.url,!/^https:\/\/pnu-me\.org\//.test(x.url)));else h4.textContent=x.title;
      add(mt,el('em',kc(x.kind),x.kind),document.createTextNode([x.place,x.note].filter(Boolean).join(' · ')));add(bd,h4,mt);
      var dd=el('div','dd',past?'':lf===0?'오늘':lf>0&&lf<=60?'D-'+lf:'');
      if(ADM&&!x.ours)dd.appendChild(btn('txb','고치기',function(){cal(x).then(function(){var f=C.querySelector('.if-fm');if(f)f.scrollIntoView({behavior:'smooth',block:'start'})})}));
      if(ADM&&!x.ours)dd.appendChild(btn('txb d','지우기',async function(){if(!confirm('「'+x.title+'」 일정을 지울까요?'))return;var r2=await sb.from('cal_events').delete().eq('id',x.id);if(r2.error)alert(err(r2.error));else cal()}));
      add(r,dt,bd,dd);ls.appendChild(r)});
    add(box,mg,ls);C.appendChild(box)});
  var more=el('p','if-in');more.style.marginTop='18px';add(more,document.createTextNode('지난 동문회 행사의 사진과 기록은 '),lnk(null,'행사·갤러리','events.html'),document.createTextNode('에 있습니다. 빠진 일정이 있으면 사무국에 알려 주세요.'));more.querySelector('a').style.cssText='color:var(--pnu);font-weight:700;text-decoration:underline';C.appendChild(more);
}
function calForm(x){var D=el('details','if-fm');D.appendChild(el('summary',null,x?'운영자: 일정 고치기':'운영자: 일정 넣기'));if(x)D.open=true;
  var t=inp('text',x?x.title:'',100),a=inp('date',x?x.starts_on:day()),z=inp('date',x&&x.ends_on||''),k=sel(KD.slice(1),x?x.kind:'학회'),p=inp('text',x&&x.place||'',100),u=inp('url',x&&x.url||'',300),n=inp('text',x&&x.note||'',300),m=msg(),r1=el('div','c3'),r2=el('div','c2');u.placeholder='https://';
  var go=btn('btn btn-brass',x?'고친 내용 저장':'넣기',async function(){if(t.value.trim().length<2||!a.value){say(m,'제목과 시작일을 적어 주세요.');return}if(z.value&&z.value<a.value){say(m,'끝나는 날이 시작일보다 앞섭니다.');return}if(u.value.trim()&&!https(u.value.trim())){say(m,'주소는 https:// 로 시작해야 합니다.');return}
    go.disabled=true;var row={title:t.value.trim(),starts_on:a.value,ends_on:z.value||null,kind:k.value,place:p.value.trim()||null,url:u.value.trim()||null,note:n.value.trim()||null},r=x?await sb.from('cal_events').update(row).eq('id',x.id):await sb.from('cal_events').insert(row);go.disabled=false;if(r.error){say(m,err(r.error));return}cal()});
  add(r1,fld('시작일',a),fld('끝나는 날',z,'하루짜리면 비워 둡니다.'),fld('분류',k));add(r2,fld('장소',p),fld('원문 주소',u));
  add(D,fld('제목',t),r1,r2,fld('메모',n,'동문회 행사는 행사·갤러리에 올리면 달력에 함께 나옵니다.'),add(el('div','ca'),go,x&&btn('txb','그만두기',function(){cal()})),m);return D}

/* ---------- 지원사업·과제 공고 ---------- */
var GF=['연구개발','사업화·수출','인력·교육','시설·장비','창업','기타'],GC='';
async function grants(ed){
  G.classList.add('cmy');var D;try{D=ADM?(await sb.from('grants').select('*').order('apply_until',{ascending:true,nullsFirst:false})).data||[]:await pub('grants?select=*&order=apply_until.asc.nullslast')}catch(e){G.textContent='';G.appendChild(el('p','if-no','공고를 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.'));return}
  G.textContent='';var T=day(),H=D.filter(function(x){return x.status==='hidden'});D=D.filter(function(x){return x.status!=='hidden'});
  G.appendChild(el('p','if-in','기계·제조·연구개발 분야에서 동문 회사와 연구실이 볼 만한 정부·기관 공고를 운영자가 골라 싣습니다. 마감이 가까운 것부터 보이고, 마감이 지나면 내려갑니다. 신청 자격과 서류는 반드시 원문에서 확인해 주세요.'));
  if(ADM)G.appendChild(grantForm(ed));
  if(ADM&&H.length){var hd=el('details','if-fm'),hg=el('div','if-gg');hd.open=true;hd.appendChild(el('summary',null,'운영자: 확인을 기다리는 공고 '+H.length+'건 (올리기 전에는 다른 분께 보이지 않습니다)'));H.forEach(function(x){hg.appendChild(card(x,T))});hd.appendChild(hg);G.appendChild(hd)}
  var O=D.filter(function(x){return !x.apply_until||x.apply_until>=T}),X=D.filter(function(x){return x.apply_until&&x.apply_until<T}),n={};O.forEach(function(x){n[x.field]=(n[x.field]||0)+1});if(GC&&!n[GC])GC='';
  if(!O.length)G.appendChild(el('p','if-no','지금 접수 중인 공고가 없습니다. 새 공고가 나오면 여기에 올립니다.'));
  else{G.appendChild(chips([['','전체',O.length]].concat(GF.filter(function(k){return n[k]}).map(function(k){return [k,k,n[k]]})),GC,function(v){GC=v;grants()}));
    var g=el('div','if-gg');O.filter(function(x){return !GC||x.field===GC}).forEach(function(x){g.appendChild(card(x,T))});G.appendChild(g)}
  if(ADM&&X.length){var d=el('details','if-fm'),g2=el('div','if-gg');d.appendChild(el('summary',null,'운영자: 마감이 지난 공고 '+X.length+'건 (다른 분께는 보이지 않습니다)'));X.forEach(function(x){g2.appendChild(card(x,T))});d.appendChild(g2);d.style.marginTop='26px';G.appendChild(d)}
}
function card(x,T){var c=el('article','if-g'+(x.apply_until&&x.apply_until<T?' end':'')),tp=el('div','tp'),ft=el('div','ft');tp.appendChild(el('em',null,x.field));if(x.region)tp.appendChild(el('span','ag',x.region));
  if(x.apply_until){var n=left(x.apply_until),b=el('b',n>=0&&n<=7?'h':null,n<0?'마감':n===0?'오늘 마감':'D-'+n);tp.appendChild(b)}else{var nb=el('b',null,'기간 확인');nb.style.fontSize='15px';tp.appendChild(nb)}
  add(c,tp,el('h4',null,x.title),x.agency&&el('div','ag',x.agency),el('div','pr',x.apply_until?'접수 '+(x.apply_from?ymd(x.apply_from)+' ':'')+'~ '+ymd(x.apply_until)+' ('+wd(x.apply_until)+')':'접수 기간은 사업마다 다릅니다. 원문에서 확인해 주세요.'),x.summary&&el('p',null,x.summary));
  if(https(x.url))ft.appendChild(lnk(null,'공고 원문 보기'+(x.source?' ('+x.source+')':''),x.url,1));
  if(ADM&&x.status==='hidden')ft.appendChild(btn('btn btn-brass btn-sm','올리기',async function(){var r=await sb.from('grants').update({status:'published'}).eq('id',x.id);if(r.error)alert(err(r.error));else grants()}));
  if(ADM)ft.appendChild(btn('txb','고치기',function(){grants(x).then(function(){var f=G.querySelector('.if-fm');if(f)f.scrollIntoView({behavior:'smooth',block:'start'})})}));
  if(ADM)ft.appendChild(btn('txb d','지우기',async function(){if(!confirm('「'+x.title+'」 공고를 지울까요?'))return;var r=await sb.from('grants').delete().eq('id',x.id);if(r.error)alert(err(r.error));else grants()}));
  c.appendChild(ft);return c}
function grantForm(x){var D=el('details','if-fm');D.appendChild(el('summary',null,x?'운영자: 공고 고치기':'운영자: 공고 넣기'));if(x)D.open=true;
  var t=inp('text',x?x.title:'',200),ag=inp('text',x&&x.agency||'',80),f=sel(GF,x?x.field:'연구개발'),rg=inp('text',x&&x.region||'',30),a=inp('date',x&&x.apply_from||''),z=inp('date',x&&x.apply_until||''),u=inp('url',x?x.url:'',400),so=inp('text',x&&x.source||'',60),sm=inp('area',x&&x.summary||'',400),m=msg(),r1=el('div','c3'),r2=el('div','c3');u.placeholder='https://';rg.placeholder='예) 전국, 부산';so.placeholder='예) 기업마당';
  var go=btn('btn btn-brass',x?'고친 내용 저장':'넣기',async function(){if(t.value.trim().length<4){say(m,'공고 이름을 적어 주세요.');return}if(!https(u.value.trim())){say(m,'원문 주소(https://)를 적어 주세요.');return}if(a.value&&z.value&&z.value<a.value){say(m,'마감일이 시작일보다 앞섭니다.');return}
    go.disabled=true;var row={title:t.value.trim(),agency:ag.value.trim()||null,field:f.value,region:rg.value.trim()||null,apply_from:a.value||null,apply_until:z.value||null,url:u.value.trim(),source:so.value.trim()||null,summary:sm.value.trim()||null},r=x?await sb.from('grants').update(row).eq('id',x.id):await sb.from('grants').insert(row);go.disabled=false;if(r.error){say(m,err(r.error));return}grants()});
  add(r1,fld('주관 기관',ag),fld('분야',f),fld('지역',rg));add(r2,fld('접수 시작',a),fld('접수 마감',z,'상시 접수면 비워 둡니다.'),fld('출처',so));
  add(D,fld('공고 이름',t),r1,r2,fld('원문 주소',u),fld('우리 말로 쓴 한두 줄 소개',sm,'공고문을 그대로 옮기지 말고 누가 무엇을 받을 수 있는지만 적습니다.'),add(el('div','ca'),go,x&&btn('txb','그만두기',function(){grants()})),m);
  // 뉴스 후보함에서 넘어온 공고는 칸을 미리 채워 연다
  if(!x)try{var pre=JSON.parse(sessionStorage.getItem('pnume_grant')||'null');if(pre){sessionStorage.removeItem('pnume_grant');t.value=pre.t||'';u.value=pre.u||'';so.value=pre.s||'';sm.value=pre.m||'';D.open=true;say(m,'후보함에서 가져왔습니다. 분야와 접수 기간을 넣고 [넣기]를 눌러 주세요.',1);setTimeout(function(){D.scrollIntoView({behavior:'smooth',block:'start'})},300)}}catch(e){}
  return D}

/* ---------- 통합 검색 ---------- */
function mark(node,text,words){var low=text.toLowerCase(),i=0;while(i<text.length){var at=-1,len=0;words.forEach(function(w){var p=low.indexOf(w,i);if(p>=0&&(at<0||p<at)){at=p;len=w.length}});if(at<0){node.appendChild(document.createTextNode(text.slice(i)));break}
    if(at>i)node.appendChild(document.createTextNode(text.slice(i,at)));node.appendChild(el('mark',null,text.slice(at,at+len)));i=at+len}return node}
function search(){
  S.classList.add('cmy');var f=el('form','if-sf'),i=inp('search',new URLSearchParams(location.search).get('q')||'',60),go=el('button','btn btn-brass','찾기'),note=el('p','if-sn'),out=el('div');go.type='submit';i.placeholder='찾을 말을 적어 주세요. 예) 장학, 로봇, 정기총회';i.setAttribute('aria-label','검색어');
  if(OK)note.textContent='공지와 소식, 행사, 달력, 공고, 자료실에 더해 회원 마당과 기계관 자료까지 함께 찾습니다.';
  else{add(note,document.createTextNode('공지와 소식, 행사, 달력, 공고, 자료실에서 찾습니다. 승인 회원은 '),lnk(null,'로그인','login.html'),document.createTextNode('하면 동문 명부와 회원 게시판, 기계관 자료까지 함께 찾습니다.'))}
  add(f,i,go);add(S,f,note,out);
  async function run(push){var v=i.value.trim();out.textContent='';if(v.length<2){if(v)out.appendChild(el('p','if-no','두 글자 이상 적어 주세요.'));return}
    if(push)try{history.replaceState(null,'','search.html?q='+encodeURIComponent(v))}catch(e){}
    out.appendChild(el('p','if-no','찾는 중입니다.'));var D;
    try{if(sb&&ME){var r=await sb.rpc('site_search',{p_q:v});if(r.error)throw r.error;D=r.data}else D=await pub('rpc/site_search',{p_q:v})}catch(e){out.textContent='';out.appendChild(el('p','if-no','찾지 못했습니다. 잠시 뒤 다시 해 주세요.'));return}
    out.textContent='';if(!D.length){out.appendChild(el('p','if-no','「'+v+'」(으)로 찾은 것이 없습니다. 낱말을 줄이거나 다른 말로 찾아보세요.'));return}
    var W=v.toLowerCase().split(/\s+/).filter(Boolean),GK=[],GM={};D.forEach(function(x){if(!GM[x.kind]){GM[x.kind]=[];GK.push(x.kind)}GM[x.kind].push(x)});
    out.appendChild(el('p','if-sn','모두 '+D.length+'건을 찾았습니다.'));
    GK.forEach(function(k){var s=el('section','if-sk'),h=el('h3',null,k);h.appendChild(el('small',null,GM[k].length+'건'+(GM[k][0].members?' · 회원 전용':'')));s.appendChild(h);
      GM[k].forEach(function(x){var a=el('a','if-r');a.href=/^[a-z]+\.html/.test(x.url)?x.url:'index.html';add(a,mark(el('b'),x.title||'',W),x.snippet&&mark(el('span'),x.snippet,W),x.d&&el('i',null,ymd(x.d)));s.appendChild(a)});out.appendChild(s)})}
  f.onsubmit=function(e){e.preventDefault();run(1)};if(i.value)run();else i.focus();
}

/* ---------- 뉴스 후보함 (운영자) ---------- */
async function leads(){
  L.classList.add('cmy');if(!ADM){L.hidden=true;return}
  var r=await sb.from('news_leads').select('*').eq('status','new').order('created_at',{ascending:false}).limit(60);L.textContent='';
  add(L,el('h3',null,'뉴스 후보함'),el('p','if-in','보도자료와 기사 가운데 실을 만한 것을 모아 둔 곳입니다. 접수 기간이 있는 과제와 지원사업은 [공고로 넣기]로 정보 마당의 지원사업 공고에 올리고, 부처 소식과 산업 동향은 [소식으로 쓰기]로 넘겨 우리 말로 짧게 정리합니다. 이 글은 정보 마당의 산업·정책 소식에 실리고, 학부나 동문 이야기일 때만 학부·동문 뉴스에 실립니다. 기사 본문과 사진은 옮겨 싣지 않고 원문 주소를 답니다.'));
  var D=el('details','if-fm');D.appendChild(el('summary',null,'후보 직접 넣기'));var t=inp('text','',200),u=inp('url','',400),so=inp('text','',60),sm=inp('area','',600),m=msg(),w=el('div','c2');u.placeholder='https://';so.placeholder='예) 산업통상자원부 보도자료';
  var go=btn('btn btn-brass','넣기',async function(){if(t.value.trim().length<4||!/^https?:\/\/\S+$/.test(u.value.trim())){say(m,'제목과 원문 주소를 적어 주세요.');return}go.disabled=true;var q2=await sb.from('news_leads').insert({title:t.value.trim(),url:u.value.trim(),source:so.value.trim()||null,summary:sm.value.trim()||null});go.disabled=false;if(q2.error){say(m,err(q2.error));return}leads()});
  add(w,fld('원문 주소',u),fld('출처',so));add(D,fld('제목',t),w,fld('메모',sm),go,m);L.appendChild(D);
  if(r.error){L.appendChild(el('p','if-no','후보를 불러오지 못했습니다.'));return}
  if(!r.data.length){L.appendChild(el('p','if-no','새로 들어온 후보가 없습니다.'));return}
  r.data.forEach(function(x){var row=el('div','if-ld'),a=el('div'),ca=el('div','ca');
    add(a,el('b',null,x.title),x.summary&&el('p',null,x.summary),el('i',null,[x.source,x.terms,ymd(x.found_on)].filter(Boolean).join(' · ')));
    async function set(s){var q2=await sb.from('news_leads').update({status:s}).eq('id',x.id);if(q2.error)alert(err(q2.error));return !q2.error}
    add(ca,lnk('txb','원문 열기',x.url,1),btn('btn btn-line btn-sm','공고로 넣기',async function(){try{sessionStorage.setItem('pnume_grant',JSON.stringify({t:x.title,u:/^https:/.test(x.url)?x.url:'',s:x.source||'',m:x.summary||''}))}catch(e){}if(await set('used'))location.href='info.html#grants'}),btn('btn btn-brass btn-sm','소식으로 쓰기',async function(){var raw=document.getElementById('aiRaw'),cat=document.getElementById('aiCat');if(!raw)return;
        raw.value='[제목] '+x.title+(x.summary?'\n[내용] '+x.summary:'')+(x.source?'\n[출처] '+x.source:'')+'\n[원문] '+x.url;if(cat)cat.value=/학부|부산대|동문/.test((x.source||'')+' '+x.title)?'news':'policy';if(await set('used')){row.remove();raw.scrollIntoView({behavior:'smooth',block:'center'});raw.focus()}}),
      btn('txb','넘기기',async function(){if(await set('skipped'))row.remove()}),
      btn('txb d','지우기',async function(){if(!confirm('이 후보를 지울까요?'))return;var q2=await sb.from('news_leads').delete().eq('id',x.id);if(q2.error)alert(err(q2.error));else row.remove()}));
    add(row,a,ca);L.appendChild(row)});
}

/* ---------- 산업·정책 소식 ---------- */
// 정부 부처 보도자료와 산업 동향. 학부 소식이 아니므로 공지·동문소식이 아니라 정보 마당에 둔다
async function policy(){var D;
  try{D=await pub('posts?category=eq.policy&status=eq.published&select=id,title,body,author,author_tag,source,pinned,published_at,image_url,cover,link_url&order=pinned.desc,published_at.desc,created_at.desc&limit=120')}catch(e){PO.textContent='';PO.appendChild(el('p','bno','소식을 불러오지 못했습니다. 잠시 뒤 새로 고쳐 주세요.'));return}
  PO.textContent='';if(!D.length){PO.appendChild(el('p','bno','아직 올라온 소식이 없습니다.'));return}
  D.forEach(function(p){p.date=p.published_at;p.kind='post';p.label=/^(정책|지원사업|산업 동향|기술 동향)$/.test(p.author_tag||'')?p.author_tag:'산업·정책';p.meta=[p.source];p.page='info.html';p.hash='policy';
    PO.appendChild(BOARD.card(p,{extra:ADM?function(b){var w=el('div','adm'),m=el('span');m.setAttribute('role','status');
      add(w,el('span',null,'운영자'),m);b.appendChild(w);BOARD.manage(sb,p,w,m)}:null}))});
  if(window.TALK&&TALK.scan)TALK.scan(PO)}

who().then(function(){if(C)cal();if(G)grants();if(S)search();if(L)leads();if(PO)policy()});
})();
