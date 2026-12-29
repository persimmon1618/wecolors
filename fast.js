/* Kéo mượt: trong lúc ngón tay còn giữ thì dựng bản nhẹ, thả tay mới dựng bản đầy đủ.
   Riêng "Độ mạnh mẫu": dựng sẵn hai đầu 0 và 100 rồi chỉ pha hai ảnh theo giá trị thanh kéo. */
(()=>{
const LV=[.35,.5,.65,.8,1];
let act='',lv=1,low=null,A=null,B=null,key=null,wait=0,idLut=null;
/* bảng màu thô 17 mức rồi nội suy lên 33 mức: nhanh hơn khoảng 6 lần, chỉ dùng lúc đang kéo */
function lutFast(){
 if(refLut?.multi&&!vid){const r=refLut;refLut=null;try{return lutFast()||(idLut=idLut||makeLut(x=>x,false))}finally{refLut=r}}
 if(neutral())return null;
 const M=17,a=new Float32Array(M*M*M*3),s=P.str/100;let k=0;
 for(let b=0;b<M;b++)for(let g=0;g<M;g++)for(let r=0;r<M;r++){const c=[r/16,g/16,b/16];
  if(refLut){const j=((b*N+g)*N+r)*6;for(let i=0;i<3;i++)c[i]+=s*(refLut[j+i]/255-c[i])}
  const o=grade(...c);for(let i=0;i<3;i++)a[k++]=o[i]*255}
 const out=new Float32Array(N*N*N*3);k=0;
 for(let b=0;b<N;b++)for(let g=0;g<N;g++)for(let r=0;r<N;r++){
  const b0=b>>1,b1=(b+1)>>1,g0=g>>1,g1=(g+1)>>1,r0=r>>1,r1=(r+1)>>1;
  const y0=(b0*M+g0)*M,y1=(b0*M+g1)*M,y2=(b1*M+g0)*M,y3=(b1*M+g1)*M,
   p=(y0+r0)*3,q=(y0+r1)*3,u=(y1+r0)*3,v=(y1+r1)*3,w=(y2+r0)*3,x=(y2+r1)*3,y=(y3+r0)*3,z=(y3+r1)*3;
  for(let c=0;c<3;c++)out[k++]=(a[p+c]+a[q+c]+a[u+c]+a[v+c]+a[w+c]+a[x+c]+a[y+c]+a[z+c])/8}
 return out}
window.lutFast=()=>refLut?.multi||!neutral()?lutFast():null;
const toCv=im=>{const c=cv(im.width,im.height);c.getContext('2d').putImageData(im,0,0);return c};
/* hai thanh pha được: độ mạnh mẫu và giữ màu trời */
const KNOB={str:[()=>P.str,v=>P.str=v],sky:[()=>+$('sky').value,v=>$('sky').value=v]};
let done=null;/* lần dựng đầy đủ gần nhất, để khỏi dựng lại một đầu */
/* mọi thứ ngoài thanh đang kéo mà làm đổi ảnh: đổi một thứ là phải dựng lại hai đầu */
const sig=n=>[n,src,refLut,spots,JSON.stringify(Object.entries(P).filter(e=>e[0]!==n&&e[0]!=='str')),n==='str'?+$('sky').value:P.str,$('mode').value,$('keep').checked,F.reduce((s,v)=>s+Math.abs(v),0)];
const eq=(a,b)=>!!a&&a.every((v,i)=>v===b[i]);
function ends(n){
 if(!src||vid||!refLut)return false;const k=sig(n);if(eq(key,k))return true;
 const[get,set]=KNOB[n],now=get(),l=L;
 const at=v=>{if(done&&done.v[n]===v&&eq(done.k[n],k))return toCv(done.im);set(v);L=lutNow();return toCv(process(src))};
 try{A=at(0);B=at(100);key=k}finally{set(now);L=l}return true}
const prepare=()=>{clearTimeout(wait);wait=setTimeout(()=>{if(!act&&tab==='ref'&&!$('work').hidden)ends('str')},250)};
function drawLow(g){
 const k=LV[lv],w=Math.max(2,Math.round(src.width*k)),h=Math.max(2,Math.round(src.height*k));
 if(!low||low.of!==src||low.w!==w){const c=cv(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(toCv(src),0,0,w,h);low={of:src,w,c,x,im:x.getImageData(0,0,w,h)}}
 const t=performance.now(),l=L;if(!L)L=lutFast();
 try{low.x.putImageData(process(low.im),0,0)}finally{L=l}
 g.drawImage(low.c,0,0,src.width,src.height);
 /* máy chậm thì tự hạ độ phân giải xem trước, máy nhanh thì nâng lên */
 const ms=performance.now()-t;if(ms>30&&lv>0)lv--;else if(ms<12&&lv<LV.length-1)lv++}
queue=function(){
 clearTimeout(hT);hT=setTimeout(snap,450);refView();cancelAnimationFrame(raf);
 raf=requestAnimationFrame(()=>{if(!src)return;
  if(vid){if(!act){L=L||lutNow();return vdraw()}const l=L;L=L||lutFast();vdraw();L=l;return}
  const g=$('v').getContext('2d');
  if(KNOB[act]&&ends(act)){g.drawImage(A,0,0);g.globalAlpha=KNOB[act][0]()/100;g.drawImage(B,0,0);g.globalAlpha=1;return}
  if(act)return drawLow(g);
  if(!L)L=lutNow();cur=process(src);g.putImageData(cur,0,0);done={im:cur,v:{str:P.str,sky:+$('sky').value},k:{str:sig('str'),sky:sig('sky')}};
  if(tab==='an'){clearTimeout(anT);anT=setTimeout(analyze,250)}
  if(tab==='ref'&&refLut)prepare()})};
addEventListener('pointerdown',e=>{const t=e.target;clearTimeout(wait);
 if(t.type==='range'&&(t.dataset.k||t.id==='sky'))act=t.dataset.k||t.id;else if(t.id==='cu'||(t.id==='v'&&tab==='shape'))act=t.id},true);
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{if(!act)return;act='';
 if(src&&tab!=='geo')queue()},true);
const show0=show;show=t=>{show0(t);if(t==='ref'&&refLut&&src)prepare()};
})();
