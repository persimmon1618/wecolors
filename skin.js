/* Đời thường: chuẩn hoá tông + khớp da, môi theo ảnh mẫu (MediaPipe chạy tại máy), ghi thẳng vào LUT */
(()=>{
const MP='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14',GS='https://storage.googleapis.com/mediapipe-models/';
const OVAL=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109],
OUT=[61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185],IN=[78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191],
EYE=[[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246],[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398]];
let job;
const models=()=>job||(job=(async()=>{const v=await import(MP+'/vision_bundle.mjs'),fs=await v.FilesetResolver.forVisionTasks(MP+'/wasm');
 const get=p=>p.catch(()=>null),face=await get(v.FaceLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:GS+'face_landmarker/face_landmarker/float16/1/face_landmarker.task'},numFaces:5}));
 const seg=await get(v.ImageSegmenter.createFromOptions(fs,{baseOptions:{modelAssetPath:GS+'image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite'},outputCategoryMask:true,outputConfidenceMasks:false}));
 if(!face&&!seg)throw Error('không tải được mô hình');return{face,seg}})().catch(e=>{job=null;throw e}));
/* 0 nền, 1 da, 2 môi */
function regions(im,m){const{width:W,height:H}=im,c=cv(W,H);c.getContext('2d').putImageData(im,0,0);
 const faces=m.face?m.face.detect(c).faceLandmarks:[],R=new Uint8Array(W*H),P=m.seg?new Uint8Array(W*H):null;
 const paint=(f,shapes)=>{const t=cv(W,H),g=t.getContext('2d',{willReadFrequently:true});g.beginPath();for(const s of shapes){s.forEach((i,n)=>g[n?'lineTo':'moveTo'](f[i].x*W,f[i].y*H));g.closePath()}g.fill('evenodd');return g.getImageData(0,0,W,H).data};
 let got=false;if(m.seg){const r=m.seg.segment(c),k=r.categoryMask,a=k.getAsUint8Array();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=a[(y*k.height/H|0)*k.width+(x*k.width/W|0)];if(v)P[y*W+x]=1;if(v===2||v===3){R[y*W+x]=1;got=true}}r.close?.()}
 for(const f of faces){const oval=got?null:paint(f,[OVAL]),lips=paint(f,[OUT,IN]),eyes=paint(f,EYE);
  for(let i=0;i<W*H;i++){if(oval&&oval[i*4+3]>200)R[i]=1;if(eyes[i*4+3]>100)R[i]=0;if(lips[i*4+3]>128)R[i]=2}}
 return{R,P}}
/* cân tỉ lệ người/nền của ảnh mẫu theo ảnh gốc, để nền mẫu khác nhiều không kéo lệch màu */
window.balance=(Ref,Pr,Ps)=>{if(!Pr||!Ps)return null;const share=a=>a.reduce((s,v)=>s+v,0)/a.length,fs=share(Ps),fr=share(Pr);if(fs<.04||fs>.96||fr<.04||fr>.96||Math.abs(fs-fr)<.08)return null;
 const g=[[],[]],d=Ref.data;for(let i=0;i<Pr.length;i++)g[Pr[i]].push(i);const want=Math.max(fr*.35,Math.min(1-(1-fr)*.35,fs)),out=[],n=90000;
 [1-want,want].forEach((w,k)=>{const m=Math.round(n*w),a=g[k];for(let j=0;j<m;j++){const i=a[j*a.length/m|0]*4;out.push(toLab(d[i],d[i+1],d[i+2]))}});return out};
const q=(a,f)=>a[(a.length-1)*f|0],num=a=>a.sort((x,y)=>x-y),lim=(v,m)=>Math.max(-m,Math.min(m,v));
function stat(d,R,id){const L=[],A=[],B=[];for(let i=0;i<R.length;i++)if(R[i]===id){const c=toLab(d[i*4],d[i*4+1],d[i*4+2]);L.push(c[0]);A.push(c[1]);B.push(c[2])}
 if(L.length<R.length*(id===2?.0004:.004))return null;num(L);num(A);num(B);return{L:q(L,.5),a:q(A,.5),b:q(B,.5),w:q(L,.85)-q(L,.15)}}
