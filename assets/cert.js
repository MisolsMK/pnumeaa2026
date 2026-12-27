// 동문기업 인증 명판을 캔버스에 그린다. 인증번호 ÷ 100 = 마이크로미터 눈금(mm).
// 글자는 글자 칸이 아니라 실제로 보이는 경계를 왼쪽 선 150, 오른쪽 선 1550에 맞춘다.
window.CERT=(function(){
var TAU=Math.PI*2,SA='"Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif',LG=null;
function rnd(seed){return function(){seed=(seed*48271)%2147483647;return seed/2147483647}}
function conic(x,c,a,cx,cy){ // 선반으로 깎은 면의 빛
  if(!x.createConicGradient){var l=x.createLinearGradient(cx-200,cy-200,cx+200,cy+200);l.addColorStop(0,c[0]);l.addColorStop(.5,c[1]);l.addColorStop(1,c[0]);return l}
  var g=x.createConicGradient(a,cx,cy);for(var i=0;i<=8;i++)g.addColorStop(i/8,c[i%2]);return g}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function cv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function T(x,s,X0,Y,size,w,o){o=o||{};x.textAlign=o.al||'left';x.letterSpacing=(o.ls||0)+'px';do{x.font=w+' '+size+'px '+(o.f||SA);if(!o.max||x.measureText(s).width<=o.max)break;size-=2}while(size>18);
  if(o.hi){x.fillStyle=o.hi;x.fillText(s,X0+(o.dx||0),Y+(o.dy==null?1.8:o.dy))}x.fillStyle=o.c||'#12202F';x.fillText(s,X0,Y);var m=x.measureText(s).width;x.letterSpacing='0px';return m}
function pad(n){return String(n).padStart(4,'0')}
function noise(x,w,h,seed,cw,ch,a){var R=rnd(seed),c=cv(cw,ch),d=c.getContext('2d'),im=d.createImageData(cw,ch);for(var i=0;i<im.data.length;i+=4){var v=R();im.data[i]=im.data[i+1]=im.data[i+2]=v>.5?255:0;im.data[i+3]=Math.abs(v-.5)*510*a}d.putImageData(im,0,0);x.drawImage(c,0,0,w,h)}
function lin(x,a,b,c,d,s){var g=x.createLinearGradient(a,b,c,d);s.forEach(function(q){g.addColorStop(q[0],q[1])});return g}
var GS=[[0,'#5E420F'],[.14,'#C9A04C'],[.32,'#FFF7DB'],[.46,'#EBCD84'],[.72,'#A97C2E'],[1,'#4E360B']],SS=[[0,'#5F6A75'],[.16,'#C5CDD4'],[.34,'#FBFCFD'],[.5,'#D3DAE0'],[.74,'#97A2AD'],[1,'#454F5A']];
function logo(svg,col){return new Promise(function(r){var i=new Image();i.onload=i.onerror=function(){r(i)};i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace(/#005aa9|#ffffff|#005aaa|#00a650/gi,col).replace('<svg ','<svg data-x="" ').replace(/width="261"/,'width="1566"').replace(/height="135"/,'height="810"'))})}
function MT(x,s,size,w,ls){x.textAlign='left';x.letterSpacing=(ls||0)+'px';x.font=w+' '+size+'px '+SA;return x.measureText(s)}
function TI(x,s,p,size,w,o){o=Object.assign({},o);var ls=o.ls||0,max=o.max;delete o.max;var m=MT(x,s,size,w,ls);while(max&&m.actualBoundingBoxLeft+m.actualBoundingBoxRight>max&&size>18){size-=1;m=MT(x,s,size,w,ls)}
  var r=MT(x,p.ref||s,size,w,ls),X0=p.L!=null?p.L+m.actualBoundingBoxLeft:p.R-m.actualBoundingBoxRight,Y=p.base!=null?p.base:p.top!=null?p.top+r.actualBoundingBoxAscent:p.bot!=null?p.bot-r.actualBoundingBoxDescent:p.mid+(r.actualBoundingBoxAscent-r.actualBoundingBoxDescent)/2;
  o.al='left';T(x,s,X0,Y,size,w,o);return {L:X0-m.actualBoundingBoxLeft,R:X0+m.actualBoundingBoxRight,base:Y,size:size}}
function micro(x,cy,x0,px,no,cap,cap2,RR){var mm=no/100,xe=x0+(mm%25)*px,i,Q='#24190A';
  function cyl(a,b,r,s){x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=24;x.shadowOffsetY=16;x.fillStyle='#000';x.fillRect(a,cy-r,b-a,r*2);x.restore();x.fillStyle=lin(x,0,cy-r,0,cy+r,s);x.fillRect(a,cy-r,b-a,r*2);x.fillStyle='rgba(255,250,225,.75)';x.fillRect(a,cy-r,2,r*2);x.fillStyle='rgba(30,20,4,.55)';x.fillRect(b-2,cy-r,2,r*2)}
  cyl(Math.min(150,x0-80),x0-54,30,SS);cyl(x0-74,xe+10,86,GS);
  x.fillStyle=Q;x.fillRect(x0-34,cy-1.8,xe-x0+34,3.6);for(i=0;i<=(mm%25)*2+.001;i++){var X1=x0+i*px/2,up=i%2===0,l=up?(i%10===0?48:33):24;x.fillRect(X1-1.5,up?cy-l:cy,3,l);if(i%10===0&&X1+20<xe)T(x,String(i/2),X1,cy-55,28,800,{al:'center',c:Q})}
  var R=118,b0=xe,b1=xe+92,b2=xe+412,b3=xe+506;x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=26;x.shadowOffsetY=18;x.beginPath();x.moveTo(b0,cy-92);x.lineTo(b1,cy-R);x.lineTo(b2,cy-R);x.lineTo(b2,cy+R);x.lineTo(b1,cy+R);x.lineTo(b0,cy+92);x.closePath();x.fill();x.restore();x.fillStyle=lin(x,0,cy-R,0,cy+R,GS);x.fill();x.lineWidth=1.8;x.strokeStyle='rgba(40,26,4,.7)';x.stroke();x.beginPath();x.moveTo(b1,cy-R);x.lineTo(b1,cy+R);x.stroke();
  var rd=Math.round(no)%50;for(i=0;i<50;i++){var an=((i-rd)*7.2)*Math.PI/180;while(an>Math.PI)an-=TAU;while(an<-Math.PI)an+=TAU;if(Math.abs(an)>1.36)continue;var ln=i%5?.42:.66,s=-Math.sin(an);x.lineWidth=2.8*Math.max(.35,Math.cos(an));x.strokeStyle=Q;x.beginPath();x.moveTo(b0+1,cy+s*92);x.lineTo(b0+92*ln,cy+s*(92+26*ln));x.stroke();if(i%5===0&&Math.cos(an)>.35){x.save();x.translate(b1+36,cy+s*R);x.scale(1,Math.cos(an));T(x,String(i),0,10,29,800,{al:'center',c:Q});x.restore()}}
  x.save();x.beginPath();x.rect(b1+82,cy-R,196,R*2);x.clip();for(i=-24;i<60;i++){[[1.6,'rgba(50,32,4,.7)',0],[1,'rgba(255,240,195,.55)',1.6]].forEach(function(z){x.lineWidth=z[0];x.strokeStyle=z[1];x.beginPath();x.moveTo(b1+i*13+z[2],cy-R);x.lineTo(b1+i*13+R*2+z[2],cy+R);x.moveTo(b1+i*13+R*2+z[2],cy-R);x.lineTo(b1+i*13+z[2],cy+R);x.stroke()})}x.fillStyle=lin(x,0,cy-R,0,cy+R,[[0,'rgba(30,18,0,.5)'],[.33,'rgba(255,250,225,.28)'],[1,'rgba(30,18,0,.5)']]);x.fillRect(b1,cy-R,600,R*2);x.restore();
  cyl(b2,b3,62,SS);for(i=0;i<7;i++){x.fillStyle='rgba(15,28,42,.38)';x.fillRect(b2+13+i*11.5,cy-62,3,124)}
  TI(x,'눈금 '+mm.toFixed(2)+' mm',{R:RR,bot:cy-8,ref:'눈금'},34,700,{c:cap});TI(x,'인증번호 ÷ 100',{R:RR,top:cy+10,ref:'인증번호'},27,500,{c:cap2})}
function goldtxt(x,W,H){return lin(x,0,0,W*.8,H,[[0,'#FBE9B4'],[.3,'#D8B05A'],[.55,'#F7E2A3'],[.8,'#C2953F'],[1,'#EBCD86']])}
async function inlay(x,svg,a,b,w,col,dk,lt){var vb=/viewBox="([^"]*)"/.exec(svg)[1].split(/[ ,]+/),h=w*vb[3]/vb[2],F=await logo(svg,col),A=await logo(svg,dk),B=await logo(svg,lt);x.drawImage(B,a+1,b+1.5,w,h);x.drawImage(A,a-.7,b-.9,w,h);x.drawImage(F,a,b,w,h)}
async function face(D,svg,uni){var W=1700,H=1090,c=cv(W,H),x=c.getContext('2d'),sh='rgba(0,0,0,.75)',gt=goldtxt(x,W,H),o=function(p){return Object.assign({c:gt,hi:sh,dy:3,dx:2},p||{})};x.save();rr(x,0,0,W,H,34);x.clip();x.fillStyle=lin(x,0,0,W,H,[[0,'#17375C'],[.45,'#0A1D36'],[1,'#11304F']]);x.fillRect(0,0,W,H);noise(x,W,H,77,W/2,H/2,.035);var g=x.createRadialGradient(480,80,40,480,80,1000);g.addColorStop(0,'rgba(150,195,240,.2)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();
  x.lineWidth=26;x.strokeStyle=conic(x,['#FFF0BF','#A37728'],.4,W/2,H/2);rr(x,13,13,W-26,H-26,24);x.stroke();x.lineWidth=2;x.strokeStyle='#050D18';rr(x,27,27,W-54,H-54,14);x.stroke();x.lineWidth=2.6;x.strokeStyle=gt;rr(x,48,48,W-96,H-96,12);x.stroke();
  var A=150,B=1550,t0=120,t1=256,GO='#EFD189',d1='rgba(0,0,0,.7)',d2='rgba(0,0,0,.55)',wh='#F2F6FA',sub='#DCE6F0';
  await inlay(x,uni,A-4.7,t0-4.7,150,GO,d1,d2);x.fillStyle=gt;x.fillRect(322,t0,2.6,t1-t0);await inlay(x,svg,357-6.6,t0-5.6,287,GO,d1,d2);
  var tt=TI(x,'동문기업 인증',{L:678,top:t0},98,800,o({ls:-1})),en='CERTIFIED ALUMNI COMPANY',ls=0,m=MT(x,en,30,600,0);ls=(tt.R-tt.L-(m.actualBoundingBoxLeft+m.actualBoundingBoxRight))/(en.length-1);
  TI(x,en,{L:678,bot:t1,ref:'E'},30,600,o({ls:ls}));
  var og=lin(x,1294,0,B,0,[[0,'#E3BF6E'],[.5,'#F3DA97'],[1,'#DDB662']]);[['부산대학교',{L:1294,top:t0,ref:'부산대학교기계동문회'}],['기계동문회',{L:1294,bot:t1,ref:'부산대학교기계동문회'}]].forEach(function(q){var ls=0,m;for(var k=0;k<6;k++){m=MT(x,q[0],60,600,ls);ls+=(B-1294-(m.actualBoundingBoxLeft+m.actualBoundingBoxRight))/4}TI(x,q[0],q[1],60,600,o({ls:ls,c:og}))});
  micro(x,456.5,A+146+Math.max(0,10-D.no/100)*48.5,48.5,D.no,'#F3DDA0','#A9BED3',B);
  var cm=MT(x,'마이솔스',136,800,0);TI(x,D.co,{L:A,bot:657+cm.actualBoundingBoxAscent+cm.actualBoundingBoxDescent,ref:'마이솔스'},136,800,o({max:860}));TI(x,D.field,{L:A,bot:847,ref:'분야'},42,600,{c:sub,max:860});
  TI(x,'인증번호',{R:B,top:657},35,600,{c:sub});TI(x,pad(D.no),{R:B,bot:847,ref:'0'},186,800,o({ls:2,max:560}));
  x.fillStyle=gt;x.fillRect(A,891,B-A,3);TI(x,'대표 동문  '+D.rep+' '+D.coh,{L:A,bot:970,ref:'동문'},41,600,{c:wh});TI(x,'인증일  '+D.date,{R:B,bot:970,ref:'동문'},41,600,{c:wh});if(D.sample){var sw=210,sx=(A+B-sw)/2+70,sy=926;x.lineWidth=2.5;x.strokeStyle='#F0B9A6';rr(x,sx,sy,sw,50,25);x.stroke();var sm=MT(x,'시안 · 인증 전',29,700,0);TI(x,'시안 · 인증 전',{L:sx+(sw-sm.actualBoundingBoxLeft-sm.actualBoundingBoxRight)/2,mid:sy+25,ref:'시안'},29,700,{c:'#F6CDBE'})}return c}
function text(u){return fetch(u).then(function(r){if(!r.ok)throw new Error('로고를 읽지 못했습니다.');return r.text()})}
// c: certs 표의 한 줄
async function draw(cv0,c){
  var d=c.cert_on?c.cert_on.split('-'):null,D={no:c.no,co:c.company,rep:c.rep,coh:COH(c.cohort)+'학번',field:c.field,date:d?(+d[0])+'. '+(+d[1])+'.':'예정',sample:c.status!=='certified'};
  LG=LG||Promise.all([text('assets/logo-me.svg'),text('assets/logo-pnu.svg')]);var g;try{g=await LG}catch(e){LG=null;throw e}
  try{await Promise.all([500,600,700,800].map(function(w){return document.fonts.load(w+' 60px "Pretendard Variable"',D.co+D.rep+D.coh+D.field+'동문기업인증부산대학교기계동문회마이솔스분야눈금인증번호대표일예정시안전가 CERTIFIEDALUMNICOMPANYmm0123456789.÷·()')}))}catch(e){}
  var p=await face(D,g[0],g[1]);if(!cv0.isConnected&&cv0.dataset.off==null)return;cv0.width=p.width;cv0.height=p.height;cv0.getContext('2d').drawImage(p,0,0);
  cv0.setAttribute('role','img');cv0.setAttribute('aria-label','동문기업 인증 명판'+(D.sample?' 시안':'')+'. '+D.co+', '+D.field+', 인증번호 '+pad(D.no)+', 대표 동문 '+D.rep+' '+D.coh+', 인증일 '+D.date)}
return {draw:draw}
})();
