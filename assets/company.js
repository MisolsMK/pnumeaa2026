// 동문 기업 화면: 공개된 기업 이야기와, 승인 회원에게만 보이는 동문기업 인증 명판
// 이 파일은 누구나 열 수 있으므로 회원 자료를 적지 않습니다. 인증 기업은 서버가 승인 회원에게만 내어 줍니다.
(function(){
var U='https://uzfocbhtydbxtsginzkb.supabase.co',K='sb_publishable_O-jpvLawus2oC2YAvEy1Mw_4C_wAjet',CX=document.querySelector('[data-cert]');if(!CX)return;
var sb=null,ADM=false,D={ct:[]};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(c,x,f){var b=el('button',c,x);b.type='button';b.onclick=f;return b}
function lnk(c,x,h){var a=el('a',c,x);a.href=h;return a}
function add(p){for(var i=1;i<arguments.length;i++)if(arguments[i])p.appendChild(arguments[i]);return p}
function inp(type,v,max,ph){var n=type==='area'?el('textarea'):el('input');if(type!=='area')n.type=type;if(max)n.maxLength=max;if(v!=null)n.value=v;if(ph)n.placeholder=ph;return n}
function fld(l,n,hint){var L=el('label','cf');add(L,el('span',null,l),n,hint&&el('small',null,hint));return L}
function chk(t,on){var L=el('label','ck'),i=el('input');i.type='checkbox';i.checked=!!on;add(L,i,el('span',null,t));L.i=i;return L}
function say(m,t,ok){m.textContent=t;m.className='cm'+(ok?' ok':'')}
function err(e){return (e&&e.message)||'처리하지 못했습니다. 잠시 뒤 다시 시도해 주세요.'}
function val(n){return n.value.trim()||null}
function signed(){try{return Object.keys(localStorage).some(function(k){return /^sb-.*-auth-token$/.test(k)})}catch(e){return false}}
function lib(){return window.supabase?Promise.resolve():new Promise(function(r,j){var x=document.createElement('script');x.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';x.onload=r;x.onerror=j;document.head.appendChild(x)})}
function box(fb,title,parts,ok,run){fb.textContent='';var b=el('div','bx'),m=el('p','cm'),a=el('div','ca'),s=btn('btn btn-brass',ok,function(){run(s,m)});m.setAttribute('role','status');add(a,s,btn('btn btn-line','닫기',function(){fb.textContent=''}));b.appendChild(el('h3',null,title));parts.forEach(function(p){if(p)b.appendChild(p)});add(b,a,m);fb.appendChild(b);b.scrollIntoView({block:'nearest',behavior:'smooth'})}
function two(){var w=el('div','c2');[].forEach.call(arguments,function(n){w.appendChild(n)});return w}
function para(l,t){if(!t)return null;var d=el('div','pa');add(d,el('b',null,l),el('p',null,t));return d}

/* ---------- 기업 이야기 (공개) ---------- */
fetch(U+'/rest/v1/posts?select=title,body,published_at,source,link_url,image_url&status=eq.published&title=like.'+encodeURIComponent('[동문 기업]*')+'&order=published_at.desc&limit=60',{headers:{apikey:K}}).then(function(r){return r.ok?r.json():[]}).then(function(L){if(!L.length)return;var S=document.getElementById('story'),w=S.querySelector('.st');
  L.forEach(function(x,i){var d=el('details','it'),s=el('summary'),b=el('div','nb');add(s,el('h3',null,x.title.replace(/^\[동문 기업\]\s*/,'')),el('span','me',x.published_at.split('-').map(Number).join('. ')+'.'));if(/^https:\/\//.test(x.image_url||'')){var g=el('img');g.src=x.image_url;g.alt='';g.loading='lazy';b.appendChild(g)}b.appendChild(el('p',null,x.body));if(/^https?:\/\//.test(x.link_url||'')){var a=lnk('','원문: '+(x.source||'보기'),x.link_url);a.target='_blank';a.rel='noopener noreferrer';a.style.cssText='display:inline-block;margin-top:10px;color:#005AA9;text-decoration:underline';b.appendChild(a)}add(d,s,b);if(!i)d.open=true;w.appendChild(d)});S.hidden=false}).catch(function(){});

/* ---------- 동문기업 인증 ---------- */
// 표에는 인증된 기업과 시안만 보이고, 준비 중인 기업은 운영자에게만 보인다(서버가 가른다)
var CN=null;
function no4(n){return String(n).padStart(4,'0')}
function ymd(d){var p=d.split('-');return +p[0]+'년 '+ +p[1]+'월 '+ +p[2]+'일'}
function certs(){
  CX.textContent='';var L=D.ct,c=L.filter(function(x){return x.no===CN})[0]||L.filter(function(x){return x.status==='certified'})[0]||L[0];
  var w=el('div','mh-p'),r=el('div'),fb=el('div');CX.appendChild(w);CX.appendChild(fb);
  if(c){CN=c.no;var v=el('div','pv'),k=el('canvas');v.appendChild(k);w.appendChild(v);CERT.draw(k,c).catch(function(){v.textContent='';v.appendChild(el('p','no','명판을 그리지 못했습니다. 새로 고쳐 주세요.'))})}
  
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
  var co=inp('text',x&&x.company,30),rp=inp('text',x&&x.rep,20),ch=inp('text',x&&COH(x.cohort),20,'숫자만. 예: 99'),fd=inp('text',x&&x.field,24,'예: 정밀 금형'),bs=inp('area',x&&x.basis,200,'예: 특허 등록번호, 연구소 인정번호'),un=inp('date',x&&x.basis_until),ks=el('div','c2'),kf=el('fieldset','kf'),kc=BK.map(function(k){var q=chk(k,x&&x.basis_kinds&&x.basis_kinds.indexOf(k)>=0);ks.appendChild(q);return q}),rv=inp('date',x&&x.reviewed_on),on=inp('date',x&&x.cert_on),ss=el('select');ch.setAttribute('data-coh','');ch.inputMode='numeric';
  Object.keys(CTS).forEach(function(k){var o=el('option',null,CTS[k]);o.value=k;ss.appendChild(o)});ss.value=x?x.status:'preparing';add(kf,el('legend',null,'기술 근거의 종류'),ks,el('small',null,'서류로 확인한 것을 모두 골라 주세요.'));
  box(fb,x?no4(x.no)+' '+x.company+' 고치기':'인증 기업 등록',[el('p','me',x?'인증번호는 바꿀 수 없습니다.':'인증번호는 1번부터 차례로 붙습니다.'),two(fld('회사 이름',co),fld('분야',fd)),two(fld('대표 동문 성명',rp,'본인의 동의를 받고 적어 주세요.'),fld('학번',ch)),kf,fld('번호와 이름',bs,'확인한 서류의 번호나 이름을 적어 주세요. 인증하면 회원에게 보입니다.'),two(fld('확인서 유효기간 (선택)',un,'여러 개면 가장 먼저 끝나는 날. 60일 전부터 이 화면에서 알려 드립니다.'),fld('심사를 마친 날',rv)),two(fld('인증일',on),fld('상태',ss)),el('p','me','내가 대표이거나 다니는 회사는 다른 운영자가 심사하고 등록하는 것이 좋습니다.')],'저장',async function(s,m){
    var h=COH(ch.value),row={company:co.value.trim(),rep:rp.value.trim(),cohort:h,field:fd.value.trim(),basis:val(bs),basis_kinds:BK.filter(function(k,i){return kc[i].i.checked}),basis_until:un.value||null,reviewed_on:rv.value||null,cert_on:on.value||null,status:ss.value};
    if(!row.company||!row.rep||!row.field)return say(m,'회사 이름, 분야, 대표 동문을 적어 주세요.');
    if(!h)return say(m,'학번은 숫자 두 자리로 적어 주세요. 예: 99');
    if(!row.basis_kinds.length)row.basis_kinds=null;
    if(row.status==='certified'&&!(row.basis_kinds&&row.basis&&row.reviewed_on&&row.cert_on))return say(m,'인증하려면 기술 근거의 종류, 번호와 이름, 심사를 마친 날, 인증일이 모두 있어야 합니다.');
    if(row.status==='certified'&&row.cert_on<row.reviewed_on)return say(m,'인증일은 심사를 마친 날과 같거나 그 뒤여야 합니다.');
    s.disabled=true;var r=x?await sb.from('certs').update(row).eq('id',x.id).select('no'):await sb.from('certs').insert(row).select('no');
    if(r.error||!r.data.length){s.disabled=false;return say(m,r.error?(/certs_company_once/.test(err(r.error))?'이미 등록된 회사입니다. 목록에서 골라 고쳐 주세요.':err(r.error)):'저장하지 못했습니다.')}
    CN=r.data[0].no;var q=await sb.from('certs').select('*').order('no');if(q.error){s.disabled=false;return say(m,err(q.error))}D.ct=q.data;certs();var n=CX.querySelector('.cm');if(n)say(n,'저장했습니다.',1)})}

function shut(t,l){CX.textContent='';var a=el('div','ca');a.style.marginTop='14px';add(a,lnk('btn btn-navy',l||'로그인','login.html'),l?null:lnk('btn btn-line','가입 안내','join.html'));a.firstChild.style.cssText='background:var(--navy-800);color:#fff';add(CX,el('p',null,t),a)}
(async function(){
  var T='인증 기준과 심사 절차를 정한 뒤 시작합니다. 명판과 인증 기업은 승인 회원에게 보입니다.';if(!signed())return shut(T);
  try{await lib();sb=window.supabase.createClient(U,K);var s=(await sb.auth.getSession()).data.session;if(!s)return shut(T);var p=await sb.from('profiles').select('status,role').eq('id',s.user.id).maybeSingle();if(p.error)throw p.error;
    if(!p.data||p.data.status!=='approved')return shut(T+' 가입 승인을 받으시면 이 자리에서 보실 수 있습니다.','마이페이지');ADM=p.data.role==='admin'||p.data.role==='owner';var r=await sb.from('certs').select('*').order('no');if(r.error)throw r.error;D.ct=r.data||[];certs();if(location.hash==='#cert')document.getElementById('cert').scrollIntoView()}
  catch(e){CX.textContent='';CX.appendChild(el('p','no','인증 기업을 불러오지 못했습니다. 잠시 뒤 새로 고쳐 주세요.'))}
})();
})();
