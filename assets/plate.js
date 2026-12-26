// 명판 회원증: 스테인리스 판에 유성기어를 끼운 명판을 캔버스에 그린다.
// 잇수(태양 Zs, 유성 Zp, 링 Zr=Zs+2Zp, 유성 수 n)는 회원 번호로 정하고, 실제로 조립되는 조합만 쓴다.
window.PLATE=(function(){
var W=1600,H=1008,CX=431,CY=606,RP=218,TAU=Math.PI*2,INK='#12202F',SA='"Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif';
var SETS=[];for(var s=15;s<=42;s++)for(var p=12;p<=33;p++)for(var n=3;n<=5;n++){var r=s+2*p;
  if(r>=54&&r<=96&&(s+r)%n===0&&(s+p)*Math.sin(Math.PI/n)>p+2.6&&s>=p*.62&&s<=p*1.7)SETS.push([s,p,r,n])}
function gcd(a,b){return b?gcd(b,a%b):a}
var STEP=Math.floor(SETS.length*.618);while(gcd(STEP,SETS.length)!==1)STEP++;
function train(no){var t=SETS[(no*STEP)%SETS.length];return {s:t[0],p:t[1],r:t[2],n:t[3],i:1+t[2]/t[0]}}
function inv(a){return Math.tan(a)-a}
// 압력각 20도 인벌류트 이. add/ded는 모듈 배수
function gear(z,m,add,ded,lash){var r=z*m/2,rb=r*Math.cos(Math.PI/9),ra=r+add*m,rf=r-ded*m,h=Math.PI/(2*z)-lash/z+inv(Math.PI/9),P=new Path2D(),st=Math.max(rb,rf),N=6,i,k,a,q;
  function pt(R,A,first){var x=R*Math.cos(A),y=R*Math.sin(A);first?P.moveTo(x,y):P.lineTo(x,y)}
  function hw(R){return h-inv(Math.acos(Math.min(1,rb/R)))}
  for(i=0;i<z;i++){a=i*TAU/z;pt(rf,a-hw(st),i===0);for(k=0;k<=N;k++){q=st+(ra-st)*k/N;pt(q,a-hw(q))}for(k=N;k>=0;k--){q=st+(ra-st)*k/N;pt(q,a+hw(q))}pt(rf,a+hw(st));P.arc(0,0,rf,a+hw(st),a+TAU/z-hw(st))}
  P.closePath();return P}
function circ(r,x,y,ccw){var P=new Path2D();P.arc(x||0,y||0,r,0,TAU,!!ccw);return P}
function rnd(seed){return function(){seed=(seed*48271)%2147483647;return seed/2147483647}}
function conic(x,c,a,cx,cy){ // 선반으로 깎은 면의 빛
  if(!x.createConicGradient){var l=x.createLinearGradient(cx-200,cy-200,cx+200,cy+200);l.addColorStop(0,c[0]);l.addColorStop(.5,c[1]);l.addColorStop(1,c[0]);return l}
  var g=x.createConicGradient(a,cx,cy);for(var i=0;i<=8;i++)g.addColorStop(i/8,c[i%2]);return g}
var STEEL=['#F4F7F9','#8E9AA5'],DARK=['#D3DADF','#66727E'],BRASS=['#F6DEA6','#A9772B'];
function screw(x,cx,cy,R,a){x.save();x.translate(cx,cy);var g=x.createLinearGradient(0,-R*1.3,0,R*1.3);g.addColorStop(0,'rgba(10,20,30,.6)');g.addColorStop(1,'rgba(255,255,255,.85)');x.fillStyle=g;x.fill(circ(R*1.2));
  x.fillStyle=conic(x,STEEL,.6,0,0);x.fill(circ(R));x.lineWidth=R*.07;x.strokeStyle='rgba(20,32,45,.55)';x.stroke(circ(R*.97));x.strokeStyle='rgba(255,255,255,.7)';x.stroke(circ(R*.86));
  x.rotate(a);x.beginPath();for(var i=0;i<6;i++)x.lineTo(R*.5*Math.cos(i*TAU/6),R*.5*Math.sin(i*TAU/6));x.closePath();x.fillStyle='#0D1722';x.fill();x.lineWidth=R*.07;x.strokeStyle='rgba(255,255,255,.55)';x.stroke();x.restore()}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function face(x,p,t){ // 움직이지 않는 판과 글자
  var R=rnd(p.member_no*7919+13),i,g,c=document.createElement('canvas'),d;
  x.save();rr(x,0,0,W,H,46);x.clip();
  g=x.createLinearGradient(0,0,W,H);[[0,'#CDD4DA'],[.2,'#F3F5F7'],[.4,'#C4CCD3'],[.6,'#E9EDF0'],[.8,'#B4BEC7'],[1,'#CBD3D9']].forEach(function(s){g.addColorStop(s[0],s[1])});x.fillStyle=g;x.fillRect(0,0,W,H);
  [[90,.045],[16,.05],[3,.045]].forEach(function(q){c.width=q[0];c.height=H;d=c.getContext('2d');var im=d.createImageData(q[0],H);for(i=0;i<im.data.length;i+=4){var v=R();im.data[i]=im.data[i+1]=im.data[i+2]=v>.5?255:20;im.data[i+3]=Math.abs(v-.5)*2*255*q[1]*1.6}d.putImageData(im,0,0);x.imageSmoothingEnabled=true;x.drawImage(c,0,0,W,H)});
  // 모서리 면취
  [[0,'rgba(255,255,255,.95)','rgba(70,84,98,.95)',16],[15,'rgba(50,64,78,.55)','rgba(255,255,255,.9)',3]].forEach(function(e){g=x.createLinearGradient(0,0,W*.7,H);g.addColorStop(0,e[1]);g.addColorStop(1,e[2]);x.strokeStyle=g;x.lineWidth=e[3];rr(x,e[0],e[0],W-e[0]*2,H-e[0]*2,46-e[0]);x.stroke()});
  x.restore();
  [[70,70,.3],[W-70,70,1.1],[70,H-70,.8],[W-70,H-70,.1]].forEach(function(q){screw(x,q[0],q[1],25,q[2])});
  function txt(s,X,Y,size,w,o){o=o||{};x.textAlign=o.al||'left';if('letterSpacing' in x)x.letterSpacing=(o.ls||0)+'px';do{x.font=w+' '+size+'px '+SA;if(!o.max||x.measureText(s).width<=o.max)break;size-=2}while(size>24);
    x.fillStyle='rgba(255,255,255,.8)';x.fillText(s,X,Y+Math.max(1.5,size/50));x.fillStyle=INK;x.fillText(s,X,Y);if('letterSpacing' in x)x.letterSpacing='0px'}
  function line(X,Y,L,w){x.fillStyle='rgba(255,255,255,.75)';x.fillRect(X,Y+w,L,1.6);x.fillStyle=INK;x.fillRect(X,Y,L,w)}
  txt('부산대학교 기계동문회',128,136,60,800,{ls:-1});txt('PUSAN NATIONAL UNIVERSITY  MECHANICAL ENGINEERING ALUMNI',130,184,25,600,{ls:1.6,max:1320});line(128,218,1344,4);
  var A=782,B=690,no=String(p.member_no).padStart(4,'0'),dt=new Date(new Date(p.approved_at).getTime()+9*36e5),mo=model(p);
  function lab(k,e,X,Y){txt(k,X,Y,31,700);var w=x.measureText(k).width;txt(e,X+w+12,Y,24,600,{ls:.6})}
  lab('성명','NAME',A,284);txt(p.name,A-4,396,112,800,{max:B,ls:2});line(A,434,B,2);
  lab('제조번호','SERIAL NO.',A,488);txt(no,A-6,632,164,800,{ls:4});line(A,672,B,2);
  lab(mo[0],mo[2],A,726);txt(mo[1],A,800,66,800,{max:320});lab('승인','APPROVED',A+370,726);txt(dt.getUTCFullYear()+'. '+(dt.getUTCMonth()+1)+'.',A+370,800,66,800,{max:320});line(A,836,B,2);
  txt('유성기어  Zs '+t.s+'   Zp '+t.p+'   Zr '+t.r+'   n '+t.n+'   i '+t.i.toFixed(3),A,892,31,600,{max:B-40});
  return {no:no,mo:mo,dt:dt}
}
function model(p){if(p.kind==='staff'&&p.staff_title)return ['직함',p.staff_title,'TITLE'];var m=String(p.cohort||'').match(/\d{2,4}/);return ['형식',m?'ME-'+m[0].slice(-2):'ME','TYPE']}
function kit(t){var m=2*RP/t.r;return {m:m,sun:gear(t.s,m,1,1.25,.05),pl:gear(t.p,m,1,1.25,.05),ring:gear(t.r,m,1.25,1,-.05),rs:t.s*m/2,rp:t.p*m/2,a:(t.s+t.p)*m/2,out:290}}
function body(x,path,c,off,rot,cx,cy,hole){ // 기어 하나: 그림자, 깎은 면, 모따기. 빛은 돌지 않는다
  x.save();x.translate(cx,cy);var g=conic(x,c,off,0,0);x.rotate(rot);x.save();x.shadowColor='rgba(0,0,0,.65)';x.shadowBlur=16;x.shadowOffsetX=5;x.shadowOffsetY=9;x.fillStyle='#4C5661';x.fill(hole,'evenodd');x.restore();
  x.save();x.clip(hole,'evenodd');x.rotate(-rot);x.fillStyle=g;x.fillRect(-300,-300,600,600);x.restore();x.lineWidth=1.8;x.strokeStyle='rgba(10,18,28,.75)';x.stroke(hole);x.restore()}
function gears(x,t,k,th){ // th: 캐리어 각
  var i,ph,a,sr=th*(t.s+t.r)/t.s,R=k.out;
  x.save();x.translate(CX,CY);
  var g=x.createLinearGradient(-R,-R,R,R);g.addColorStop(0,'rgba(30,42,55,.9)');g.addColorStop(1,'rgba(255,255,255,.98)');x.fillStyle=g;x.fill(circ(R+13));
  x.fillStyle='#1B2733';x.fill(circ(R+5));x.fillStyle=conic(x,STEEL,.35,0,0);x.fill(circ(R));
  for(i=0;i<7;i++){x.lineWidth=.8;x.strokeStyle=i%2?'rgba(255,255,255,.35)':'rgba(20,32,45,.16)';x.stroke(circ(R-6-i*8))}
  // 링 기어 안쪽
  var rt=mesh(0,0,t)*t.p/t.r;x.save();x.rotate(rt);x.clip(k.ring);x.rotate(-rt);g=x.createRadialGradient(-40,-60,20,0,0,RP+14);g.addColorStop(0,'#22384F');g.addColorStop(1,'#07111C');x.fillStyle=g;x.fillRect(-300,-300,600,600);x.restore();
  x.save();x.rotate(rt);x.lineWidth=2.4;x.strokeStyle='rgba(8,16,26,.8)';x.stroke(k.ring);x.restore();
  for(i=0;i<8;i++){a=i*TAU/8+TAU/16;screw(x,264*Math.cos(a),264*Math.sin(a),11,a)}
  // 캐리어
  x.save();x.rotate(th);x.lineWidth=k.rp*.55;x.lineJoin='round';x.strokeStyle='#31465B';x.beginPath();for(i=0;i<t.n;i++)x.lineTo(k.a*Math.cos(i*TAU/t.n),k.a*Math.sin(i*TAU/t.n));x.closePath();x.stroke();x.lineWidth=2;x.strokeStyle='rgba(160,185,210,.35)';x.stroke();x.restore();
  for(i=0;i<t.n;i++){ph=th+i*TAU/t.n;a=mesh(ph,sr,t);var X=k.a*Math.cos(ph),Y=k.a*Math.sin(ph);body(x,k.pl,DARK,.9,a,X,Y,k.plH);
    x.save();x.translate(X,Y);x.fillStyle='#16222F';x.fill(circ(k.rp*.36));x.fillStyle=conic(x,STEEL,.2,0,0);x.fill(circ(k.rp*.3));x.fillStyle=conic(x,BRASS,.5,0,0);x.fill(circ(k.rp*.17));x.lineWidth=1.4;x.strokeStyle='rgba(10,18,28,.6)';x.stroke(circ(k.rp*.3));x.stroke(circ(k.rp*.17));x.restore()}
  body(x,k.sun,BRASS,.6,sr,0,0,k.sunH);x.lineWidth=2;x.strokeStyle='rgba(90,58,14,.5)';x.stroke(circ(k.rs*.68));x.strokeStyle='rgba(255,240,205,.7)';x.stroke(circ(k.rs*.68-2.2));
  x.restore()}
// 태양 기어의 이가 유성 기어의 골에 들어가도록 유성 기어의 각을 정한다
function mesh(ph,sr,t){return ph+Math.PI-TAU*(.5-(ph-sr)*t.s/TAU)/t.p}
function holes(k,t){var P=new Path2D(),i;P.addPath(k.pl);var q=k.rp*.62,h=k.rp*.12;for(i=0;i<6;i++){var a=i*TAU/6,c=new Path2D();c.arc(q*Math.cos(a),q*Math.sin(a),h,0,TAU);P.addPath(c)}k.plH=P;
  // 축 구멍과 키 홈
  var S=new Path2D(),b=k.rs*.38,w=b*.3,e=Math.asin(w/b),B=new Path2D();S.addPath(k.sun);B.moveTo(b*Math.cos(e),b*Math.sin(e));B.arc(0,0,b,e,TAU-e);B.lineTo(b*1.32,-w);B.lineTo(b*1.32,w);B.closePath();S.addPath(B);k.sunH=S}
async function mount(cv,p){
  var t=train(p.member_no),k=kit(t),x,bg=document.createElement('canvas'),th=-Math.PI/2,v=0,raf=0,last=0,goal=0;holes(k,t);
  try{await Promise.all([600,700,800].map(function(w){return document.fonts.load(w+' 60px "Pretendard Variable"',p.name+model(p)[1]+'부산대학교기계동문회성명제조번호형식직함승인유성기어 ABCDEFGHIJKLMNOPQRSTUVWXYZspri0123456789.-')}))}catch(e){}
  bg.width=cv.width=W;bg.height=cv.height=H;var I=face(bg.getContext('2d'),p,t);x=cv.getContext('2d');
  function draw(all){var o=k.out+20;if(all){x.clearRect(0,0,W,H);x.drawImage(bg,0,0)}else x.drawImage(bg,CX-o,CY-o,o*2,o*2,CX-o,CY-o,o*2,o*2);gears(x,t,k,th)}
  draw(true);
  cv.setAttribute('role','img');cv.setAttribute('aria-label','내 명판. 성명 '+p.name+', '+I.mo[0]+' '+I.mo[1]+', 제조번호 '+I.no+', 승인 '+I.dt.getUTCFullYear()+'년 '+(I.dt.getUTCMonth()+1)+'월. 유성기어 태양 '+t.s+'잇수, 유성 '+t.p+'잇수, 링 '+t.r+'잇수');
  // 처음 한 번, 그리고 누르거나 가리킬 때만 돌고 스스로 멈춘다
  function tick(now){var dt=Math.min(.05,(now-last)/1000||0);last=now;v+=((now<goal?.42:0)-v)*Math.min(1,dt*2.2);th+=v*dt;draw();if(now<goal||v>.004)raf=requestAnimationFrame(tick);else{v=0;raf=0}}
  function spin(ms){if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;goal=performance.now()+ms;if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
  cv.addEventListener('pointerenter',function(){spin(3500)});cv.addEventListener('click',function(){spin(3500)});spin(3500);return t}
return {mount:mount,train:train,count:SETS.length,_:{kit:kit,mesh:mesh,sets:SETS}}
})();