/* tỉ lệ da/môi của từng nút LUT, tính từ màu ảnh gốc */
function weights(d,R){const n=N*N*N,all=new Float32Array(n),sk=new Float32Array(n),lp=new Float32Array(n),s=(N-1)/255;
 for(let i=0;i<R.length;i++){const p=[d[i*4]*s,d[i*4+1]*s,d[i*4+2]*s],o=p.map(v=>Math.min(N-2,v|0)),f=p.map((v,j)=>v-o[j]);
  for(let k=0;k<8;k++){const u=[k&1,k>>1&1,k>>2&1],w=u.reduce((t,b,j)=>t*(b?f[j]:1-f[j]),1),x=(o[2]+u[2])*N*N+(o[1]+u[1])*N+o[0]+u[0];all[x]+=w;if(R[i]===1)sk[x]+=w;if(R[i]===2)lp[x]+=w}}
 for(const a of[all,sk,lp])for(const st of[1,N,N*N]){const t=a.slice();for(let i=st;i<n-st;i++)a[i]=(t[i-st]+2*t[i]+t[i+st])/4}
 return i=>all[i]>1e-4?[sk[i]/all[i],lp[i]/all[i]]:[0,0]}
/* r là sai lệch Lab của một nút; đổi toàn bộ LUT theo fn */
const edit=(lut,fn)=>{const o=new Float32Array(lut.length);for(let k=0;k<lut.length;k+=3){const c=toLab(lut[k],lut[k+1],lut[k+2]),p=toRgb(...fn(c,k/3));for(let j=0;j<3;j++)o[k+j]=Math.max(0,Math.min(255,p[j]))}return o};
window.skinCore=(S,Rs,Ref,Rr,lut,K,keep)=>{const k=.35+.65*K,W=weights(S.data,Rs),render=l=>{const a=new Uint8ClampedArray(S.data);applyLut(a,l,1);return a};
 /* 1. độ sáng, tương phản toàn ảnh theo phân vị của mẫu */
 if(!keep){const Ls=d=>{const a=[];for(let i=0;i<d.length;i+=4*7)a.push(toLab(d[i],d[i+1],d[i+2])[0]);return num(a)},o=Ls(render(lut)),r=Ls(Ref.data),Q=[.02,.25,.5,.75,.98],
   x=[0,...Q.map(f=>q(o,f)),100],dy=[0,...Q.map(f=>lim((q(r,f)-q(o,f))*K,10)),0];
  const curve=L=>{let i=1;while(i<6&&x[i]<L)i++;const t=(L-x[i-1])/((x[i]-x[i-1])||1);return L+dy[i-1]+(dy[i]-dy[i-1])*Math.max(0,Math.min(1,t))};
  lut=edit(lut,(c,i)=>{const[s,l]=W(i),w=1-Math.min(1,s+l);return[c[0]+(curve(c[0])-c[0])*w,c[1],c[2]]})}
 /* 2. da và môi */
 const out=render(lut),T=[1,2].map(id=>{const r=stat(Ref.data,Rr,id),o=stat(out,Rs,id);return r&&o?{r,o,c:Math.max(.85,Math.min(1.18,(r.w+3)/(o.w+3)))}:null});
 if(!T[0]&&!T[1])return{lut,info:''};
 lut=edit(lut,(c,i)=>{const w=W(i),p=c.slice();T.forEach((t,n)=>{if(!t||w[n]<.02)return;const s=Math.min(1,w[n]*1.25)*k,{r,o}=t;
   if(!keep)p[0]+=lim(r.L+(c[0]-o.L)*t.c-c[0],16)*s;p[1]+=lim(r.a-o.a,n?20:14)*s;p[2]+=lim(r.b-o.b,n?18:14)*s});return p});
 const after=render(lut),info=T.map((t,n)=>{if(!t)return'';const a=stat(after,Rs,n+1),e=s=>Math.hypot(keep?0:s.L-t.r.L,s.a-t.r.a,s.b-t.r.b).toFixed(1);return(n?'môi ':'da ')+e(t.o)+' → '+e(a)}).filter(Boolean).join(', ');
 return{lut,info}};
window.skinMatch=async()=>{const lut=refLut,r=ref,b=base;if(!lut||!r||vid)return;say('Đang nhận diện da, môi… (lần đầu tải khoảng 20 MB)');
 try{const m=await models(),S=px(img,768),Ref=px(r,768),A=regions(S,m),B=regions(Ref,m);if(refLut!==lut||base!==b)return;
  const bal=balance(Ref,B.P,A.P),start=bal?refTable(sample(px(img,900).data),bal,'life',$('keep').checked):lut;
  const o=skinCore(S,A.R,Ref,B.R,start,$('near').value/100,$('keep').checked);refLut=o.lut;L=null;queue();
  say(o.info?'Đã khớp theo mẫu. Lệch màu (càng nhỏ càng sát): '+o.info+'.':'Đã chuẩn hoá tông. Không thấy da người ở cả hai ảnh.')}
 catch(e){say('Đã khớp màu cơ bản; chưa tải được bộ nhận diện da (cần mạng).')}};
})();
