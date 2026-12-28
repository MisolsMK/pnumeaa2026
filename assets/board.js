// 게시판 카드: 공지, 동문 동정, 학부 뉴스, 경조사, 자유게시판, 모임, 기업 이야기가 같은 모양을 씁니다. 모양과 색은 assets/site.css
// BOARD.card({id,title,body,image_url|image_path,cover,label,date,meta,link_url,pinned,kind},{open,extra,href})
// cover: {t 사진 설명, by 출처, u 주소, lic 이용 조건, pos 위치, fit 'contain', big/sm 사진이 없을 때 크게 보일 글}
window.BOARD=(function(){
var LS=[],ADM=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function http(u){return /^https?:\/\//.test(u||'')}
function safe(u){return http(u)||/^assets\/[\w\-./]+$/.test(u||'')?u:''}
function fd(d){if(!d)return '';var p=String(d).slice(0,10).split('-');return p[0]+'. '+ +p[1]+'. '+ +p[2]+'.'}
// 기부 소식: "이름, 금액 …" 꼴의 제목에서 이름과 금액을 뽑아 명패처럼 보여 준다
function gift(p){if(p.source!=='학부 발전기금')return null;var i=p.title.indexOf(', '),m=/(\d[\d,억천백만\s]*원)(\s?약정)?/.exec(p.title);return i>0&&m?{n:p.title.slice(0,i),a:m[1]+(m[2]?' 약정':'')}:null}
function emb(s){var i=el('img','em');i.src='assets/logo-me.svg';i.alt='';s.appendChild(i)}
function cover(p,label){
  var c=p.cover||{},u=safe(p.image_url),s=el('span','bp'),g=gift(p);
  if(u||p.image_path){var i=el('img','ph');i.alt=c.t||'';i.loading='lazy';i.decoding='async';if(p.image_path)i.setAttribute('data-mm',p.image_path);else i.src=/^assets\/events\/.+[^s]\.jpg$/.test(u)?u.replace(/\.jpg$/,'-s.jpg'):u;if(c.pos)i.style.objectPosition=c.pos;if(c.fit==='contain')s.className='bp ct'+(c.white?' wh':'');i.onerror=function(){i.remove();fill()};s._f=u;s.appendChild(i);return s}
  function fill(){emb(s);if(g){s.classList.add('pl');s.appendChild(el('b',null,g.n));s.appendChild(el('i',null,g.a));return}
    s.classList.add('ty');var d=String(p.date||'').slice(0,10).split('-');s.appendChild(el('b',null,c.big||(d.length===3?+d[1]+'월 '+ +d[2]+'일':'동문회 소식')));s.appendChild(el('i',null,c.big?c.sm||'':label||''))}
  fill();return s}
function lead(t){return String(t||'').split('\n').filter(function(x){return x.trim()})[0]||''}
function cap(c){if(!c||!c.t&&!c.by)return null;var p=el('p','cp',(c.t?c.t+(c.by?'. ':''):'')+(c.by?'사진: ':''));if(c.by){if(http(c.u)){var a=el('a',null,c.by);a.href=c.u;a.target='_blank';a.rel='noopener noreferrer';p.appendChild(a)}else p.appendChild(document.createTextNode(c.by));if(c.lic)p.appendChild(document.createTextNode(' ('+c.lic+')'))}return p}
function head(p,o){var t=el('span','bt'),l=el('span','bl');if(p.pinned)l.appendChild(el('em','fx','고정'));if(p.label)l.appendChild(el('em',gift(p)?'gd':null,p.label));l.appendChild(el('span',null,fd(p.date)));t.appendChild(l);t.appendChild(el('h3',null,p.title));if(p.body)t.appendChild(el('span','ld',lead(p.body)));
  var m=el('span','bm');(p.meta||[]).forEach(function(x){if(x)m.appendChild(el('span',null,x))});if(!o.href&&p.id){var c=el('span');c.setAttribute('data-tc',p.id);m.appendChild(c)}t.appendChild(m);return t}
function card(p,o){o=o||{};var d;
  if(o.href){d=el('a','bc');d.href=o.href;d.appendChild(cover(p,p.label));d.appendChild(head(p,o));return d}
  d=el('details','bc');if(p.id)d.setAttribute('data-post',p.id);d.dataset.q=(p.title+' '+(p.body||'')).toLowerCase();
  var s=el('summary'),v=cover(p,p.label);s.appendChild(v);s.appendChild(head(p,o));d.appendChild(s);
  var b=el('div','bb'),k=cap(p.cover);if(k)b.appendChild(k);if(p.body)b.appendChild(el('p','tx',p.body));
  if(http(p.link_url)){var own=/^https:\/\/pnu-me\.org\//.test(p.link_url),a=el('a',own?'btn btn-brass':'or',own?'바로 가기':'원문 보기'+(p.source?' ('+p.source+')':''));a.href=p.link_url;if(!own){a.target='_blank';a.rel='noopener noreferrer'}b.appendChild(a)}
  if(p.kind==='post'&&p.id)b.appendChild(share(p,d));
  if(o.extra)o.extra(b,d);
  if(p.id&&p.kind){var t=el('div');t.setAttribute('data-talk',p.id);if(p.kind!=='member')t.setAttribute('data-kind',p.kind);b.appendChild(t)}
  d.appendChild(b);if(o.open)d.open=true;
  // 펼치면 작은 사진을 큰 사진으로 바꾼다
  d.addEventListener('toggle',function(){var i=v.querySelector('img.ph');if(d.open&&i&&v._f&&i.getAttribute('src')!==v._f)i.src=v._f});
  if(p.kind==='post'){LS.push([p,d,b]);if(ADM)ADM(p,d,b)}
  return d}
// 공유: 카카오톡에 붙이면 제목과 사진이 뜨는 주소(s/글번호.html)가 있으면 그것을, 아직 없으면 글 주소를 건넨다
function share(p,d){var w=el('div','sh'),bt=el('button',null,'공유하기'),cp=el('button',null,'주소 복사'),m=el('span'),u=location.origin+'/'+(p.page||'news.html')+'?p='+p.id+(p.hash?'#'+p.hash:''),got=0;bt.type=cp.type='button';m.setAttribute('role','status');
  d.addEventListener('toggle',function(){if(!d.open||got)return;got=1;fetch('s/'+p.id+'.html',{method:'HEAD'}).then(function(r){if(r.ok)u=location.origin+'/s/'+p.id+'.html'}).catch(function(){})});
  function copy(){var ok=function(){m.textContent='주소를 복사했습니다. 카카오톡이나 문자에 붙여 넣으세요.'},no=function(){m.textContent=u};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,no);else no()}
  cp.onclick=copy;bt.onclick=function(){if(navigator.share)navigator.share({title:p.title,url:u}).catch(function(){});else copy()};
  if(!navigator.share)bt.hidden=true;w.appendChild(bt);w.appendChild(cp);w.appendChild(m);return w}
function admin(f){ADM=f;LS.forEach(function(x){f(x[0],x[1],x[2])})}
// 분류 단추: [[값,이름,판정 함수]]
function tabs(host,grid,L,start){host.textContent='';L.forEach(function(x){var n=[].filter.call(grid.children,function(c){return x[2](c)}).length;if(!n)return;var b=el('button','tab',x[1]+' '+n);b.type='button';b.setAttribute('aria-pressed','false');b.onclick=function(){[].forEach.call(host.children,function(z){var on=z===b;z.classList.toggle('on',on);z.setAttribute('aria-pressed',String(on))});[].forEach.call(grid.children,function(c){c.hidden=!x[2](c)})};host.appendChild(b);b._k=x[0]});
  var f=[].filter.call(host.children,function(b){return b._k===start})[0]||host.children[0];if(f)f.click();
  // 다른 분류에 있는 글로 바로 들어온 때에는 모두 보이게 한다
  var q=window.TALK_P||new URLSearchParams(location.search).get('p'),t=q&&grid.querySelector('[data-post="'+q+'"]');if(t&&t.hidden&&host.lastChild)host.lastChild.click()}
return {card:card,cover:cover,gift:gift,admin:admin,tabs:tabs,date:fd};
})();
