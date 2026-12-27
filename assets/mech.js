// 통합기계관(회원 전용). 이 파일은 누구나 열 수 있으므로 회원 자료나 주소를 적지 않습니다.
// 로그인하지 않았거나 승인 전이면 자료를 요청하지 않습니다. 서버도 승인 회원에게만 답합니다.
(function(){
var U='https://uzfocbhtydbxtsginzkb.supabase.co',K='sb_publishable_O-jpvLawus2oC2YAvEy1Mw_4C_wAjet',H=document.querySelector('[data-mech]');if(!H)return;
var sb=null,ME=null,ADM=false,M2=null,M3=null,D={eq:[],nt:[],wk:[],mt:[],av:[],cs:[],st:{},ct:[]},F={},CUR='';
var RG=['서울','경기·인천','부산','울산·경남','대구·경북','대전·충청','광주·전라','강원·제주','해외'];
var CAT=['가공','측정','시험','해석·소프트웨어','기타'],MODE=['대여','위탁 가공','시험 대행','견학'];
var STG=['설계','제작·가공','조립·시공','시험·검증','운전·정비','관리·소통'];
var IND=['자동차·모빌리티','조선·해양','에너지·발전','기계·설비','로봇·자동화','반도체·전자','소재·부품','항공·우주·방산','의료기기·바이오','IT·AI','건설·플랜트','교육·연구','공공기관','기타'];
var THM=['조선·해양','자동차·철도','항공·우주·방산','에너지·발전','건설·플랜트','기계·로봇','반도체·전자','의료·바이오','생활·기타'];
var SD=['서울','부산','대구','인천','광주','대전','울산','세종','경기','강원','충북','충남','전북','전남','경북','경남','제주','해외'];
var ROOM={equipment:['장비 품앗이','동문 회사의 가공·측정·시험 장비를 서로 빌리고 맡깁니다.','영국 대학들이 연구 장비를 한곳에서 찾게 모은 equipment.data(2013)'],
  notes:['현장 노트','현장에서 겪은 문제와 배운 점을 정해진 틀로 남깁니다.','일본 JST 실패지식 데이터베이스(2003), 미국 NASA 교훈 시스템'],
  works:['우리가 만든 것들','동문이 참여한 기계, 설비, 제품을 연대와 지역으로 모읍니다.','미국기계학회(ASME)의 기계공학 기념물 제도(1971)'],
  mentor:['선배 상담','진로와 기술, 창업을 두고 선배와 이야기합니다.','미국 조지아텍 동문회 Mentor Jackets, 링크드인 동문 도구(2011)'],
  consult:['기술 상담','막힌 기술 문제를 자문 동문 두세 분께 함께 묻습니다.','미국 MIT Venture Mentoring Service(2000)']};
var TF=['설계·해석','재료·소재','열·유체','가공·제조','계측·제어','로봇·자동화','품질·신뢰성','설비·플랜트','전기·전자','특허·인증','기타'],CB='consult-media';
var TOP=['진로·취업','이직·경력 전환','기술·전공','대학원·유학','창업','해외 근무'];

function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(c,x,f){var b=el('button',c,x);b.type='button';b.onclick=f;return b}
function lnk(c,x,h){var a=el('a',c,x);a.href=h;return a}
function add(p){for(var i=1;i<arguments.length;i++)if(arguments[i])p.appendChild(arguments[i]);return p}
function inp(type,v,max,ph){var n=type==='area'?el('textarea'):el('input');if(type!=='area')n.type=type;if(max)n.maxLength=max;if(v!=null)n.value=v;if(ph)n.placeholder=ph;return n}
function sel(o,v,first){var n=el('select');if(first!=null){var z=el('option',null,first);z.value='';n.appendChild(z)}o.forEach(function(x){var q=el('option',null,x);q.value=x;n.appendChild(q)});n.value=v||(first!=null?'':o[0]);return n}
function fld(l,n,hint){var L=el('label','cf');add(L,el('span',null,l),n,hint&&el('small',null,hint));return L}
function chk(t,on){var L=el('label','ck'),i=el('input');i.type='checkbox';i.checked=!!on;add(L,i,el('span',null,t));L.i=i;return L}
function say(m,t,ok){m.textContent=t;m.className='cm'+(ok?' ok':'')}
function err(e){return (e&&e.message)||'처리하지 못했습니다. 잠시 뒤 다시 시도해 주세요.'}
function val(n){return n.value.trim()||null}
function pic(path,alt){var i=el('img','ph');i.setAttribute('data-mm',path);i.alt=alt;i.loading='lazy';return i}
function signed(){try{return Object.keys(localStorage).some(function(k){return /^sb-.*-auth-token$/.test(k)})}catch(e){return false}}
function lib(){return window.supabase?Promise.resolve():new Promise(function(r,j){var x=document.createElement('script');x.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';x.onload=r;x.onerror=j;document.head.appendChild(x)})}

/* ---------- 문 앞 ---------- */
function gate(title,text,label){H.textContent='';var g=el('div','mh-g'),c=el('div','ca');
  add(c,lnk('btn btn-brass',label||'로그인','login.html'),label?null:lnk('btn btn-line','가입 안내','join.html'));
  add(g,el('h2',null,title),el('p',null,text),c);H.appendChild(g);
  var l=el('ul','mh-r');add(l,room('동문기업 인증','기술력이 검증된 동문기업에 드리는 명판과 인증 기업을 봅니다.'));Object.keys(ROOM).forEach(function(k){l.appendChild(room(ROOM[k][0],ROOM[k][1]))});add(l,room('교수·연구실','모교 기계공학부의 교수님과 연구실을 전공과 분야로 찾습니다.'),room('협력 찾기','기업은 풀고 싶은 문제를, 교수님은 함께할 사업을 올립니다.'));H.appendChild(l)}
function room(n,t){return add(el('li'),el('b',null,n),el('span',null,t))}

/* ---------- 동문기업 인증 ---------- */
// 표에는 인증된 기업과 시안만 보이고, 준비 중인 기업은 운영자에게만 보인다(서버가 가른다)
var CN=null,CX=null;
function no4(n){return String(n).padStart(4,'0')}
function ymd(d){var p=d.split('-');return +p[0]+'년 '+ +p[1]+'월 '+ +p[2]+'일'}
function certs(){
  CX.textContent='';var L=D.ct,c=L.filter(function(x){return x.no===CN})[0]||L.filter(function(x){return x.status==='certified'})[0]||L[0];
  var w=el('div','mh-p'),r=el('div'),fb=el('div');CX.appendChild(w);CX.appendChild(fb);
  if(c){CN=c.no;var v=el('div','pv'),k=el('canvas');v.appendChild(k);w.appendChild(v);CERT.draw(k,c).catch(function(){v.textContent='';v.appendChild(el('p','no','명판을 그리지 못했습니다. 새로 고쳐 주세요.'))})}
  add(r,el('h2',null,'동문기업 인증'),el('p',null,'기술력이 검증된 동문기업에 드리는 명판입니다. 마이크로미터의 눈금은 인증번호를 100으로 나눈 값입니다.'));
  if(c&&c.status==='certified')add(r,para('기술 근거',(c.basis_kinds&&c.basis_kinds.length?c.basis_kinds.join(', ')+'\n':'')+c.basis),para('인증일',ymd(c.cert_on)));
  else add(r,el('p','nt',c?'지금 보시는 명판은 시안입니다. '+c.company+'도 아직 인증받은 것이 아닙니다. 인증 기준과 심사 절차를 정한 뒤 시작합니다.':'인증 기준과 심사 절차를 정한 뒤 시작합니다.'));
  if(L.length>1){var s=el('div','mh-s');s.setAttribute('role','group');s.setAttribute('aria-label','기업 고르기');L.forEach(function(x){var b=btn('',no4(x.no)+' '+x.company+(x.status==='certified'?'':x.status==='ended'?' (끝남)':x.sample?' (시안)':' (준비 중)'),function(){CN=x.no;certs()});b.setAttribute('aria-pressed',String(x===c));s.appendChild(b)});r.appendChild(s)}
  if(ADM){var a=el('div','ca'),m=el('p','cm');m.setAttribute('role','status');todo(L).forEach(function(t){r.appendChild(el('p','nt',t))});
    add(a,btn('btn btn-brass','기업 등록',function(){certForm(fb,null)}),c&&btn('btn btn-line','고치기',function(){certForm(fb,c)}),c&&btn('btn btn-line','그림으로 저장',function(){w.querySelector('canvas').toBlob(function(b){var z=el('a');z.href=URL.createObjectURL(b);z.download='동문기업 인증 명판 '+no4(c.no)+(c.status==='certified'?'':' 시안')+'.png';z.click();setTimeout(function(){URL.revokeObjectURL(z.href)},5000);say(m,'저장했습니다.',1)},'image/png')}));add(r,a,m)}
  w.appendChild(r)}
// 운영자가 챙길 것: 빠진 근거 종류, 곧 끝나는 확인서
function todo(L){var o=[],now=Date.now();L.forEach(function(x){if(x.status!=='certified')return;
  if(!x.basis_kinds||!x.basis_kinds.length)o.push(no4(x.no)+' '+x.company+': 기술 근거의 종류가 비어 있습니다. 고치기에서 골라 주세요.');
  if(x.basis_until){var d=Math.ceil((new Date(x.basis_until+'T23:59:59+09:00')-now)/864e5);if(d<60)o.push(no4(x.no)+' '+x.company+': 기술 근거의 유효기간이 '+ymd(x.basis_until)+(d<0?'에 끝났습니다.':'에 끝납니다.')+' 새 확인서를 받아 주세요.')}});return o}
var BK=['등록 특허·실용신안','기업부설연구소·연구개발전담부서','벤처기업','이노비즈','신기술·신제품 인증','정부 연구개발 과제'];
var CTS={preparing:'준비 중 (운영자만 봄)',certified:'인증 (승인 회원이 봄)',ended:'끝남 (운영자만 봄)'};
function certForm(fb,x){
  var co=inp('text',x&&x.company,30),rp=inp('text',x&&x.rep,20),ch=inp('text',x&&x.cohort,4,'예: 99학번'),fd=inp('text',x&&x.field,24,'예: 정밀 금형'),bs=inp('area',x&&x.basis,200,'예: 특허 등록번호, 연구소 인정번호'),un=inp('date',x&&x.basis_until),ks=el('div','c2'),kf=el('fieldset','kf'),kc=BK.map(function(k){var q=chk(k,x&&x.basis_kinds&&x.basis_kinds.indexOf(k)>=0);ks.appendChild(q);return q}),rv=inp('date',x&&x.reviewed_on),on=inp('date',x&&x.cert_on),ss=el('select');
  Object.keys(CTS).forEach(function(k){var o=el('option',null,CTS[k]);o.value=k;ss.appendChild(o)});ss.value=x?x.status:'preparing';add(kf,el('legend',null,'기술 근거의 종류'),ks,el('small',null,'서류로 확인한 것을 모두 골라 주세요.'));
  box(fb,x?no4(x.no)+' '+x.company+' 고치기':'인증 기업 등록',[el('p','me',x?'인증번호는 바꿀 수 없습니다.':'인증번호는 1번부터 차례로 붙습니다.'),two(fld('회사 이름',co),fld('분야',fd)),two(fld('대표 동문 성명',rp,'본인의 동의를 받고 적어 주세요.'),fld('학번',ch)),kf,fld('번호와 이름',bs,'확인한 서류의 번호나 이름을 적어 주세요. 인증하면 회원에게 보입니다.'),two(fld('확인서 유효기간 (선택)',un,'여러 개면 가장 먼저 끝나는 날. 60일 전부터 이 화면에서 알려 드립니다.'),fld('심사를 마친 날',rv)),two(fld('인증일',on),fld('상태',ss)),el('p','me','내가 대표이거나 다니는 회사는 다른 운영자가 심사하고 등록하는 것이 좋습니다.')],'저장',async function(s,m){
    var h=ch.value.trim().replace(/^(\d{2})$/,'$1학번'),row={company:co.value.trim(),rep:rp.value.trim(),cohort:h,field:fd.value.trim(),basis:val(bs),basis_kinds:BK.filter(function(k,i){return kc[i].i.checked}),basis_until:un.value||null,reviewed_on:rv.value||null,cert_on:on.value||null,status:ss.value};
    if(!row.company||!row.rep||!row.field)return say(m,'회사 이름, 분야, 대표 동문을 적어 주세요.');
    if(!/^\d{2}학번$/.test(h))return say(m,'학번은 99학번처럼 두 자리로 적어 주세요.');
    if(!row.basis_kinds.length)row.basis_kinds=null;
    if(row.status==='certified'&&!(row.basis_kinds&&row.basis&&row.reviewed_on&&row.cert_on))return say(m,'인증하려면 기술 근거의 종류, 번호와 이름, 심사를 마친 날, 인증일이 모두 있어야 합니다.');
    if(row.status==='certified'&&row.cert_on<row.reviewed_on)return say(m,'인증일은 심사를 마친 날과 같거나 그 뒤여야 합니다.');
    s.disabled=true;var r=x?await sb.from('certs').update(row).eq('id',x.id).select('no'):await sb.from('certs').insert(row).select('no');
    if(r.error||!r.data.length){s.disabled=false;return say(m,r.error?(/certs_company_once/.test(err(r.error))?'이미 등록된 회사입니다. 목록에서 골라 고쳐 주세요.':err(r.error)):'저장하지 못했습니다.')}
    CN=r.data[0].no;var q=await sb.from('certs').select('*').order('no');if(q.error){s.disabled=false;return say(m,err(q.error))}D.ct=q.data;certs();var n=CX.querySelector('.cm');if(n)say(n,'저장했습니다.',1)})}

/* ---------- 틀 ---------- */
var BODY,TABS;
function shell(){
  H.textContent='';CX=el('section','mh-ct');H.appendChild(CX);certs();
  TABS=el('div','mh-t');TABS.setAttribute('role','group');TABS.setAttribute('aria-label','방 고르기');BODY=el('div','mh-b');add(H,TABS,BODY);
}
function waiting(){return D.nt.concat(D.wk).filter(function(x){return x.status==='review'})}
function applied(){return D.av.filter(function(x){return x.status==='applied'})}
function tabs(){TABS.textContent='';M3.keys().concat(Object.keys(ROOM),M2.keys(),ADM?['review']:[]).forEach(function(k){var n=M3.ROOM[k]?M3.count(k):M2.ROOM[k]?M2.count(k):k==='review'?waiting().length+applied().length:k==='consult'?D.cs.filter(function(x){return x.role==='waiting'||fresh(x)}).length:0,b=btn('',(k==='review'?'검토 대기':(ROOM[k]||M3.ROOM[k]||M2.ROOM[k])[0])+(n?' '+n:''),function(){go(k)});b.setAttribute('aria-pressed',String(k===CUR));TABS.appendChild(b)})}
function go(k){CUR=k;history.replaceState(null,'','#'+k);tabs();if(M3.ROOM[k])return M3.draw(k);if(M2.ROOM[k])return M2.draw(k);({equipment:eqRoom,notes:ntRoom,works:wkRoom,mentor:mtRoom,consult:csRoom,review:rvRoom})[k]()}
async function load(){var r=await Promise.all([sb.rpc('equipment_list'),sb.rpc('field_notes_list'),sb.rpc('works_list'),sb.rpc('mentor_list'),sb.rpc('advisor_list'),sb.rpc('consult_list'),sb.rpc('consult_state'),sb.from('certs').select('*').order('no')]);r.forEach(function(x){if(x.error)throw x.error});D={eq:r[0].data||[],nt:r[1].data||[],wk:r[2].data||[],mt:r[3].data||[],av:r[4].data||[],cs:r[5].data||[],st:r[6].data||{},ct:r[7].data||[]}}
async function again(){await load();go(CUR)}
function head(k,label,f){BODY.textContent='';var h=el('div','mh-h'),l=el('div'),fb=el('div');add(l,el('h2',null,ROOM[k][0]),el('p',null,ROOM[k][1]));add(h,l,btn('btn btn-brass',label,function(){f(fb)}));add(BODY,h,fb);return fb}
function foot(k){BODY.appendChild(el('p','src','어디서 배웠나: '+ROOM[k][2]))}
function filt(key,defs,draw){F[key]=F[key]||{};var w=el('div','mh-f');defs.forEach(function(d){var s=sel(d[1],F[key][d[0]],d[2]);s.setAttribute('aria-label',d[2]);s.onchange=function(){F[key][d[0]]=s.value;draw()};w.appendChild(s)});return w}
function none(t){return el('p','no',t)}
function st(x){return x.status==='review'?el('span','tag w','검토 중'):x.status==='returned'?el('span','tag r','돌려받음'):x.status==='paused'?el('span','tag w','쉬는 중'):null}
function para(l,t){if(!t)return null;var d=el('div','pa');add(d,el('b',null,l),el('p',null,t));return d}
function own(x,table,edit,img){var c=el('div','ow');if(x.mine)c.appendChild(btn('txb','고치기',edit));if(x.mine||ADM)c.appendChild(btn('txb d','지우기',async function(){if(!confirm('「'+x.title+'」을(를) 지울까요? 되돌릴 수 없습니다.'))return;var r=await sb.from(table).delete().eq('id',x.id).select('id');if(r.error||!r.data.length){alert(r.error?err(r.error):'지우지 못했습니다.');return}if(img)await MM.drop(sb,img);again()}));return c.childNodes.length?c:null}
// 저장: 새 사진을 올리고, 저장에 실패하면 새 사진을, 성공하면 옛 사진을 지운다
async function save(table,x,row,file,col,s,m,done){s.disabled=true;say(m,'올리는 중입니다.',1);var up=null;
  try{if(file&&file.files[0]){up=await MM.put(sb,ME.id,await MM.shrink(file.files[0]));row[col]=up}
    var r=x?await sb.from(table).update(row).eq('id',x.id).select('id'):await sb.from(table).insert(row).select('id');if(r.error)throw r.error;if(!r.data.length)throw new Error('저장하지 못했습니다.');
    if(up&&x&&x[col])await MM.drop(sb,x[col]);await again();if(done){var n=el('p','cm ok',done);n.setAttribute('role','status');BODY.insertBefore(n,BODY.children[1])}}
  catch(e){if(up)await MM.drop(sb,up);s.disabled=false;say(m,/row-level|check constraint/.test(err(e))?'적은 내용을 다시 확인해 주세요.':err(e))}}
function box(fb,title,parts,ok,run){fb.textContent='';var b=el('div','bx'),m=el('p','cm'),a=el('div','ca'),s=btn('btn btn-brass',ok,function(){run(s,m)});m.setAttribute('role','status');add(a,s,btn('btn btn-line','닫기',function(){fb.textContent=''}));b.appendChild(el('h3',null,title));parts.forEach(function(p){if(p)b.appendChild(p)});add(b,a,m);fb.appendChild(b);b.scrollIntoView({block:'nearest',behavior:'smooth'})}
function two(){var w=el('div','c2');[].forEach.call(arguments,function(n){w.appendChild(n)});return w}
function photo(x,col){var f=inp('file');f.accept='image/*';f.L=fld(x&&x[col]?'사진 바꾸기 (선택)':'사진 1장 (선택)',f,'직접 찍었거나 써도 된다고 허락받은 사진만 올려 주세요.');return f}

/* ---------- 2단계: 장비 품앗이 ---------- */
function eqRoom(){
  var fb=head('equipment','내 장비 올리기',function(h){eqForm(h)}),L=el('div','mh-c');
  if(D.eq.length)BODY.appendChild(filt('eq',[['c',CAT,'모든 분류'],['r',RG,'모든 지역'],['m',MODE,'모든 방식']],draw));add(BODY,L);foot('equipment');draw();
  function draw(){var f=F.eq||{};L.textContent='';var a=D.eq.filter(function(x){return (!f.c||x.category===f.c)&&(!f.r||x.region===f.r)&&(!f.m||x.modes.indexOf(f.m)>-1)});
    if(!a.length)L.appendChild(none(D.eq.length?'조건에 맞는 장비가 없습니다. 조건을 줄여 보세요.':'아직 올라온 장비가 없습니다. 쓰지 않는 시간이 있는 장비를 먼저 올려 주세요.'));
    a.forEach(function(x){var c=el('article','cd'),t=el('div','tg');if(x.photo_path)c.appendChild(pic(x.photo_path,x.title+' 사진'));add(t,el('span','tag',x.category));x.modes.forEach(function(m){t.appendChild(el('span','tag b',m))});add(t,st(x));
      add(c,t,el('h3',null,x.title),x.spec&&el('p',null,x.spec),el('p','me',[x.org,x.region].filter(Boolean).join(' · ')),x.note&&el('p',null,x.note),el('p','me','올린 분: '+x.owner_name+(x.owner_cohort?' '+x.owner_cohort:'')));
      if(x.mine){var w=own(x,'equipment',function(){eqForm(fb,x)},x.photo_path);w.insertBefore(btn('txb',x.status==='open'?'잠시 쉬기':'다시 열기',async function(){var r=await sb.from('equipment').update({status:x.status==='open'?'paused':'open'}).eq('id',x.id);if(r.error)alert(err(r.error));again()}),w.firstChild);c.appendChild(w)}
      else{var h=el('div');add(c,x.status==='open'&&btn('btn btn-line','문의하기',function(){eqAsk(h,x)}),h,own(x,'equipment',null,x.photo_path))}
      L.appendChild(c)});MM.paint(sb,L)}
}
function eqAsk(h,x){var t=inp('area','',500,'예) 가로 300mm 시편의 평면도를 재고 싶습니다. 2월 첫 주에 가능할지요.'),ct=[ME.phone,ME.contact_email].filter(Boolean).join(', '),k=ct?chk('내 연락처('+ct+')도 알려 줍니다'):el('p','me','연락처를 함께 알리려면 마이페이지에 전화번호나 연락 이메일을 먼저 적어 주세요.');
  box(h,'문의하기',[fld('문의 내용',t),k,el('p','me','회원 마당의 인사함으로 전해집니다. 답도 인사함에서 보실 수 있습니다.')],'보내기',async function(s,m){if(t.value.trim().length<2){say(m,'문의 내용을 적어 주세요.');return}s.disabled=true;var r=await sb.rpc('ask_equipment',{p_equipment:x.id,p_message:t.value.trim(),p_share:!!(k.i&&k.i.checked)});if(r.error){s.disabled=false;say(m,err(r.error));return}
    h.textContent='';var d=el('p','cm ok','보냈습니다. ');d.setAttribute('role','status');d.appendChild(lnk('','인사함 열기','members.html#hi'));h.appendChild(d)})}
function eqForm(h,x){var o=x||{},t=inp('text',o.title,60,'예) 3차원 측정기'),c=sel(CAT,o.category),r=sel(RG,o.region||ME.region,'고르세요'),g=inp('text',x?o.org:ME.company,60),p=inp('text',o.spec,200,'예) 측정 범위 700×1000×600mm'),n=inp('area',o.note,500,'쓸 수 있는 시간, 비용, 준비할 것'),f=photo(o,'photo_path'),
  M=MODE.map(function(m){return chk(m,(o.modes||[]).indexOf(m)>-1)}),mw=el('fieldset','ckf'),a1=chk('회사 장비라면 회사의 허락을 받았습니다.',!!x),a2=chk('안전 교육, 사용료, 보험은 장비 주인의 규정을 따르며, 동문회는 당사자 사이의 일에 책임지지 않는다는 것을 알고 있습니다.',!!x);
  mw.appendChild(el('legend',null,'가능한 방식'));M.forEach(function(k){mw.appendChild(k)});
  box(h,x?'장비 고치기':'내 장비 올리기',[fld('장비 이름',t),two(fld('분류',c),fld('지역',r)),fld('회사나 기관 (선택)',g),fld('사양 (선택)',p),mw,fld('알려 둘 것 (선택)',n),f.L,a1,a2,el('p','me','성함과 학번(직함)이 승인 회원에게 함께 보입니다.')],x?'저장':'올리기',function(s,m){
    var md=MODE.filter(function(_,i){return M[i].i.checked});if(t.value.trim().length<2)return say(m,'장비 이름을 적어 주세요.');if(!r.value)return say(m,'지역을 골라 주세요.');if(!md.length)return say(m,'가능한 방식을 하나 이상 골라 주세요.');if(!a1.i.checked||!a2.i.checked)return say(m,'확인 사항 두 가지를 읽고 표시해 주세요.');
    var row={title:t.value.trim(),category:c.value,region:r.value,org:val(g),spec:val(p),modes:md,note:val(n)};if(!x)row.agreed=true;save('equipment',x,row,f,'photo_path',s,m,x?'고쳤습니다.':'올렸습니다.')})}

/* ---------- 3단계: 현장 노트 ---------- */
function who(x){return x.author_name?x.author_name+(x.author_cohort?' '+x.author_cohort:''):x.industry+' 분야 회원'}
function ntBody(x){var d=el('div','nb');add(d,para('상황',x.situation),para('원인',x.cause),para('배운 점',x.lesson),x.advice&&add(el('p','adv'),el('b',null,'다음에는 이렇게 '),document.createTextNode(x.advice)));return d}
function ntRoom(){
  var fb=head('notes','노트 쓰기',function(h){ntForm(h)}),L=el('div','mh-l'),V=D.nt.filter(function(x){return x.status==='published'||x.mine});
  if(V.length)BODY.appendChild(filt('nt',[['s',STG,'모든 단계'],['i',IND,'모든 산업']],draw));add(BODY,L);foot('notes');draw();
  function draw(){var f=F.nt||{};L.textContent='';var a=V.filter(function(x){return (!f.s||x.stage===f.s)&&(!f.i||x.industry===f.i)});
    if(!a.length)L.appendChild(none(V.length?'조건에 맞는 노트가 없습니다. 조건을 줄여 보세요.':'아직 게시된 노트가 없습니다. 오래된 이야기일수록 편하게 나눌 수 있습니다. 첫 노트를 남겨 주세요.'));
    a.forEach(function(x){var d=el('details','it'),s=el('summary'),t=el('div','tg');add(t,el('span','tag',x.stage),el('span','tag b',x.industry),el('span','tag b',x.era),st(x));add(s,t,el('h3',null,x.title),el('span','me',who(x)+(x.mine&&x.anonymous?' (이름을 숨긴 내 글)':'')+' · '+x.created_on.replace(/-/g,'. ')));
      add(d,s,x.status==='returned'&&el('p','ret','운영자의 말: '+x.review_note),ntBody(x),own(x,'field_notes',function(){ntForm(fb,x)}));L.appendChild(d)})}
}
function ntForm(h,x,pre){var o=x||pre||{},E=[];for(var y=Math.floor(new Date().getFullYear()/10)*10;y>=1960;y-=10)E.push(y+'년대');
  var t=inp('text',o.title,80,'예) 열팽창을 놓친 지그 설계'),s1=sel(STG,o.stage),i=sel(IND,o.industry||(IND.indexOf(ME.field)>-1?ME.field:'')||null,'고르세요'),e=sel(E,o.era),a=inp('area',o.situation,2000,'어떤 일을 하던 중이었고 무엇이 잘못되었는지'),c=inp('area',o.cause,2000),l=inp('area',o.lesson,2000),v=inp('text',o.advice,200,'예) 도면을 내기 전에 사용 온도부터 적는다'),n=chk('이름을 숨기고 올립니다. 검토하는 운영자에게만 이름이 보입니다.',o.anonymous);
  box(h,x?'노트 고치기':'노트 쓰기',[el('p','me','회사와 제품, 사람을 알아볼 수 있는 표현과 영업비밀은 빼 주세요. 누구를 탓하는 글이 아니라 다음 사람을 돕는 글입니다. 운영자가 살펴본 뒤 게시합니다.'),fld('제목',t),two(fld('단계',s1),fld('산업',i)),fld('있었던 때',e),fld('상황',a),fld('원인 (선택)',c),fld('배운 점',l),fld('다음에는 이렇게, 한 줄 (선택)',v),n],x?'다시 검토받기':'검토 요청하기',function(s,m){
    if(t.value.trim().length<2)return say(m,'제목을 적어 주세요.');if(!i.value)return say(m,'산업을 골라 주세요.');if(a.value.trim().length<10)return say(m,'상황을 열 자 이상 적어 주세요.');if(l.value.trim().length<5)return say(m,'배운 점을 다섯 자 이상 적어 주세요.');
    save('field_notes',x,{title:t.value.trim(),stage:s1.value,industry:i.value,era:e.value,situation:a.value.trim(),cause:val(c),lesson:l.value.trim(),advice:val(v),anonymous:n.i.checked},null,null,s,m,'검토를 요청했습니다. 운영자가 확인하면 게시됩니다.')})}

/* ---------- 4단계: 우리가 만든 것들 ---------- */
function yrs(x){return x.year_from+(x.year_to&&x.year_to!==x.year_from?'~'+x.year_to:'')}
function wkBody(x){var d=el('div','nb'),s=el('div','pa');if(x.image_path)d.appendChild(pic(x.image_path,x.title+' 사진'));add(d,para('무엇인가',x.summary),para('동문이 맡은 일',x.role_note),para('참여한 분',x.people));s.appendChild(el('b',null,'확인한 자료'));x.source_urls.forEach(function(u){if(!/^https?:\/\//.test(u))return;var a=lnk('',u.replace(/^https?:\/\/(www\.)?/,'').split('/')[0],u);a.title=u;a.target='_blank';a.rel='noopener noreferrer nofollow';var p=el('p');p.appendChild(a);s.appendChild(p)});d.appendChild(s);return d}
function wkItem(x,fb){var d=el('details','it'),s=el('summary'),t=el('div','tg');add(t,x.no&&el('span','tag n','제 '+x.no+' 호'),el('span','tag',x.theme),st(x));add(s,t,el('h3',null,x.title),el('span','me',[yrs(x),x.sido,x.place_name].filter(Boolean).join(' · ')));
  add(d,s,x.status==='returned'&&el('p','ret','운영자의 말: '+x.review_note),wkBody(x),fb&&own(x,'works',function(){wkForm(fb,x)},x.image_path));d.addEventListener('toggle',function(){if(d.open)MM.paint(sb,d)});return d}
function wkRoom(){
  var fb=head('works','제보하기',function(h){wkForm(h)}),L=el('div','mh-l'),V=D.wk.filter(function(x){return x.status==='published'||x.mine}),G=F.g||'연대순',w=el('div','mh-s');
  if(V.length){w.setAttribute('role','group');w.setAttribute('aria-label','모아 보기');['연대순','지역별','주제별'].forEach(function(g){var b=btn('',g,function(){F.g=g;wkRoom()});b.setAttribute('aria-pressed',String(g===G));w.appendChild(b)});BODY.appendChild(w)}
  BODY.appendChild(L);foot('works');if(!V.length)L.appendChild(none('아직 등록된 것이 없습니다. 동문이 참여한 기계나 설비, 제품을 알려 주시면 자료를 확인해 번호를 붙여 올립니다.'));
  var key=function(x){return G==='연대순'?Math.floor(x.year_from/10)*10+'년대':G==='지역별'?x.sido:x.theme},ks=V.map(key).filter(function(v,i,a){return a.indexOf(v)===i}),ord=G==='지역별'?SD:G==='주제별'?THM:null;
  ks.sort(function(a,b){return ord?ord.indexOf(a)-ord.indexOf(b):a<b?-1:1}).forEach(function(k){var a=V.filter(function(x){return key(x)===k});L.appendChild(el('h3','gh',k+' '+a.length+'건'));a.forEach(function(x){L.appendChild(wkItem(x,fb))})});
}
function wkForm(h,x){var o=x||{},t=inp('text',o.title,80,'예) ○○대교 현수 케이블 가설 장비'),a=inp('number',o.year_from),b=inp('number',o.year_to),th=sel(THM,o.theme,x?null:'고르세요'),sd=sel(SD,o.sido,x?null:'고르세요'),pl=inp('text',o.place_name,60),su=inp('area',o.summary,1000),ro=inp('area',o.role_note,1000,'예) 1990년대 졸업 동문 두 명이 구동부 설계에 참여'),pe=inp('text',o.people,200),pk=chk('위에 적은 분들께 이름을 실어도 된다는 동의를 받았습니다.',o.people_ok),so=inp('area',(o.source_urls||[]).join('\n'),1500,'https://'),f=photo(o,'image_path');so.rows=3;a.min=b.min=1946;a.max=b.max=2100;
  box(h,x?'제보 고치기':'제보하기',[el('p','me','회사나 기관이 공개한 자료로 확인되는 것만 싣습니다. 방산과 원전은 회사가 공개를 허락한 내용만 적어 주세요. 개인의 공은 “참여”로 적습니다.'),fld('이름',t),two(fld('시작한 해',a),fld('마친 해 (선택)',b)),two(fld('주제',th),fld('지역',sd)),fld('장소 (선택)',pl),fld('무엇인가',su),fld('동문이 맡은 일',ro),fld('참여한 분 (선택)',pe),pk,fld('확인할 수 있는 자료 주소',so,'한 줄에 하나씩, 세 개까지 적습니다.'),f.L],x?'다시 확인받기':'제보하기',function(s,m){
    var u=so.value.split(/\s+/).filter(Boolean);if(t.value.trim().length<2)return say(m,'이름을 적어 주세요.');if(!(+a.value>=1946&&+a.value<=2100))return say(m,'시작한 해를 네 자리로 적어 주세요.');if(b.value&&+b.value<+a.value)return say(m,'마친 해가 시작한 해보다 빠릅니다.');if(!th.value||!sd.value)return say(m,'주제와 지역을 골라 주세요.');if(su.value.trim().length<10)return say(m,'무엇인지 열 자 이상 적어 주세요.');if(ro.value.trim().length<5)return say(m,'동문이 맡은 일을 적어 주세요.');if(pe.value.trim()&&!pk.i.checked)return say(m,'참여한 분의 동의를 받았는지 표시해 주세요.');if(!u.length||u.length>3||u.some(function(z){return !/^https?:\/\/[^\s"'<>\\]+$/.test(z)}))return say(m,'https:// 로 시작하는 자료 주소를 한 개에서 세 개까지 적어 주세요.');
    save('works',x,{title:t.value.trim(),year_from:+a.value,year_to:b.value?+b.value:null,theme:th.value,sido:sd.value,place_name:val(pl),summary:su.value.trim(),role_note:ro.value.trim(),people:val(pe),people_ok:pk.i.checked,source_urls:u},f,'image_path',s,m,'제보해 주셔서 고맙습니다. 운영자가 자료를 확인하면 번호를 붙여 올립니다.')})}

/* ---------- 5단계: 진로 지도와 선배 상담 ---------- */
var CS={region:null,field:null,func:null},CN=0;
async function career(h){ // 이름 없는 집계. 5명 미만은 서버가 숫자를 내어 주지 않고, 나머지도 5명 단위로 내립니다.
  var my=++CN,r=await sb.rpc('career_stats',{p_region:CS.region,p_field:CS.field,p_func:CS.func}),d=r.data;if(my!==CN||!h.isConnected)return;h.textContent='';
  if(r.error){h.appendChild(none('진로 지도를 불러오지 못했습니다.'));return}
  if(!d.open){if(ADM)h.appendChild(el('p','adm','운영자에게만 보이는 안내: 진로 지도는 승인 회원이 100명이 되면 저절로 열립니다. 지금 '+d.members+'명입니다. 적은 수로 그리면 누구인지 드러나기 때문입니다.'));return}
  var w=el('section','cr'),on=[CS.region,CS.field,CS.func].filter(Boolean),t=el('div','mh-h'),l=el('div');add(l,el('h2',null,'동문 진로 지도'),el('p',null,on.length?on.join(' · ')+(d.few?'에 해당하는 회원은 5명 미만입니다.':'에 해당하는 회원 약 '+d.total+'명입니다.'):'회원 약 '+d.total+'명이 일하는 지역과 분야, 직무입니다. 막대를 누르면 그 조건으로 좁혀집니다.'));add(t,l,on.length?btn('btn btn-line','전체 보기',function(){CS={region:null,field:null,func:null};career(h)}):null);w.appendChild(t);
  if(!d.few){var g=el('div','cr-g');[['region','지역'],['field','분야'],['func','직무']].forEach(function(a){var c=el('div'),mx=Math.max.apply(null,d[a[0]].map(function(z){return z.n}).concat(5));c.appendChild(el('h3',null,a[1]));
    d[a[0]].forEach(function(z){var b=btn('br','',function(){CS[a[0]]=CS[a[0]]===z.k?null:z.k;career(h)}),i=el('i');i.style.width=(z.n?Math.max(4,z.n/mx*100):2)+'%';b.setAttribute('aria-pressed',String(CS[a[0]]===z.k));add(b,el('span',null,z.k),el('em',null,z.n?'약 '+z.n+'명':'5명 미만'),i);c.appendChild(b)});g.appendChild(c)});w.appendChild(g)}
  w.appendChild(el('p','me','이름 없이 센 수입니다. 5명 단위로 내려 적고, 5명 미만은 수를 밝히지 않습니다.'));h.appendChild(w)}
function mtRoom(){
  BODY.textContent='';var ch=el('div');BODY.appendChild(ch);var mine=D.mt.filter(function(x){return x.mine})[0],h=el('div','mh-h'),l=el('div'),fb=el('div');add(l,el('h2',null,ROOM.mentor[0]),el('p',null,ROOM.mentor[1]+' 한 해 동안, 한 달에 한 번쯤 만나거나 통화하는 가벼운 약속입니다.'));add(h,l,btn('btn btn-brass',mine?'내 소개 고치기':'상담 선배로 나서기',function(){mtForm(fb,mine)}));add(BODY,h,fb);
  var L=el('div','mh-c'),V=D.mt.filter(function(x){return x.active||x.mine});if(V.length)BODY.appendChild(filt('mt',[['t',TOP,'모든 주제'],['r',RG,'모든 지역']],draw));BODY.appendChild(L);foot('mentor');draw();career(ch);
  if(!ME.job_function){var p=el('p','me jf','마이페이지에 직무를 적어 두시면 상담할 분이 서로를 알아보기 쉽습니다. ');p.appendChild(lnk('txb','직무 적기','login.html#edit'));BODY.insertBefore(p,BODY.lastChild)}
  function draw(){var f=F.mt||{};L.textContent='';var a=V.filter(function(x){return (!f.t||x.topics.indexOf(f.t)>-1)&&(!f.r||x.region===f.r)});
    if(!a.length)L.appendChild(none(V.length?'조건에 맞는 선배가 없습니다. 조건을 줄여 보세요.':'아직 나선 선배가 없습니다. 후배 한 명과 한 달에 한 번 이야기해 주실 분을 기다립니다.'));
    a.forEach(function(x){var c=el('article','cd'),t=el('div','tg');x.topics.forEach(function(z){t.appendChild(el('span','tag',z))});if(!x.active)t.appendChild(el('span','tag w','쉬는 중'));
      add(c,t,el('h3',null,x.name+(x.cohort?' '+x.cohort:'')),el('p','me',[x.company,x.job_title].filter(Boolean).join(' · ')),el('p','me',[x.region,x.field,x.job_function].filter(Boolean).join(' · ')),el('p',null,x.intro),el('p','me',x.left_seats?'올해 남은 자리 '+x.left_seats+'명':'올해 자리가 모두 찼습니다'));
      if(x.mine){var w=el('div','ow');add(w,btn('txb',x.active?'잠시 쉬기':'다시 받기',async function(){var r=await sb.from('mentors').update({active:!x.active}).eq('id',x.id);if(r.error)alert(err(r.error));again()}),btn('txb','고치기',function(){mtForm(fb,x)}));c.appendChild(w)}
      else if(x.active&&x.left_seats){var q=el('div');add(c,btn('btn btn-line','상담 신청하기',function(){mtAsk(q,x)}),q)}
      if(x.mine||ADM){var z=x.mine?c.lastChild:el('div','ow');z.appendChild(btn('txb d','내리기',async function(){if(!confirm('상담 선배 소개를 내릴까요? 이미 주고받은 인사는 남습니다.'))return;var r=await sb.from('mentors').delete().eq('id',x.id).select('id');if(r.error||!r.data.length)alert(r.error?err(r.error):'내리지 못했습니다.');again()}));c.appendChild(z)}
      L.appendChild(c)})}
}
function mtForm(h,x){var o=x||{},T=TOP.map(function(t){return chk(t,(o.topics||[]).indexOf(t)>-1)}),w=el('fieldset','ckf'),i=inp('area',o.intro,300,'예) 공작기계 설계를 25년 했습니다. 설계 직무를 준비하는 후배를 돕겠습니다.'),c=sel(['1','2','3','4','5'],String(o.capacity||2));w.appendChild(el('legend',null,'이야기할 수 있는 주제'));T.forEach(function(k){w.appendChild(k)});
  box(h,x?'내 소개 고치기':'상담 선배로 나서기',[w,fld('한마디 소개',i),fld('한 해에 만날 수 있는 후배 수',c),el('p','me','성함, 학번(직함), 소속, 직함, 지역, 분야, 직무가 승인 회원에게 함께 보입니다. 명부에 공개하지 않은 분도 이 자리에는 나옵니다. 언제든 쉬거나 내리실 수 있습니다.')],x?'저장':'나서기',function(s,m){var t=TOP.filter(function(_,k){return T[k].i.checked});if(!t.length)return say(m,'주제를 하나 이상 골라 주세요.');if(i.value.trim().length<5)return say(m,'소개를 다섯 자 이상 적어 주세요.');save('mentors',x,{topics:t,intro:i.value.trim(),capacity:+c.value},null,null,s,m,x?'고쳤습니다.':'나서 주셔서 고맙습니다. 신청은 회원 마당의 인사함으로 옵니다.')})}
function mtAsk(h,x){var p=sel(x.topics),t=inp('area','',500,'지금 하는 일과 여쭙고 싶은 것을 적어 주세요.'),ct=[ME.phone,ME.contact_email].filter(Boolean).join(', '),k=ct?chk('내 연락처('+ct+')도 알려 줍니다'):el('p','me','연락처를 함께 알리려면 마이페이지에 전화번호나 연락 이메일을 먼저 적어 주세요.');
  box(h,'상담 신청하기',[fld('주제',p),fld('신청 내용',t),k,el('p','me','성명, 학번, 소속, 직함이 함께 전해집니다. 선배가 받아들이면 회원 마당의 인사함에 답이 옵니다.')],'신청하기',async function(s,m){if(t.value.trim().length<2){say(m,'신청 내용을 적어 주세요.');return}s.disabled=true;var r=await sb.rpc('ask_mentor',{p_mentor:x.id,p_topic:p.value,p_message:t.value.trim(),p_share:!!(k.i&&k.i.checked)});if(r.error){s.disabled=false;say(m,err(r.error));return}
    h.textContent='';var d=el('p','cm ok','신청했습니다. ');d.setAttribute('role','status');d.appendChild(lnk('','인사함 열기','members.html#hi'));h.appendChild(d)})}

/* ---------- 6단계: 기술 상담 (질문자, 맡은 자문 동문, 운영자만 내용을 봅니다) ---------- */
function seen(){try{return JSON.parse(localStorage.getItem('pnume_cs')||'{}')||{}}catch(e){return {}}}
function fresh(x){return (x.role==='asker'||x.role==='advisor')&&!!x.last_at&&!x.last_mine&&seen()[x.id]!==x.last_at}
function mark(x){if(!x.last_at)return;try{var m=seen();m[x.id]=x.last_at;localStorage.setItem('pnume_cs',JSON.stringify(m))}catch(e){}}
function act(b,fn,a,ok){return async function(){b.disabled=true;var r=await sb.rpc(fn,a);if(r.error){b.disabled=false;alert(err(r.error));return}if(ok)await ok(r.data);again()}}
function csRoom(){
  var S=D.st,me=D.av.filter(function(x){return x.mine})[0],on=D.av.filter(function(x){return x.status==='appointed'&&x.active}),fb;BODY.textContent='';
  var h=el('div','mh-h'),l=el('div');fb=el('div');add(l,el('h2',null,ROOM.consult[0]),el('p',null,ROOM.consult[1]+' 내용과 그림은 질문한 분과 맡은 자문 동문, 운영자만 봅니다.'));add(h,l,S.open&&btn('btn btn-brass','질문하기',function(){csForm(fb)}));add(BODY,h,fb);
  if(!S.open)BODY.appendChild(el('p','adm','자문 동문 세 분이 위촉되면 질문을 받기 시작합니다. 지금은 '+(S.advisors||0)+'분입니다.'));
  var sec=function(t,L,no){if(!L.length&&!no)return;BODY.appendChild(el('h3','gh',t));if(!L.length)BODY.appendChild(none(no));L.forEach(function(x){BODY.appendChild(csItem(x))})},by=function(r){return D.cs.filter(function(x){return r.indexOf(x.role)>-1})};
  sec('맡을 분을 기다리는 질문',by(['waiting']),S.advisor?'지금 기다리는 질문이 없습니다.':'');sec('내가 맡은 상담',by(['advisor']),'');sec('내 질문',by(['asker']),S.open?'아직 물은 것이 없습니다.':'');sec('운영자: 그 밖의 상담',by(['admin']),'');
  var v=el('div','mh-h av'),vl=el('div'),af=el('div');add(vl,el('h2',null,'자문 동문'),el('p',null,'전공 지식과 현장 경험으로 회원의 질문에 답하는 분들입니다. 본인이 신청하고 운영자가 확인해 위촉합니다.'));add(v,vl,btn('btn '+(S.open?'btn-line':'btn-brass'),me?'내 신청 고치기':'자문 동문으로 나서기',function(){avForm(af,me)}));add(BODY,v,af);
  if(me){var t=me.status==='applied'?'신청하셨습니다. 운영자가 확인하고 있습니다.':me.status==='returned'?'위촉되지 않았습니다. 운영자의 말: '+(me.review_note||''):me.active?'자문 동문으로 활동하고 계십니다. ':'지금은 쉬고 계십니다. ',p=el('p',me.status==='returned'?'ret':'me',t);if(me.status==='appointed'){var b=btn('txb',me.active?'잠시 쉬기':'다시 활동하기');b.onclick=act(b,'advisor_active',{p_on:!me.active});p.appendChild(b)}BODY.appendChild(p)}
  var G=el('div','mh-c');if(!on.length)G.appendChild(none('아직 위촉된 분이 없습니다.'));on.forEach(function(x){var c=el('article','cd'),t=el('div','tg');x.fields.forEach(function(z){t.appendChild(el('span','tag',z))});add(c,t,el('h3',null,x.name+(x.cohort?' '+x.cohort:'')),el('p','me',[x.company,x.job_title].filter(Boolean).join(' · ')),el('p',null,x.intro));
    if(ADM){var w=el('div','ow');w.appendChild(btn('txb d','위촉 거두기',async function(){var n=prompt('위촉을 거두는 까닭을 적어 주세요. 본인에게 보입니다.');if(!n||!n.trim())return;var r=await sb.rpc('advisor_review',{p_id:x.id,p_ok:false,p_note:n.trim()});if(r.error)alert(err(r.error));again()}));c.appendChild(w)}G.appendChild(c)});BODY.appendChild(G);foot('consult')
}
function csItem(x){
  var d=el('details','it'),s=el('summary'),t=el('div','tg'),asker=x.asker+(x.asker_cohort?' '+x.asker_cohort:'');add(t,el('span','tag',x.field),x.status==='closed'?el('span','tag b','마친 상담'):x.advisors.length?null:el('span','tag w','맡을 분을 기다림'),fresh(x)&&el('span','tag n','새 글'));
  add(s,t,el('h3',null,x.title),el('span','me',[x.role==='asker'?null:asker+(x.asker_company?' ('+x.asker_company+')':''),x.created_at.slice(0,10).replace(/-/g,'. '),x.advisors.length?'자문: '+x.advisors.join(', '):null,x.msgs?'글 '+x.msgs+'건':null].filter(Boolean).join(' · ')));d.appendChild(s);var b=el('div','nb');d.appendChild(b);
  if(x.role==='waiting'){var k=chk('질문한 분이나 그 회사와 이해충돌이 없고, 알게 된 내용을 밖에 말하지 않겠습니다.'),m=el('p','cm'),g=btn('btn btn-brass','맡기',async function(){if(!k.i.checked)return say(m,'위 내용을 읽고 표시해 주세요.');g.disabled=true;var r=await sb.rpc('consult_take',{p_id:x.id,p_clear:true});if(r.error){g.disabled=false;return say(m,err(r.error))}again()});m.setAttribute('role','status');add(b,el('p','me','질문한 분과 소속을 보고 이해충돌이 없으면 맡아 주세요. 맡으시면 내용이 보입니다. 한 질문은 세 분까지 맡습니다.'),k,g,m);return d}
  var got=false;d.addEventListener('toggle',function(){if(d.open&&!got){got=true;csOpen(b,x)}});return d}
async function csOpen(b,x){
  b.textContent='';if(x.image_path)b.appendChild(pic(x.image_path,'질문에 붙인 그림'));b.appendChild(para('질문',x.body));var L=el('div');b.appendChild(L);MM.paint(sb,b,CB);
  var r=await sb.rpc('consult_read',{p_id:x.id});if(r.error){L.appendChild(none('답을 불러오지 못했습니다.'))}else{mark(x);r.data.forEach(function(g){var q=el('div','msg'+(g.is_asker?'':' a'));add(q,el('b',null,g.name+(g.cohort?' '+g.cohort:'')+(g.is_asker?' (질문한 분)':'')),el('p',null,g.body),el('span','me',new Date(g.created_at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',dateStyle:'medium',timeStyle:'short'})));L.appendChild(q)});if(!r.data.length)L.appendChild(none(x.advisors.length?'아직 답이 없습니다.':'자문 동문이 맡으면 이 자리에 답이 올라옵니다.'))}
  var c=el('div','ca');if(x.status==='open'&&x.role!=='admin'){var t=inp('area','',3000),m=el('p','cm'),s=btn('btn btn-brass','남기기',async function(){if(!t.value.trim())return say(m,'내용을 적어 주세요.');s.disabled=true;var q=await sb.rpc('consult_say',{p_id:x.id,p_body:t.value.trim()});if(q.error){s.disabled=false;return say(m,err(q.error))}csOpen(b,x)});m.setAttribute('role','status');add(b,fld(x.role==='asker'?'덧붙이기':'답하기',t),m);c.appendChild(s)}
  if(x.role==='asker'&&x.status==='closed')c.appendChild(btn('btn btn-brass','배운 점을 현장 노트로 남기기',function(){go('notes');ntForm(BODY.children[1],null,{title:x.title,situation:x.body.slice(0,2000)})}));b.appendChild(c);
  var w=el('div','ow'),z;if(x.status==='open'&&(x.role==='asker'||x.role==='admin')){z=btn('txb','상담 마치기');z.onclick=act(z,'consult_close',{p_id:x.id});w.appendChild(z)}
  if(x.role==='advisor'&&x.status==='open')w.appendChild(btn('txb','맡은 것 내려놓기',function(){if(confirm('이 상담에서 빠질까요? 그 뒤로는 내용을 보실 수 없습니다.'))act(this,'consult_leave',{p_id:x.id})()}));
  if(x.role==='asker'||x.role==='admin')w.appendChild(btn('txb d','지우기',function(){if(confirm('질문과 답, 그림의 내용을 모두 지울까요? 되돌릴 수 없습니다.'))act(this,'consult_erase',{p_id:x.id},function(f){return MM.drop(sb,f,CB)})()}));if(w.childNodes.length)b.appendChild(w)}
function csForm(h){var f=sel(TF,null,'고르세요'),t=inp('text','',80,'예) 알루미늄 하우징의 열변형을 줄이는 방법'),y=inp('area','',3000,'하려는 일, 지금까지 해 본 것, 막힌 곳을 차례로 적어 주세요.'),p=photo(null,'image_path'),k=chk('회사 내용은 밖에 알려도 된다고 허락받은 범위만 적었습니다.'),k2=chk('자문 동문은 자원해서 의견을 드리는 분들이며, 답을 쓸지와 그 결과는 제가 판단합니다. 동문회와 자문 동문은 결과에 책임지지 않습니다.');
  box(h,'질문하기',[fld('분야',f),fld('제목',t,'맡을 분을 찾는 동안 제목과 분야, 성명과 소속이 자문 동문 모두에게 보입니다. 제목에 비밀을 적지 마세요.'),fld('내용',y),p.L,k,k2],'질문 올리기',async function(s,m){if(!f.value)return say(m,'분야를 골라 주세요.');if(t.value.trim().length<2)return say(m,'제목을 적어 주세요.');if(y.value.trim().length<10)return say(m,'내용을 열 자 이상 적어 주세요.');if(!k.i.checked||!k2.i.checked)return say(m,'확인 사항 두 가지를 읽고 표시해 주세요.');
    s.disabled=true;say(m,'올리는 중입니다.',1);var up=null;try{if(p.files[0])up=await MM.put(sb,ME.id,await MM.shrink(p.files[0]),CB);var r=await sb.rpc('consult_ask',{p_field:f.value,p_title:t.value.trim(),p_body:y.value.trim(),p_image:up,p_agreed:true});if(r.error)throw r.error;await again();var n=el('p','cm ok','질문을 올렸습니다. 답은 이 화면에서 보실 수 있습니다.');n.setAttribute('role','status');BODY.insertBefore(n,BODY.children[1])}catch(e){if(up)await MM.drop(sb,up,CB);s.disabled=false;say(m,err(e))}})}
function avForm(h,x){var o=x||{},T=TF.map(function(t){return chk(t,(o.fields||[]).indexOf(t)>-1)}),w=el('fieldset','ckf'),i=inp('area',o.intro,500,'예) 사출 금형 설계를 20년 했습니다. 변형과 수축 문제를 주로 다뤘습니다.'),k=chk('이해충돌이 있는 질문은 맡지 않고, 알게 된 내용을 밖에 말하지 않으며, 첫 상담은 대가 없이 하겠습니다.',x&&x.status!=='returned');w.appendChild(el('legend',null,'답할 수 있는 분야 (다섯 개까지)'));T.forEach(function(z){w.appendChild(z)});
  box(h,x?'내 신청 고치기':'자문 동문으로 나서기',[w,fld('경험 소개',i),k,el('p','me','위촉되면 성명, 학번(직함), 소속, 직함, 분야와 소개가 승인 회원에게 보입니다. 언제든 쉬실 수 있습니다.')],x&&x.status==='appointed'?'저장':'신청하기',async function(s,m){var f=TF.filter(function(_,n){return T[n].i.checked});if(!f.length||f.length>5)return say(m,'분야를 한 개에서 다섯 개까지 골라 주세요.');if(i.value.trim().length<10)return say(m,'소개를 열 자 이상 적어 주세요.');if(!k.i.checked)return say(m,'자문단 수칙을 읽고 표시해 주세요.');s.disabled=true;var r=await sb.rpc('advisor_save',{p_fields:f,p_intro:i.value.trim(),p_agreed:true});if(r.error){s.disabled=false;return say(m,err(r.error))}again()})}
function avReview(x){var b=el('div','bx'),n=inp('text','',500),m=el('p','cm'),a=el('div','ca'),t=el('div','tg'),run=async function(ok){if(!ok&&!n.value.trim())return say(m,'돌려보내는 까닭을 적어 주세요.');var r=await sb.rpc('advisor_review',{p_id:x.id,p_ok:ok,p_note:ok?null:n.value.trim()});if(r.error)return say(m,err(r.error));again()};m.setAttribute('role','status');t.appendChild(el('span','tag','자문 동문 신청'));x.fields.forEach(function(f){t.appendChild(el('span','tag b',f))});
  add(a,btn('btn btn-brass','위촉',function(){run(true)}),btn('btn btn-line','돌려보내기',function(){run(false)}));return add(b,t,el('h3',null,x.name+(x.cohort?' '+x.cohort:'')),el('p','me',[x.company,x.job_title].filter(Boolean).join(' · ')),el('p',null,x.intro),fld('돌려보낼 때 전할 말',n),a,m)}

/* ---------- 운영자: 검토 대기, 옛 공개 사진 옮기기 ---------- */
async function rvRoom(){
  BODY.textContent='';var h=el('div','mh-h'),l=el('div');add(l,el('h2',null,'검토 대기'),el('p',null,'회원이 올린 노트와 제보, 자문 동문 신청을 확인하고 처리합니다. 처리한 기록이 남습니다.'));add(h,l);BODY.appendChild(h);
  var W=waiting(),mv=el('div');BODY.appendChild(mv);if(!W.length&&!applied().length)BODY.appendChild(none('검토할 것이 없습니다.'));applied().forEach(function(x){BODY.appendChild(avReview(x))});
  W.forEach(function(x){var nt=!!x.situation,b=el('div','bx'),n=inp('text','',500),m=el('p','cm'),a=el('div','ca');m.setAttribute('role','status');
    add(b,add(el('div','tg'),el('span','tag',nt?'현장 노트':'우리가 만든 것들'),nt&&x.anonymous&&el('span','tag w','이름 숨김')),el('h3',null,x.title),el('p','me',nt?[x.stage,x.industry,x.era,'쓴 분: '+who(x)].join(' · '):[yrs(x),x.sido,x.place_name,x.theme,'제보: '+(x.submitter||'탈퇴 회원')].filter(Boolean).join(' · ')),nt?ntBody(x):wkBody(x),fld('돌려보낼 때 전할 말',n));
    var run=async function(ok){if(!ok&&!n.value.trim())return say(m,'돌려보내는 까닭을 적어 주세요.');[].forEach.call(a.children,function(z){z.disabled=true});var r=await sb.rpc('mech_review',{p_kind:nt?'note':'work',p_id:x.id,p_ok:ok,p_note:ok?null:n.value.trim()});if(r.error){[].forEach.call(a.children,function(z){z.disabled=false});return say(m,err(r.error))}again()};
    add(a,btn('btn btn-brass','게시',function(){run(true)}),btn('btn btn-line','돌려보내기',function(){run(false)}));add(b,a,m);BODY.appendChild(b)});MM.paint(sb,BODY);
  var q=await sb.from('member_posts').select('id,title,image_url').like('image_url','%/public/post-images/%');if(q.error||!q.data.length)return;
  var b=el('div','bx'),m=el('p','cm');m.setAttribute('role','status');add(b,el('h3',null,'회원 게시판의 옛 사진 '+q.data.length+'장 옮기기'),el('p','me','예전에 올린 사진은 주소를 알면 로그인하지 않아도 열립니다. 승인 회원만 볼 수 있는 저장소로 옮기고 옛 파일을 지웁니다.'));
  q.data.forEach(function(p){b.appendChild(el('p',null,p.title))});var s=btn('btn btn-brass','옮기기',async function(){s.disabled=true;var ok=0;
    try{for(var i=0;i<q.data.length;i++){var p=q.data[i],old=p.image_url.split('/post-images/')[1];say(m,(i+1)+' / '+q.data.length+' 옮기는 중입니다.',1);var g=await fetch(p.image_url);if(!g.ok)throw new Error('옛 사진을 읽지 못했습니다.');var n=await MM.put(sb,ME.id,await MM.shrink(await g.blob())),r=await sb.rpc('admin_move_post_image',{p_id:p.id,p_path:n});if(r.error){await MM.drop(sb,n);throw r.error}var z=await sb.storage.from('post-images').remove([decodeURIComponent(old)]);if(z.error)throw z.error;ok++}
      mv.textContent='';var d=el('p','cm ok','사진 '+ok+'장을 옮겼습니다.');d.setAttribute('role','status');mv.appendChild(d)}catch(e){s.disabled=false;say(m,err(e))}});add(b,s,m);mv.appendChild(b);
}

(async function(){
  var G='통합기계관은 승인 회원의 공간입니다',T='동문과 교직원이 장비와 경험을 나눕니다. 간편 로그인으로 가입하고 운영자의 승인을 받으면 들어오실 수 있습니다.';
  if(!signed())return gate(G,T);
  try{await lib();sb=window.supabase.createClient(U,K);var s=(await sb.auth.getSession()).data.session;if(!s)return gate(G,T);
    var r=await sb.from('profiles').select('*').eq('id',s.user.id).maybeSingle();if(r.error)throw r.error;ME=r.data;
    if(!ME||!ME.name)return gate('가입 정보를 마저 적어 주세요','성명과 학번(교직원은 직함)을 적으면 운영자가 확인한 뒤 승인합니다.','마이페이지');
    if(ME.status==='rejected')return gate('가입 승인이 보류되었습니다','회원 확인이 어려운 경우입니다. 사무국(051-510-1463)으로 문의해 주세요.','마이페이지');
    if(ME.status!=='approved')return gate('가입 승인을 기다리고 계십니다','승인되면 이 자리에서 방이 열립니다.','마이페이지');
    ADM=ME.role==='admin'||ME.role==='owner';var KIT={el:el,btn:btn,add:add,inp:inp,sel:sel,fld:fld,chk:chk,say:say,err:err,val:val,two:two,box:box,none:none,para:para,sb:sb,ME:ME,ADM:ADM,IND:IND,RG:RG,body:function(){return BODY},go:go,name:function(k){return k==='certs'?'동문기업 인증':ROOM[k]&&ROOM[k][0]}};M2=window.MECH2(KIT);M3=window.MECH3(KIT);await Promise.all([load(),M2.load(),M3.load()]);shell();var on=function(k){return !!ROOM[k]||!!M3.ROOM[k]||M2.keys().indexOf(k)>-1||(k==='review'&&ADM)},h=location.hash.slice(1);go(on(h)?h:'guide');
    window.addEventListener('hashchange',function(){var k=location.hash.slice(1);if(k!==CUR&&on(k))go(k)})}
  catch(e){H.textContent='';H.appendChild(el('p','no','자료를 불러오지 못했습니다. 잠시 뒤 새로 고쳐 주세요.'))}
})();
})();
