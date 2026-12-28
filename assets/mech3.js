// 기계관의 활용 안내, 교수·연구실, 협력 찾기
// 예시와 연구실 자료는 승인 회원에게만 서버가 내어 줍니다. 이 파일에는 회원 자료를 적지 않습니다.
window.MECH3=function(h){
var el=h.el,btn=h.btn,add=h.add,inp=h.inp,sel=h.sel,fld=h.fld,chk=h.chk,say=h.say,err=h.err,val=h.val,two=h.two,box=h.box,none=h.none,para=h.para,sb=h.sb,ME=h.ME,ADM=h.ADM,B=h.body;
var ROOM={guide:['활용 안내','기계관을 어떻게 쓰는지, 회사와 상황별 예시로 보여 드립니다.'],
 labs:['교수·연구실','모교 기계공학부의 교수님과 연구실을 전공과 분야로 찾습니다.','미국 MIT Industrial Liaison Program(1948). 교수의 관심 분야를 모아 두고 기업과 이어 줍니다.'],
 collab:['협력 찾기','기업은 풀고 싶은 문제를, 교수님은 함께할 사업을 올립니다.','미국 MIT Industrial Liaison Program(1948), 부산대학교 지산학 쇼케이스의 기술매칭데이(2026)']};
var LF=['설계·해석','재료·소재','열·유체','에너지·연소','가공·적층제조','계측·센서','로봇·자동화','제어·모빌리티','소음·진동','AI·데이터','의료·바이오','반도체·나노','원자력·방사선','품질·신뢰성'];
var KIND=['공동연구·국책과제','기술 자문','시험·분석','기술이전·사업화','학생 과제·현장실습','채용·인재','기타'],LM=['공동연구','기술 자문','시험·분석','기술이전','학생 과제','현장실습·채용','장비 활용','특강'];
var SIDE={need:'기업·동문이 찾습니다',offer:'교수·연구실이 찾습니다'};
var MEU='https://me.pusan.ac.kr/new/';
var WHEN=[['기술 문제가 막혔습니다','consult','하려는 일, 해 본 것, 막힌 곳을 적으면 자문 동문 두세 분이 함께 답합니다. 자문 동문 세 분이 모이면 질문을 받기 시작합니다.'],
 ['맞는 교수님을 찾습니다','labs','전공과 분야로 걸러 보고 연구실 홈페이지까지 이어 봅니다.'],
 ['과제나 기술이전을 함께할 곳을 찾습니다','collab','글을 올리면 분야가 맞는 연구실이 함께 나옵니다.'],
 ['장비가 모자라거나 남습니다','equipment','동문 회사의 가공·측정·시험 장비를 서로 빌리고 맡깁니다.'],
 ['같은 실패를 되풀이하고 싶지 않습니다','notes','먼저 겪은 분의 상황, 원인, 배운 점을 읽습니다.'],
 ['진로나 창업을 의논하고 싶습니다','mentor','주제와 지역으로 선배를 골라 상담을 청합니다.'],
 ['우리가 만든 것을 남기고 싶습니다','works','기계와 설비, 제품을 확인한 자료와 함께 기록합니다.'],
 ['기술력을 알리고 싶습니다','certs','동문 기업 화면에서 인증 명판을 봅니다.']];
var REAL=[['LG전자','첨단냉동공조 에너지센터(LG CARE)에서 인재 확보와 재교육, 연구개발을 하나로 이은 프로그램을 운영합니다.',MEU+'sub07/sub05.php'],
 ['한화에어로스페이스','산학 과제를 중심으로 협력 체계(HUB)를 두고 공동연구와 인재 양성을 함께 합니다.',MEU+'sub07/sub05.php'],
 ['롤스로이스','대학기술센터에서 가스터빈 엔진의 열관리 기술을 국제 공동연구로 다룹니다.',MEU+'sub04/sub04.php'],
 ['부산·울산·경남 중소기업 15곳','친환경스마트선박부품기술혁신센터가 선박 부품을 함께 개발합니다. 사업 기간은 2027년 2월까지입니다.',MEU+'sub04/sub08.php'],
 ['일광기계공업','부산대학교의 첫 기술이전 사례입니다. 기계공학부 강충길 교수의 특허를 넘겨받았습니다.','https://viva100.com/article/20261218500157']];
var D={lb:[],cl:[],cs:[],cb:[]},F={who:'',ind:'',mj:'',lf:'',q:'',on:false,sd:'',cf:''},OPEN=null,DRAFT=null;
var st=el('style');
st.textContent='.m3-w{list-style:none;margin:0 0 44px;padding:0;border-top:1px solid var(--line)}.m3-w li{border-bottom:1px solid var(--line)}.m3-w button{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr) 132px;gap:4px 24px;align-items:center;width:100%;text-align:left;background:none;border:0;font:inherit;color:inherit;padding:16px 4px;cursor:pointer;word-break:keep-all}.m3-w button:hover{background:var(--paper)}.m3-w b{font-size:17px;line-height:1.5;color:var(--navy-800)}.m3-w span{font-size:15.5px;line-height:1.65}.m3-w i{font-style:normal;font-size:15px;font-weight:700;color:var(--pnu);text-align:right}'
+'.m3-h{font-family:var(--serif)!important;font-size:22px!important;margin:0 0 6px}.m3-h+p{margin-bottom:16px}.m3-e{background:var(--brass-soft);border-left:3px solid var(--brass);border-radius:0 10px 10px 0;padding:12px 18px;margin:0 0 18px;font-size:15px!important}.mh .tag.ex{background:var(--brass-deep);color:#fff}'
+'.m3-s{list-style:none;margin:6px 0 18px;padding:0;counter-reset:s}.m3-s li{counter-increment:s;display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:4px 12px;align-items:center;padding:7px 0;font-size:16px;line-height:1.65;word-break:keep-all}.m3-s li::before{content:counter(s);width:28px;height:28px;border-radius:50%;background:var(--navy-800);color:#fff;font-size:14.5px;font-weight:700;display:flex;align-items:center;justify-content:center}.m3-s .txb{padding:4px 2px;white-space:nowrap}'
+'.m3-q{background:var(--paper);border-radius:12px;padding:18px 20px;margin:0 0 16px}.m3-q b{display:block;color:var(--navy-800);font-size:16.5px;margin:4px 0 6px}.m3-q .btn{margin-top:14px}.m3-c{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 18px}.m3-c button{font:inherit;font-size:15px;line-height:1.5;text-align:left;background:#fff;border:1px solid var(--line-2);border-radius:9px;padding:9px 14px;min-height:44px;cursor:pointer;color:var(--navy-800);word-break:keep-all}.m3-c button:hover{border-color:var(--navy-800)}.m3-c button small{color:var(--ink-soft);font-size:14px}'
+'.m3-r{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}.m3-r li{display:grid;grid-template-columns:230px minmax(0,1fr) auto;gap:3px 22px;padding:14px 4px;border-bottom:1px solid var(--line);font-size:15.5px;line-height:1.7;word-break:keep-all}.m3-r b{color:var(--navy-800);font-size:16.5px}.m3-r a{color:var(--pnu);text-decoration:underline;white-space:nowrap}'
+'.mh .m3-l summary{display:grid;grid-template-columns:132px minmax(0,1.05fr) minmax(0,1.25fr);gap:2px 22px;align-items:center;padding:13px 40px 13px 4px}.m3-l summary:hover{background:var(--paper)}.m3-l summary b{font-size:17px;color:var(--navy-800)}.m3-l summary span{font-size:15.5px;line-height:1.6;word-break:keep-all}.m3-l summary .on{display:inline-block;font-size:13px;font-weight:700;color:var(--ok);margin-left:8px}.m3-l .in{padding:4px 4px 22px;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:8px 40px;align-items:start}.m3-l .in>.fm{grid-column:1/-1}.m3-l .in>.fm:empty{display:none}.m3-l ul{margin:4px 0 14px;padding-left:19px;font-size:16px;line-height:1.8;word-break:keep-all}.m3-l .in .pa a{overflow-wrap:anywhere}'
+'.m3-f{display:grid;grid-template-columns:200px 200px minmax(0,1fr);gap:10px;margin-bottom:8px}.m3-n{font-size:15px!important;color:var(--ink-soft);margin:0 0 10px!important}'
+'.mh-t{scroll-margin-top:96px}.m3-k .bd+.tg,.m3-q p+.tg{margin-top:10px}.m3-k{margin-bottom:16px}.m3-k h3{font-size:19px}.m3-k .bd{white-space:pre-line;max-width:74ch}@media(max-width:860px){.m3-w button{grid-template-columns:minmax(0,1fr) auto}.m3-w span{grid-column:1/-1;grid-row:2}.mh .m3-l summary{grid-template-columns:minmax(0,1fr)}.m3-l .in,.m3-r li{grid-template-columns:minmax(0,1fr)}.m3-f{grid-template-columns:1fr 1fr}.m3-f input{grid-column:1/-1}}@media(max-width:520px){.m3-s li{grid-template-columns:30px minmax(0,1fr)}.m3-s .txb{grid-column:2;justify-self:start}}';
document.head.appendChild(st);

function kd(d){var a=String(d).slice(0,10).split('-');return a[0]+'.\u00a0'+ +a[1]+'.\u00a0'+ +a[2]+'.'}
function tg(L,c){var t=el('div','tg');L.forEach(function(x){if(x)t.appendChild(typeof x==='string'?el('span','tag'+(c||' b'),x):x)});return t}
function ext(t,u){var a=el('a',null,t);a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a}
function prof(x){return x.position+' '+x.prof_name}
function lab(id){return D.lb.filter(function(x){return x.id===id&&x.visible})[0]}
function hits(a,b){return a.filter(function(x){return b.indexOf(x)>-1}).length}
function fit(fs,n){return D.lb.filter(function(x){return x.visible&&hits(x.fields,fs)}).map(function(x){return [hits(x.fields,fs)*10+(fs.indexOf(x.fields[0])>-1?3:0)+(x.joined?2:0),x]}).sort(function(a,b){return b[0]-a[0]||a[1].prof_name.localeCompare(b[1].prof_name,'ko')}).slice(0,n).map(function(x){return x[1]})}
function chips(L){var c=el('div','m3-c');L.forEach(function(x){if(!x)return;var b=btn('','',function(){OPEN=x.id;F.mj=F.lf=F.q='';F.on=false;h.go('labs')});add(b,document.createTextNode(prof(x)+' '),el('small',null,x.lab_name));c.appendChild(b)});return c}
function pick(title,L,on){var w=el('fieldset','ckf'),K=L.map(function(t){return chk(t,(on||[]).indexOf(t)>-1)});w.appendChild(el('legend',null,title));K.forEach(function(k){w.appendChild(k)});w.get=function(){return L.filter(function(_,i){return K[i].i.checked})};return w}
function head(k,label,f){var b=B();b.textContent='';var w=el('div','mh-h'),l=el('div'),fb=el('div');add(l,el('h2',null,ROOM[k][0]),el('p',null,ROOM[k][1]));add(w,l,label&&btn('btn btn-brass',label,function(){f(fb)}));add(b,w,fb);return fb}
function note(t){var n=el('p','cm ok',t);n.setAttribute('role','status');B().insertBefore(n,B().children[1]||null)}
async function redo(k,t){await load();h.go(k);if(t)note(t)}
function bad(e){return /row-level|check constraint/.test(err(e))?'적은 내용을 다시 확인해 주세요.':err(e)}
function segs(L,v,f){var w=el('div','mh-s');w.style.marginBottom='16px';L.forEach(function(x){var b=btn('',x[1],function(){f(x[0])});b.setAttribute('aria-pressed',String(x[0]===v));w.appendChild(b)});return w}

/* ---------- 활용 안내 ---------- */
function room(k){return h.name(k)||(ROOM[k]||[''])[0]}
function visit(k){if(k==='certs'){location.href='company.html#cert';return}h.go(k);document.querySelector('.mh-t').scrollIntoView({behavior:'smooth',block:'start'})}
function gdRoom(){
  var fb=head('guide',ADM&&'예시 더하기',function(x){csForm(x)}),b=B(),w=el('ul','m3-w');
  b.appendChild(el('h3','m3-h','이럴 때 이 방으로'));
  WHEN.forEach(function(x){var q=btn('','',function(){visit(x[1])});add(q,el('b',null,x[0]),el('span',null,x[2]),el('i',null,room(x[1])+' →'));w.appendChild(add(el('li'),q))});b.appendChild(w);
  add(b,el('h3','m3-h','회사와 상황별 활용 예시'),el('p',null,'비슷한 회사를 골라 열어 보세요. 어느 방을 어떤 순서로 쓰는지, 글을 어떻게 적는지, 어느 연구실이 맞는지 이어집니다.'),el('p','m3-e','아래 예시는 쓰는 법을 보여 드리려고 지어낸 것입니다. 회사와 숫자는 실제가 아니며, 함께 나오는 연구실은 공개된 연구분야로 고른 것일 뿐 협력을 약속한 곳이 아닙니다.'));
  var box1=el('div');b.appendChild(box1);draw();
  add(b,(function(){var x=el('h3','m3-h','학부가 실제로 해 온 산학협력');x.style.marginTop='52px';return x})(),el('p',null,'학부 홈페이지와 보도로 확인한 사례입니다.'));
  var r=el('ul','m3-r');REAL.forEach(function(x){r.appendChild(add(el('li'),el('b',null,x[0]),el('span',null,x[1]),ext('자료 보기',x[2])))});b.appendChild(r);
  function draw(){box1.textContent='';var V=D.cs.filter(function(x){return !F.who||x.who===F.who}),I=[];V.forEach(function(x){if(I.indexOf(x.industry)<0)I.push(x.industry)});if(I.indexOf(F.ind)<0)F.ind='';
    box1.appendChild(segs([['','모두 '+D.cs.length]].concat(['기업','교수·연구실','동문'].map(function(k){return [k,k+' '+D.cs.filter(function(x){return x.who===k}).length]})),F.who,function(v){F.who=v;draw()}));
    if(I.length>1){var s=sel(I,F.ind,'모든 산업');s.setAttribute('aria-label','산업 고르기');s.onchange=function(){F.ind=s.value;draw()};var f=el('div','mh-f');f.appendChild(s);box1.appendChild(f)}
    var L=el('div','mh-l');V.filter(function(x){return !F.ind||x.industry===F.ind}).forEach(function(x){L.appendChild(item(x))});if(!L.childNodes.length)L.appendChild(none('아직 예시가 없습니다.'));box1.appendChild(L)}
  function item(x){var d=el('details','it'),s=el('summary');add(s,tg([el('span','tag ex','예시'),el('span','tag',x.who==='기업'?x.industry:x.who),!x.visible&&el('span','tag w','숨김')]),el('h3',null,x.title),el('span','me',x.profile));d.appendChild(s);
    d.addEventListener('toggle',function(){if(!d.open||d.children.length>1)return;var n=el('div','nb'),o=el('ol','m3-s'),L=x.lab_ids.map(lab).filter(Boolean),a=x.ask;n.style.maxWidth='82ch';n.appendChild(para('상황',x.situation));n.appendChild(add(el('div','pa'),el('b',null,'이렇게 쓰시면 됩니다')));
      x.steps.forEach(function(z){o.appendChild(add(el('li'),el('span',null,z.t),btn('txb',room(z.k),function(){visit(z.k)})))});n.appendChild(o);if(x.gain)n.appendChild(para('얻는 것',x.gain));
      if(L.length)add(n,add(el('div','pa'),el('b',null,'연구분야가 가까운 연구실')),chips(L));
      if(a){var q=el('div','m3-q');add(q,el('span','me','협력 찾기에 이렇게 적습니다'),el('b',null,a.title),el('p',null,a.body),tg(a.fields||[]),btn('btn btn-line','이 글을 본보기로 쓰기',function(){DRAFT=Object.assign({from:a.body},a);h.go('collab')}));n.appendChild(q)}
      if(ADM)n.appendChild(add(el('div','ow'),btn('txb','고치기',function(){csForm(fb,x)}),btn('txb',x.visible?'숨기기':'다시 보이기',async function(){var r=await sb.from('guide_cases').update({visible:!x.visible}).eq('id',x.id);if(r.error)return alert(err(r.error));redo('guide',x.visible?'숨겼습니다.':'다시 보입니다.')})));
      d.appendChild(n)});return d}
}
function csForm(fb,x){var o=x||{steps:[],ask:null,lab_ids:[]},R=['labs','collab','equipment','notes','consult','mentor','works','certs'],N=R.map(room),a=o.ask||{},w=sel(['기업','교수·연구실','동문'],o.who),i=inp('text',o.industry,30,'예) 자동차·모빌리티'),t=inp('text',o.title,80,'예) 고장력강 브래킷이 자꾸 벌어집니다'),p=inp('text',o.profile,120,'예) 직원 40명, 차체 프레스 부품을 만드는 회사라면'),s=inp('area',o.situation,600),g=inp('text',o.gain,300),
  sp=inp('area',o.steps.map(function(z){return room(z.k)+' | '+z.t}).join('\n'),1500,'교수·연구실 | 성형 해석 연구실을 고릅니다.'),lb=inp('text',o.lab_ids.map(lab).filter(Boolean).map(function(y){return y.prof_name}).join(', '),200,'예) 김지훈, 이태경'),sd=sel(['쓰지 않음',SIDE.need,SIDE.offer],a.side?SIDE[a.side]:'쓰지 않음'),kn=sel(KIND,a.kind),at=inp('text',a.title,80),ab=inp('area',a.body,1500),af=pick('본보기 글의 분야 (다섯 개까지)',LF,a.fields);
  box(fb,x?'예시 고치기':'예시 더하기',[el('p','me','실제 회사 이름이나 실제 사례처럼 읽힐 내용은 적지 말아 주세요. 모든 예시에는 "예시" 표시가 붙습니다.'),two(fld('누구의 예시인가',w),fld('산업',i)),fld('제목',t),fld('어떤 회사(분)인가',p),fld('상황',s),fld('쓰는 순서',sp,'한 줄에 하나씩 "방 이름 | 할 일"로 적습니다. 방 이름: '+N.join(', ')),fld('얻는 것 (선택)',g),fld('가까운 연구실 (선택)',lb,'교수님 성함을 쉼표로 나누어 적습니다.'),two(fld('본보기 글',sd),fld('종류',kn)),fld('본보기 글 제목',at),fld('본보기 글 내용',ab),af],'저장',async function(btnS,m){
    var L=sp.value.split('\n').map(function(z){return z.trim()}).filter(Boolean),S=[],ids=[],miss='';for(var q=0;q<L.length;q++){var c=L[q].split('|'),k=N.indexOf(c[0].trim());if(k<0||!c[1]||!c[1].trim())return say(m,(q+1)+'번째 순서를 "방 이름 | 할 일"로 적어 주세요.');S.push({k:R[k],t:c.slice(1).join('|').trim()})}
    lb.value.split(',').map(function(z){return z.trim()}).filter(Boolean).forEach(function(n){var y=D.lb.filter(function(z){return z.prof_name===n})[0];if(y)ids.push(y.id);else miss=n});if(miss)return say(m,'"'+miss+'" 교수님을 찾지 못했습니다.');
    if(t.value.trim().length<4||!i.value.trim()||!s.value.trim())return say(m,'산업, 제목, 상황을 적어 주세요.');if(!S.length||S.length>6)return say(m,'쓰는 순서를 한 줄에서 여섯 줄까지 적어 주세요.');var ask=null;if(sd.value!=='쓰지 않음'){var fs=af.get();if(at.value.trim().length<4||ab.value.trim().length<10||!fs.length||fs.length>5)return say(m,'본보기 글의 제목, 내용, 분야(다섯 개까지)를 적어 주세요.');ask={side:sd.value===SIDE.need?'need':'offer',kind:kn.value,title:at.value.trim(),body:ab.value.trim(),fields:fs}}
    btnS.disabled=true;var row={who:w.value,industry:i.value.trim(),title:t.value.trim(),profile:val(p),situation:s.value.trim(),steps:S,gain:val(g),lab_ids:ids,ask:ask},r=x?await sb.from('guide_cases').update(row).eq('id',x.id).select('id'):await sb.from('guide_cases').insert(row).select('id');if(r.error||!r.data.length){btnS.disabled=false;return say(m,r.error?bad(r.error):'저장하지 못했습니다.')}redo('guide','저장했습니다.')})}

/* ---------- 교수·연구실 ---------- */
function lbRoom(){
  var mine=D.lb.filter(function(x){return x.mine})[0],fb=head('labs',ADM&&'연구실 더하기',function(x){baseForm(x)}),b=B(),L=el('div'),n=el('p','m3-n');
  if(mine)b.appendChild(add(el('div','adm'),el('span',null,mine.lab_name+'이(가) 내 연구실로 연결되어 있습니다. '),btn('txb','내 연구실 소개 고치기',function(){saveForm(fb,mine)})));
  else if(ME.kind==='staff'&&!D.cl.some(function(c){return c.mine}))b.appendChild(el('p','adm','교수님이시면 아래에서 본인 연구실을 열어 "제 연구실입니다"를 눌러 주세요. 운영자가 확인하면 소개와 협력 방식을 직접 적으실 수 있습니다.'));
  D.cl.forEach(function(c){var y=D.lb.filter(function(z){return z.id===c.lab_id})[0];if(!y)return;if(!ADM)return b.appendChild(el('p','adm',y.lab_name+' 연결을 신청하셨습니다. 운영자의 확인을 기다리고 있습니다.'));
    var g=el('div','bx'),m=el('p','cm');m.setAttribute('role','status');async function go(ok){var r=await sb.rpc('lab_claim_review',{p_id:c.id,p_ok:ok});if(r.error)return say(m,err(r.error));redo('labs',ok?'연결했습니다.':'돌려보냈습니다.')}
    add(g,tg([el('span','tag w','연결 신청')]),el('h3',null,c.name+' → '+prof(y)+', '+y.lab_name),el('p','me','본인이 맞는지 확인한 뒤 연결해 주세요. 연결하면 이 연구실의 소개를 직접 고치게 됩니다.'),add(el('div','ca'),btn('btn btn-brass','연결하기',function(){go(true)}),btn('btn btn-line','돌려보내기',function(){go(false)})),m);b.appendChild(g)});
  var MJ=[];D.lb.forEach(function(x){if(MJ.indexOf(x.major)<0)MJ.push(x.major)});MJ.sort();var f=el('div','m3-f'),a=sel(MJ,F.mj,'모든 전공'),c=sel(LF,F.lf,'모든 분야'),q=inp('search',F.q,40,'성함, 연구실, 연구분야로 찾기 (예: 열교환기)');a.setAttribute('aria-label','전공');c.setAttribute('aria-label','분야');q.setAttribute('aria-label','찾기');
  a.onchange=function(){F.mj=a.value;draw()};c.onchange=function(){F.lf=c.value;draw()};q.oninput=function(){F.q=q.value;draw()};add(b,add(f,a,c,q));
  if(D.lb.some(function(x){return x.joined})){var k=chk('협력 방식을 직접 적은 연구실만',F.on);k.i.onchange=function(){F.on=k.i.checked;draw()};b.appendChild(k)}
  add(b,n,L,el('p','src','교수님 성함, 전공, 연구분야는 부산대학교 기계공학부 홈페이지에서 2026년 12월 27일에 확인해 줄여 적었습니다. 분야 표시는 동문회가 연구분야를 보고 붙인 것입니다. 사진과 연락처는 싣지 않습니다. 교수님이 고치거나 빼 달라고 하시면 바로 반영합니다.'),el('p','src','어디서 배웠나: '+ROOM.labs[2]));b.lastChild.style.marginTop='6px';draw();
  if(OPEN){var z=L.querySelector('[data-id="'+OPEN+'"]');OPEN=null;if(z){z.open=true;setTimeout(function(){z.scrollIntoView({behavior:'smooth',block:'center'})},60)}}
  function draw(){var w=F.q.trim().toLowerCase().split(/\s+/).filter(Boolean);L.textContent='';var V=D.lb.filter(function(x){var t=[x.prof_name,x.major,x.lab_name,x.lab_en,x.summary,x.seeking,x.projects].concat(x.topics,x.fields).join(' ').toLowerCase();return (!F.mj||x.major===F.mj)&&(!F.lf||x.fields.indexOf(F.lf)>-1)&&(!F.on||x.joined)&&w.every(function(y){return t.indexOf(y)>-1})});
    n.textContent=V.length===D.lb.length?'연구실 '+V.length+'곳':'연구실 '+D.lb.length+'곳 가운데 '+V.length+'곳';if(!V.length)L.appendChild(none('조건에 맞는 연구실이 없습니다. 조건을 줄이거나 다른 낱말로 찾아보세요.'));V.forEach(function(x){L.appendChild(labItem(x,fb))})}
}
function labItem(x,fb){var d=el('details','it m3-l'),s=el('summary'),b=el('b',null,prof(x));d.setAttribute('data-id',x.id);if(x.joined)b.appendChild(el('span','on','연결됨'));if(!x.visible)b.appendChild(el('span','on','숨김'));add(s,b,el('span',null,x.lab_name),el('span','me',x.summary||x.major));d.appendChild(s);
  d.addEventListener('toggle',function(){if(!d.open||d.children.length>1)return;var g=el('div','in'),l=el('div'),r=el('div'),fm=el('div','fm'),c,U;
    if(x.topics.length){U=el('ul');x.topics.forEach(function(t){U.appendChild(el('li',null,t))});add(l,add(el('div','pa'),el('b',null,'연구분야')),U)}
    if(x.source_note)l.appendChild(el('p','me',x.source_note));add(l,tg(x.fields));
    r.appendChild(para('전공과 위치',x.major+(x.room?' · '+x.room:'')));if(x.modes.length)add(r,add(el('div','pa'),el('b',null,'함께할 수 있는 방식'),tg(x.modes)));if(x.projects)r.appendChild(para('하고 있는 사업',x.projects));if(x.seeking)r.appendChild(para('찾는 협력',x.seeking));
    var k=el('div','pa');k.appendChild(el('b',null,'더 보기'));if(x.homepage)k.appendChild(add(el('p'),ext('연구실 홈페이지',x.homepage)));if(x.source_url)k.appendChild(add(el('p'),ext(x.joined?'학부 홈페이지의 소개':'학부 홈페이지의 소개와 연락처',x.source_url)));r.appendChild(k);
    c=D.cb.filter(function(y){return !y.ended&&(y.lab_id===x.id||hits(y.fields,x.fields))}).slice(0,4);if(c.length){var z=el('div','m3-c');c.forEach(function(y){z.appendChild(btn('',y.title,function(){F.sd=F.cf='';h.go('collab');var e=document.querySelector('[data-cb="'+y.id+'"]');if(e)e.scrollIntoView({behavior:'smooth',block:'center'})}))});add(l,add(el('div','pa'),el('b',null,'분야가 맞는 협력 글')),z);l.lastChild.previousSibling.style.marginTop='16px'}
    var e=D.cs.filter(function(y){return y.visible&&y.lab_ids.indexOf(x.id)>-1});if(e.length)r.appendChild(para('이 연구실이 나오는 활용 예시',e.map(function(y){return y.title}).join('\n')));
    var a=el('div','ca');if(x.joined&&!x.mine)a.appendChild(btn('btn btn-brass','협력 문의하기',function(){ask(fm,{p_collab:null,p_lab:x.id},'예) 저희 제품의 열교환기 시험을 함께할 수 있을지 여쭙니다.')}));if(!x.mine)a.appendChild(btn('btn btn-line','이 분야로 협력 글 쓰기',function(){DRAFT={side:ME.kind==='staff'?'offer':'need',fields:x.fields.slice(0,5)};h.go('collab')}));
    if(x.mine)add(a,btn('btn btn-brass','소개 고치기',function(){saveForm(fm,x)}));if(ME.kind==='staff'&&!x.joined&&!D.lb.some(function(y){return y.mine})&&!D.cl.some(function(y){return y.mine}))a.appendChild(btn('btn btn-line','제 연구실입니다',async function(){if(!confirm('「'+x.lab_name+'」을(를) 내 연구실로 연결해 달라고 신청할까요? 운영자가 확인합니다.'))return;var q=await sb.rpc('lab_claim',{p_lab:x.id});if(q.error)return alert(err(q.error));redo('labs','신청했습니다. 운영자가 확인하면 소개를 직접 고치실 수 있습니다.')}));
    r.appendChild(a);if(!x.joined)r.appendChild(el('p','me','교수님이 아직 이 화면에 연결하지 않으셨습니다. 바로 연락하시려면 학부 홈페이지의 연락처를 이용해 주세요.'));
    if(ADM||x.mine){var o=el('div','ow');if(ADM)add(o,btn('txb','운영자: 기본 정보 고치기',function(){baseForm(fm,x)}));if(x.mine||(ADM&&x.joined))o.appendChild(btn('txb d','연결 풀기',async function(){if(!confirm('연결을 풀까요? 직접 적은 협력 방식과 사업 소개가 지워집니다.'))return;var q=await sb.rpc('lab_release',{p_id:x.id});if(q.error)return alert(err(q.error));redo('labs','연결을 풀었습니다.')}));r.appendChild(o)}
    add(g,l,r,fm);d.appendChild(g)});return d}
function lines(n){return n.value.split('\n').map(function(t){return t.trim()}).filter(Boolean)}
function saveForm(fb,x){var s=inp('text',x.summary,200),t=inp('area',x.topics.join('\n'),1500),f=pick('분야',LF,x.fields),m=pick('함께할 수 있는 방식',LM,x.modes),p=inp('area',x.projects,600,'예) 2027년까지 적층제조 열교환기 실증 과제를 하고 있습니다.'),k=inp('area',x.seeking,600,'예) 시제품을 만들고 현장에서 시험해 줄 회사를 찾습니다.');
  box(fb,'내 연구실 소개 고치기',[fld('한 줄 소개',s,'전공이 다른 분도 알아볼 말로 적어 주세요.'),fld('연구분야',t,'한 줄에 하나씩, 열두 줄까지 적습니다.'),f,m,fld('하고 있는 사업 (선택)',p,'밖에 알려도 되는 내용만 적어 주세요.'),fld('찾는 협력 (선택)',k),el('p','me','적은 내용은 승인 회원에게 보입니다. 협력 문의는 인사함으로 받습니다.')],'저장',async function(b,q){if(lines(t).length>12)return say(q,'연구분야는 열두 줄까지 적을 수 있습니다.');b.disabled=true;var r=await sb.rpc('lab_save',{p_id:x.id,p_summary:s.value,p_topics:lines(t),p_fields:f.get(),p_modes:m.get(),p_seeking:k.value,p_projects:p.value});if(r.error){b.disabled=false;return say(q,bad(r.error))}OPEN=x.id;redo('labs','저장했습니다.')})}
function baseForm(fb,x){var o=x||{topics:[],fields:[],visible:true,position:'교수'},n=inp('text',o.prof_name,40),p=inp('text',o.position,20),j=inp('text',o.major,40,'예) 에너지시스템'),l=inp('text',o.lab_name,80),r=inp('text',o.room,100),u=inp('url',o.homepage,300,'https://'),s=inp('text',o.summary,200),t=inp('area',o.topics.join('\n'),1500),f=pick('분야',LF,o.fields),v=chk('회원에게 보입니다',o.visible);
  box(fb,x?'연구실 기본 정보 고치기':'연구실 더하기',[el('p','me','학부 홈페이지에서 확인한 내용만 적어 주세요. 저장하면 확인한 날이 오늘로 바뀝니다.'),two(fld('성함',n),fld('직위',p)),two(fld('전공',j),fld('위치 (선택)',r)),fld('연구실 이름',l),fld('홈페이지 (선택)',u),fld('한 줄 소개 (선택)',s),fld('연구분야 (선택)',t,'한 줄에 하나씩 적습니다.'),f,v],'저장',async function(b,m){if(n.value.trim().length<2||!j.value.trim()||l.value.trim().length<2)return say(m,'성함, 전공, 연구실 이름을 적어 주세요.');b.disabled=true;var q=await sb.rpc('lab_base',{p_id:x?x.id:null,p:{prof_name:n.value,position:p.value,major:j.value,lab_name:l.value,room:r.value,homepage:u.value,summary:s.value,topics:lines(t),fields:f.get(),visible:v.i.checked}});if(q.error){b.disabled=false;return say(m,bad(q.error))}OPEN=x?x.id:q.data;redo('labs','저장했습니다.')})}
function ask(fb,a,ph){var t=inp('area','',500,ph),ct=[ME.phone,ME.contact_email].filter(Boolean).join(', '),k=ct?chk('내 연락처('+ct+')도 알려 줍니다'):el('p','me','연락처를 함께 알리려면 마이페이지에 전화번호나 연락 이메일을 먼저 적어 주세요.');
  box(fb,'문의하기',[fld('문의 내용',t,'회사, 하려는 일, 바라는 시기를 적으시면 답을 받기 쉽습니다.'),k,el('p','me','회원 마당의 인사함으로 전해집니다. 답도 인사함에서 보실 수 있습니다.')],'보내기',async function(s,m){if(t.value.trim().length<2)return say(m,'문의 내용을 적어 주세요.');s.disabled=true;var r=await sb.rpc('ask_partner',Object.assign({p_message:t.value.trim(),p_share:!!(k.i&&k.i.checked)},a));if(r.error){s.disabled=false;return say(m,err(r.error))}fb.textContent='';var d=el('p','cm ok','보냈습니다. '),z=el('a',null,'인사함 열기');z.href='members.html#hi';d.setAttribute('role','status');d.appendChild(z);fb.appendChild(d)})}

/* ---------- 협력 찾기 ---------- */
function cbRoom(){
  var fb=head('collab','협력 글 올리기',function(x){cbForm(x)}),b=B(),L=el('div');
  if(D.cb.length){b.appendChild(segs([['','모두'],['need',SIDE.need],['offer',SIDE.offer]],F.sd,function(v){F.sd=v;cbRoom()}));var s=sel(LF,F.cf,'모든 분야'),f=el('div','mh-f');s.setAttribute('aria-label','분야');s.onchange=function(){F.cf=s.value;draw()};f.appendChild(s);b.appendChild(f)}
  add(b,L,el('p','src','동문회는 글을 이어 드릴 뿐 계약과 비용, 지식재산권에는 관여하지 않습니다. 교수님과의 과제와 기술이전은 대학의 산학협력단 절차를 따릅니다.'),el('p','src','어디서 배웠나: '+ROOM.collab[2]));b.lastChild.style.marginTop='6px';draw();
  if(DRAFT){var p=DRAFT;DRAFT=null;cbForm(fb,null,p)}
  function draw(){L.textContent='';var V=D.cb.filter(function(x){return (!F.sd||x.side===F.sd)&&(!F.cf||x.fields.indexOf(F.cf)>-1)});
    if(!V.length){L.appendChild(none(D.cb.length?'조건에 맞는 글이 없습니다. 조건을 줄여 보세요.':'아직 올라온 글이 없습니다. 활용 안내의 예시를 본보기로 삼아 첫 글을 올려 주세요.'));if(!D.cb.length)L.appendChild(btn('btn btn-line','본보기 고르러 가기',function(){h.go('guide')}))}
    V.forEach(function(x){var c=el('article','bx m3-k'),fm=el('div'),w;c.setAttribute('data-cb',x.id);c.setAttribute('data-post',x.id);c.appendChild(tg([el('span','tag',x.side==='need'?'기업·동문':'교수·연구실'),el('span','tag b',x.kind),x.ended&&el('span','tag w',x.status==='closed'?'마침':'기한 지남')]));
      add(c,el('h3',null,x.title),el('p','me',[x.owner_name+(x.owner_cohort?' '+x.owner_cohort:''),x.org,x.region,x.program&&'사업: '+x.program,x.until?kd(x.until)+'까지':kd(x.created_at)+' 올림'].filter(Boolean).join(' · ')),el('p','bd',x.body),tg(x.fields));
      if(x.lab_id&&lab(x.lab_id))add(c,add(el('div','pa'),el('b',null,'올린 연구실')),chips([lab(x.lab_id)]));else if(x.side==='need'&&(w=fit(x.fields,5)).length)add(c,add(el('div','pa'),el('b',null,'연구분야가 가까운 연구실')),chips(w));
      if(c.lastChild.className==='m3-c')c.lastChild.previousSibling.style.margin='14px 0 0';
      var a=el('div','ca');if(!x.mine&&!x.ended)a.appendChild(btn('btn btn-brass','함께하고 싶습니다',function(){ask(fm,{p_collab:x.id,p_lab:null},'예) 저희 회사가 시제품 제작을 맡을 수 있습니다. 1월 중 만나 뵙고 싶습니다.')}));if(a.firstChild)c.appendChild(a);c.appendChild(fm);
      if(x.mine||ADM){var o=el('div','ow');if(x.mine)add(o,btn('txb',x.status==='open'?'마치기':'다시 열기',async function(){var r=await sb.from('collabs').update({status:x.status==='open'?'closed':'open'}).eq('id',x.id);if(r.error)return alert(err(r.error));redo('collab')}),btn('txb','고치기',function(){cbForm(fm,x)}));o.appendChild(btn('txb d','지우기',async function(){if(!confirm('「'+x.title+'」을(를) 지울까요? 되돌릴 수 없습니다.'))return;var r=await sb.from('collabs').delete().eq('id',x.id).select('id');if(r.error||!r.data.length)return alert(r.error?err(r.error):'지우지 못했습니다.');redo('collab','지웠습니다.')}));c.appendChild(o)}
      if(!x.ended)c.appendChild(TALK.fold('collab',x.id));L.appendChild(c)});TALK.scan(L)}
}
function cbForm(fb,x,pre){var o=x||pre||{},s=sel([SIDE.need,SIDE.offer],SIDE[o.side||(ME.kind==='staff'?'offer':'need')]),k=sel(KIND,o.kind),t=inp('text',o.title,80,'예) 고장력강 프레스 부품의 스프링백 예측'),y=inp('area',o.body,1500,'하려는 일, 지금 상황, 내어 드릴 수 있는 것을 차례로 적어 주세요.'),f=pick('분야 (다섯 개까지)',LF,o.fields),g=inp('text',x?o.org:ME.company,60),r=sel(h.RG,o.region||ME.region,'고르지 않음'),p=inp('text',o.program,100,'예) 2027년 산업기술혁신사업'),u=inp('date',o.until),m2=el('div'),a=chk('회사와 연구실의 비밀이나 고객 이름을 적지 않았고, 밖에 알려도 되는 범위만 적었습니다.',!!x);
  y.style.minHeight='170px';function show(){m2.textContent='';var L=fit(f.get(),6);if(s.value===SIDE.need&&L.length)add(m2,add(el('div','pa'),el('b',null,'이 분야의 연구실')),chips(L))}f.addEventListener('change',show);s.onchange=show;show();
  box(fb,x?'협력 글 고치기':'협력 글 올리기',[pre&&pre.from&&el('p','m3-e','본보기 글을 넣어 두었습니다. 지어낸 내용이니 회사 상황과 숫자를 실제 것으로 바꿔 주세요.'),two(fld('누가 찾나요',s),fld('종류',k)),fld('제목',t),fld('내용',y),f,m2,two(fld('회사나 기관 (선택)',g),fld('지역 (선택)',r)),two(fld('사업 이름 (선택)',p,'정부 과제처럼 정해진 사업이 있을 때 적습니다.'),fld('언제까지 (선택)',u,'지나면 회원에게 보이지 않습니다.')),a,el('p','me','성함과 학번(직함)이 승인 회원에게 함께 보입니다.')],x?'저장':'올리기',async function(b,m){
    var fs=f.get();if(t.value.trim().length<4)return say(m,'제목을 네 글자 이상 적어 주세요.');if(y.value.trim().length<10)return say(m,'내용을 열 글자 이상 적어 주세요.');if(pre&&pre.from&&y.value.trim()===pre.from.trim())return say(m,'본보기 글 그대로입니다. 회사 상황에 맞게 바꿔 주세요.');if(!fs.length||fs.length>5)return say(m,'분야를 하나에서 다섯 개까지 골라 주세요.');if(!a.i.checked)return say(m,'확인 사항을 읽고 표시해 주세요.');
    var row={side:s.value===SIDE.need?'need':'offer',kind:k.value,title:t.value.trim(),body:y.value.trim(),fields:fs,org:val(g),region:r.value||null,program:val(p),until:u.value||null};if(!x)row.agreed=true;b.disabled=true;var q=x?await sb.from('collabs').update(row).eq('id',x.id).select('id'):await sb.from('collabs').insert(row).select('id');if(q.error||!q.data.length){b.disabled=false;return say(m,q.error?bad(q.error):'저장하지 못했습니다.')}redo('collab',x?'고쳤습니다.':'올렸습니다. 문의가 오면 인사함에 나타납니다.')})}

async function load(){var r=await Promise.all([sb.rpc('labs_list'),sb.rpc('lab_claims_list'),sb.from('guide_cases').select('*').order('sort'),sb.rpc('collab_list')]);r.forEach(function(x){if(x.error)throw x.error});D={lb:r[0].data||[],cl:r[1].data||[],cs:r[2].data||[],cb:r[3].data||[]}}
return {ROOM:ROOM,load:load,keys:function(){return ['guide','labs','collab']},count:function(k){return k==='labs'&&ADM?D.cl.length:0},draw:function(k){({guide:gdRoom,labs:lbRoom,collab:cbRoom})[k]()}};
};
