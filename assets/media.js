// 회원이 올린 사진: 비공개 저장소(member-media)에 두고, 화면에는 1시간짜리 서명 주소로만 보여 줍니다.
window.MM=(function(){
var B='member-media';
function ok(r){if(r.error)throw r.error;return r}
return {
  shrink:async function(f){if(!/^image\//.test(f.type))throw new Error('사진 파일만 올릴 수 있습니다.');
    var b=await createImageBitmap(f,{imageOrientation:'from-image'}),s=Math.min(1,1600/Math.max(b.width,b.height)),c=document.createElement('canvas');
    c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);
    return new Promise(function(r,j){c.toBlob(function(x){x?r(x):j(new Error('사진을 읽지 못했습니다.'))},'image/jpeg',.85)})},
  put:async function(sb,uid,blob,bk){var n=uid+'/'+crypto.randomUUID()+'.jpg';ok(await sb.storage.from(bk||B).upload(n,blob,{contentType:'image/jpeg'}));return n},
  drop:async function(sb,path,bk){if(path)await sb.storage.from(bk||B).remove([path])},
  // box 안의 <img data-mm="경로">에 서명 주소를 한꺼번에 넣는다
  paint:async function(sb,box,bk){var L=[].slice.call(box.querySelectorAll('img[data-mm]:not([src])'));if(!L.length)return;
    var P=L.map(function(i){return i.getAttribute('data-mm')}).filter(function(v,i,a){return a.indexOf(v)===i}),M={};
    for(var i=0;i<P.length;i+=200){var g=await sb.storage.from(bk||B).createSignedUrls(P.slice(i,i+200),3600);(g.data||[]).forEach(function(u){if(u.signedUrl)M[u.path]=u.signedUrl})}
    L.forEach(function(i){var u=M[i.getAttribute('data-mm')];if(u)i.src=u;else i.remove()})}
}})();
