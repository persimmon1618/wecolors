/* Chế độ "Đa màu": ghép theo nhóm chủ thể (trời, mây, cây, nước, đường, mảng sáng, mảng ấm) + họ màu.
   Không sửa thuật toán các chế độ cũ: chỉ bọc refTable, lutNow, process và chỉ chạy khi bảng màu mang nhãn .multi */
(()=>{
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(v,a,b)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t)};
/* Khớp đa màu: tông sáng + ám màu trung tính + ghép theo họ màu */
function hueFn(src,ref){
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(v,a,b)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t)},
  dang=(a,b)=>((a-b+540)%360)-180,D=180/Math.PI;
 const T=toneLut(src.map(v=>v[0]),ref.map(v=>v[0]));
 const tone=L=>{const i=Math.min(99,L|0),f=cl(L-i,0,1);return L+.7*(T[i]+(T[i+1]-T[i])*f-L)};
 const cast=p=>[20,55,85].map(c=>{let A=0,B=0,W=1e-9;for(const v of p){const w=Math.exp(-(((v[0]-c)/22)**2)-(Math.hypot(v[1],v[2])/12)**2);A+=v[1]*w;B+=v[2]*w;W+=w}return[A/W,B/W]});
 const cs=cast(src),cr=cast(ref),shift=cs.map((s,i)=>[cl(.7*(cr[i][0]-s[0]),-6,6),cl(.7*(cr[i][1]-s[1]),-6,6)]);
 const prep=p=>p.map(v=>[v[0],Math.hypot(v[1],v[2]),(Math.atan2(v[2],v[1])*D+360)%360]).filter(v=>v[1]>6);
 const S=prep(src),R=prep(ref);
 const stat=(p,h,n)=>{let W=0,x=0,y=0,C=0,L=0;for(const v of p){const d=dang(v[2],h);if(Math.abs(d)>60)continue;const w=Math.exp(-((d/25)**2))*ss(v[1],6,16);W+=w;x+=w*Math.cos(v[2]/D);y+=w*Math.sin(v[2]/D);C+=w*v[1];L+=w*v[0]}
  return{share:W/n,h:(Math.atan2(y,x)*D+360)%360,C:C/(W||1),L:L/(W||1)}};
 const tab=[];for(let h=0;h<360;h+=30){const s=stat(S,h,src.length),r=s.share>.002?stat(R,s.h,ref.length):null;
  if(!r||r.share<=0){tab.push([0,1,0]);continue}
  const conf=ss(Math.min(s.share,r.share),.002,.025)*Math.exp(-((dang(r.h,s.h)/35)**2));
  tab.push([conf*cl(dang(r.h,s.h),-16,16),1+conf*(cl(r.C/s.C,.75,1.3)-1),conf*cl(.5*(r.L-tone(s.L)),-8,8)])}
 return v=>{const L=v[0],C=Math.hypot(v[1],v[2]),h=(Math.atan2(v[2],v[1])*D+360)%360;
  let W=0,dh=0,g=0,dl=0;tab.forEach((t,i)=>{const w=Math.exp(-((dang(h,i*30)/22)**2));W+=w;dh+=w*t[0];g+=w*t[1];dl+=w*t[2]});dh/=W;g/=W;dl/=W;
  const k=ss(C,4,18),C2=C*(1+(g-1)*k),h2=(h+dh*k)/D,t=cl((L-20)/65,0,1)*2,i=Math.min(1,t|0),f=t-i,nk=1-ss(C,8,35)*.7,
   e=[0,1].map(n=>(shift[i][n]*(1-f)+shift[i+1][n]*f)*nk);
  return[cl(tone(L)+dl*k,0,100),C2*Math.cos(h2)+e[0],C2*Math.sin(h2)+e[1]]}}
function skyMask(data,w0,h0){
 const W=Math.min(450,w0),H=Math.round(h0*W/w0),n=W*H,P=new Float32Array(n*3);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=Math.min(w0-1,((x+.5)*w0/W)|0),Y=Math.min(h0-1,((y+.5)*h0/H)|0),i=(Y*w0+X)*4;P.set(toLab(data[i],data[i+1],data[i+2]),(y*W+x)*3)}
 const d=(i,j)=>Math.hypot(P[i*3]-P[j*3],P[i*3+1]-P[j*3+1],P[i*3+2]-P[j*3+2]);
 const skyish=i=>{const L=P[i*3],a=P[i*3+1],b=P[i*3+2],C=Math.hypot(a,b);return(L>30&&b<-6&&a<20)||(L>68&&C<22)||(L>55&&a<0&&b<0)};
 const M=new Uint8Array(n),q=[];
 for(let x=0;x<W;x++)for(let y=0;y<10;y+=3){const i=y*W+x;if(skyish(i)){M[i]=1;q.push(i)}}
 for(let k=0;k<q.length;k++){const i=q[k],x=i%W,y=i/W|0;for(const j of[x?i-1:-1,x<W-1?i+1:-1,y?i-W:-1,y<H-1?i+W:-1]){if(j<0||M[j])continue;if(d(i,j)<4.5&&skyish(j)){M[j]=1;q.push(j)}}}
 if(q.length<n*.03)return null;
 const row=[],has=new Array(H).fill(false);let low=0;
 for(let y=0;y<H;y++){let s=[0,0,0],c=0;for(let x=0;x<W;x++){const i=y*W+x;if(M[i]){for(let k=0;k<3;k++)s[k]+=P[i*3+k];c++}}if(c>W*.04){row[y]=s.map(v=>v/c);has[y]=true;low=y}}
 for(let y=0;y<=low;y++){let r=row[y];for(let k=1;!r&&k<H;k++)r=row[y-k]||row[y+k];for(let x=0;x<W;x++){const i=y*W+x;if(!M[i]&&Math.hypot(P[i*3]-r[0],P[i*3+1]-r[1],P[i*3+2]-r[2])<9)M[i]=1}}
 /* trời bị vật thể chắn ngang: dò tiếp xuống dưới theo màu trời của hàng trên, chỉ nhận điểm phẳng */
 {let r=row[low],miss=0;for(let y=low+1;r&&y<H&&miss<6;y++){const hit=[];for(let x=0;x<W;x++){const i=y*W+x;if(Math.hypot(P[i*3]-r[0],P[i*3+1]-r[1],P[i*3+2]-r[2])<8&&d(i,x<W-1?i+1:i-1)<5)hit.push(i)}
   if(hit.length<W*.06){miss++;continue}miss=0;const t=[0,0,0];for(const i of hit){M[i]=1;for(let k=0;k<3;k++)t[k]+=P[i*3+k]/hit.length}r=r.map((v,k)=>v+.5*(t[k]-v))}}
 /* guided filter theo độ sáng để mép lá, khung sắt mềm */
 const I=new Float32Array(n),m=Float32Array.from(M);for(let i=0;i<n;i++)I[i]=P[i*3]/100;
 const box=(a,r=4)=>{const t=new Float32Array(n),o=new Float32Array(n);for(let y=0;y<H;y++){let s=0,c=0;for(let x=-r;x<W;x++){if(x+r<W){s+=a[y*W+x+r];c++}if(x-r-1>=0){s-=a[y*W+x-r-1];c--}if(x>=0)t[y*W+x]=s/c}}
  for(let x=0;x<W;x++){let s=0,c=0;for(let y=-r;y<H;y++){if(y+r<H){s+=t[(y+r)*W+x];c++}if(y-r-1>=0){s-=t[(y-r-1)*W+x];c--}if(y>=0)o[y*W+x]=s/c}}return o};
 const mi=box(I),mm=box(m),cov=box(I.map((v,i)=>v*m[i])).map((v,i)=>v-mi[i]*mm[i]),vr=box(I.map(v=>v*v)).map((v,i)=>v-mi[i]*mi[i]),
  A=cov.map((v,i)=>v/(vr[i]+.002)),B=mm.map((v,i)=>v-A[i]*mi[i]),ma=box(A),mb=box(B);
 return{W,H,o:ma.map((a,i)=>Math.max(0,Math.min(1,a*I[i]+mb[i])))}}
/* phân tích một ảnh ở cỡ nhỏ: Lab, mặt nạ trời (kèm màu hai bên mép), độ vân, mảng xanh nước */
function scan(im){
 const k=Math.min(1,450/Math.max(im.width,im.height)),w=Math.max(8,Math.round(im.width*k)),h=Math.max(8,Math.round(im.height*k)),I=k<1?areaResize(im,w,h):im,n=w*h,
  L=new Float32Array(n*3);for(let i=0;i<n;i++)L.set(toLab(I.data[i*4],I.data[i*4+1],I.data[i*4+2]),i*3);
 const sum=(a,r)=>{const S=new Float64Array((w+1)*(h+1));for(let y=0;y<h;y++){let t=0;for(let x=0;x<w;x++){t+=a[y*w+x];S[(y+1)*(w+1)+x+1]=S[y*(w+1)+x+1]+t}}
  return(x,y)=>{const x0=Math.max(0,x-r),x1=Math.min(w,x+r+1),y0=Math.max(0,y-r),y1=Math.min(h,y+r+1);return S[y1*(w+1)+x1]-S[y0*(w+1)+x1]-S[y1*(w+1)+x0]+S[y0*(w+1)+x0]}},
  area=(x,y,r)=>(Math.min(w,x+r+1)-Math.max(0,x-r))*(Math.min(h,y+r+1)-Math.max(0,y-r));
 let mk=skyMask(I.data,w,h);const M=new Float32Array(n);
 if(mk){for(let y=0;y<h;y++)for(let x=0;x<w;x++)M[y*w+x]=mk.o[Math.min(mk.H-1,y*mk.H/h|0)*mk.W+Math.min(mk.W-1,x*mk.W/w|0)];
  /* trần/tường trắng ấm ở mép trên không phải trời */
  let b=0,l=0,c=0;for(let i=0;i<n;i++)if(M[i]>.9){l+=L[i*3];b+=L[i*3+2];c++}if(!c||(b/c>3&&l/c<85))M.fill(0)}
 const B=M.map(v=>v>.5?1:0),c3=sum(B,3),sk=new Float32Array(n),fg=new Float32Array(n);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const p=y*w+x,f=c3(x,y)/area(x,y,3);sk[p]=f>.999?1:0;fg[p]=f<.001?1:0}
 const pack=m=>[sum(m,12),...[0,1,2].map(c=>sum(m.map((v,i)=>v*L[i*3+c]),12))],Sk=pack(sk),Fg=pack(fg),A=Float32Array.from(B),SC=Float32Array.from(L),TC=Float32Array.from(L),band=new Uint8Array(n);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const p=y*w+x;if(sk[p]||fg[p])continue;const ns=Sk[0](x,y),nf=Fg[0](x,y);if(!ns||!nf)continue;
  const S=[1,2,3].map(c=>Sk[c](x,y)/ns),T=[1,2,3].map(c=>Fg[c](x,y)/nf);if(Math.hypot(S[0]-T[0],S[1]-T[1],S[2]-T[2])<10)continue;SC.set(S,p*3);TC.set(T,p*3);band[p]=1}
 /* khe trời lọt giữa tán lá */
 const row=[];let low=0;for(let y=0;y<h;y++){let c=0,t=[0,0,0];for(let x=0;x<w;x++){const p=y*w+x;if(sk[p]){c++;for(let j=0;j<3;j++)t[j]+=L[p*3+j]}}if(c>w*.05){row[y]=t.map(v=>v/c);low=y}}
 const gap=new Float32Array(h*3).fill(-999);for(let y=0;y<=low;y++){let r=row[y];for(let j=1;!r&&j<60;j++)r=row[y-j]||row[y+j];if(r)gap.set(r,y*3)}
 /* độ vân (cây, lá) và tỉ lệ xanh nước quanh điểm */
 const Y=new Float32Array(n);for(let i=0;i<n;i++)Y[i]=L[i*3];const m1=sum(Y,2),m2=sum(Y.map(v=>v*v),2),tex=new Float32Array(n),blu=new Float32Array(n);
 const bm=new Float32Array(n);for(let i=0;i<n;i++)bm[i]=L[i*3+2]<-6&&M[i]<.5?1:0;const bs=sum(bm,6);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const p=y*w+x,a=area(x,y,2),u=m1(x,y)/a;tex[p]=Math.sqrt(Math.max(0,m2(x,y)/a-u*u));blu[p]=bs(x,y)/area(x,y,6)}
 return{w,h,L,M,A,SC,TC,band,tex,blu,gap,low}}
/* độ thuộc nhóm của một điểm ảnh cảnh: cây, nước, đường, mảng sáng, mảng ấm */
const NAMES=['cây','nước','đường/đất','mảng sáng','mảng ấm'];
function member(L,a,b,tex,blu,y,o){const C=Math.hypot(a,b),h=Math.atan2(b,a)*57.29578;
 const plant=ss(h,70,95)*(1-ss(h,165,185))*ss(C,6,14)*ss(tex,2,7),
  water=ss(-b,5,14)*ss(blu,.35,.7)*ss(y,.35,.55),
  road=ss(y,.55,.72)*(1-ss(C,22,34))*(1-ss(L,72,85))*(1-plant)*(1-water),
  white=ss(L,68,80)*(1-ss(C,10,20)),
  warm=ss(C,22,36)*ss(h,-30,-5)*(1-ss(h,75,95));
 o[0]=plant;o[1]=water;o[2]=road;o[3]=white;o[4]=warm;const t=plant+water+road+white+warm;if(t>1)for(let i=0;i<5;i++)o[i]/=t;return o}
const Q=[.01,.05,.15,.3,.5,.7,.85,.95,.99],qs=v=>{v.sort((a,b)=>a-b);return Q.map(f=>v[(v.length-1)*f|0])},
 curve=(x,y)=>L=>{let i=1;while(i<x.length-1&&x[i]<L)i++;return y[i-1]+(y[i]-y[i-1])*cl((L-x[i-1])/((x[i]-x[i-1])||1),0,1)};
function parts(s){const fg=[],sky=[],o=[0,0,0,0,0];
 for(let y=0,p=0;y<s.h;y++)for(let x=0;x<s.w;x++,p++){const c=[s.L[p*3],s.L[p*3+1],s.L[p*3+2]];
  if(s.M[p]>.9)sky.push(c);else if(s.M[p]<.1){fg.push(c);c.w=member(...c,s.tex[p],s.blu[p],y/s.h,o).slice()}}
 return{fg,sky,n:s.w*s.h}}
const groups=(list,fn)=>NAMES.map((_,k)=>{let W=0,L=0,a=0,b=0;for(const c of list){const w=c.w[k];if(!w)continue;const v=fn?fn(c):c;W+=w;L+=w*v[0];a+=w*v[1];b+=w*v[2]}return{share:W/(list.length||1),L:L/(W||1),a:a/(W||1),b:b/(W||1)}});
/* công thức riêng cho một ảnh: tông chung + phần chỉnh thêm từng nhóm + trời */
function plan(s,R){const S=parts(s),found=[];
 const F=S.fg.length>200?S.fg:S.sky,G=R.fg.length>200?R.fg:R.sky,a0=qs(F.map(c=>c[0])),b0=qs(G.map(c=>c[0])),xs=[0,...a0,100],ys=[0,...a0.map((v,i)=>v+.6*(b0[i]-v)),100];
 for(let i=1;i<ys.length;i++){const d=xs[i]-xs[i-1];ys[i]=cl(ys[i],ys[i-1]+.6*d,ys[i-1]+1.6*d)}
 const tone=curve(xs,ys),band=p=>[15,45,75].map(c=>{let A=0,B=0,W=1e-9;for(const v of p){const w=Math.exp(-(((v[0]-c)/20)**2)-(Math.hypot(v[1],v[2])/20)**2);A+=v[1]*w;B+=v[2]*w;W+=w}return[A/W,B/W]}),
  cs=band(F),cr=band(G),hue=hueFn(F,G);
 const base=c=>{const t=cl((c[0]-15)/30,0,2),i=Math.min(1,t|0),f=t-i,m=hue(c),dk=Math.min(1,c[0]/12),
   e=[0,1].map(n=>((cr[i][n]-cs[i][n])*(1-f)+(cr[i+1][n]-cs[i+1][n])*f)*dk);
  return[cl(tone(c[0]),0,100),c[1]+.6*(m[1]-c[1])+.8*e[0],c[2]+.6*(m[2]-c[2])+.8*e[1]]};
 const gs=groups(S.fg,base),gr=groups(R.fg),D=gs.map((g,k)=>{const r=gr[k];if(g.share<.01||r.share<.01)return[0,0,0];found.push(NAMES[k]);
  const f=.7*ss(Math.min(g.share,r.share),.01,.04);return[cl(r.L-g.L,-10,10)*f,cl(r.a-g.a,-10,10)*f,cl(r.b-g.b,-10,10)*f]});
 /* trời và mây */
 let sky=null;if(S.sky.length>S.n*.03&&R.sky.length>R.n*.03){
  const isCloud=(c,m)=>ss(c[0],m+6,m+16)*(1-ss(Math.hypot(c[1],c[2]),14,26)),mid=p=>qs(p.map(c=>c[0]))[4],ms=mid(S.sky),mr=mid(R.sky);
  const make=(src,ref)=>{const a=qs(src.map(c=>c[0])),b=qs(ref.map(c=>c[0])),st=curve(a,b),m=b.map(l=>{let A=0,B=0,W=1e-9;for(const v of ref){const w=Math.exp(-(((v[0]-l)/3)**2));A+=v[1]*w;B+=v[2]*w;W+=w}return[A/W,B/W]}),
    A_=curve(b,m.map(v=>v[0])),B_=curve(b,m.map(v=>v[1]));return c=>{const L=st(c[0]);return[L,A_(L),B_(L)]}};
  const cs_=S.sky.filter(c=>isCloud(c,ms)>.5),cr_=R.sky.filter(c=>isCloud(c,mr)>.5),blue=make(S.sky,R.sky),cloud=cs_.length>S.n*.005&&cr_.length>R.n*.005?make(cs_,cr_):null;
  found.push('trời');if(cloud)found.push('mây');
  sky=c=>{const p=blue(c);if(!cloud)return p;const w=isCloud(c,ms);if(!w)return p;const q=cloud(c);return p.map((v,i)=>v+(q[i]-v)*w)}}
 return{base,D,sky,found}}
/* áp lên ảnh cỡ bất kỳ */
function apply(im,R,str,keepSky,keepL){
 const s=scan(im),P_=plan(s,R),{width:W,height:H,data:d}=im,out=new ImageData(W,H),o=out.data,G=33,step=(G-1)/255,
  /* bảng tra Lab gốc và Lab tông chung để chạy nhanh ở ảnh cỡ lớn */
  T=new Float32Array(G*G*G*6);
 for(let b=0,k=0;b<G;b++)for(let g=0;g<G;g++)for(let r=0;r<G;r++,k+=6){const c=toLab(r/step,g/step,b/step);T.set(c,k);T.set(P_.base(c),k+3)}
 const skyT=P_.sky&&(()=>{const t=new Float32Array(G*G*G*3);for(let k=0;k<G*G*G;k++)t.set(P_.sky([T[k*6],T[k*6+1],T[k*6+2]]),k*3);return t})();
 const v=new Float32Array(6),look=(r,g,b)=>{const x=r*step,y=g*step,z=b*step,i=Math.min(G-2,x|0),j=Math.min(G-2,y|0),l=Math.min(G-2,z|0),u=x-i,w=y-j,t=z-l;v.fill(0);
  for(let n=0;n<8;n++){const f=(n&1?u:1-u)*(n&2?w:1-w)*(n&4?t:1-t),k=((l+(n>>2&1))*G*G+(j+(n>>1&1))*G+i+(n&1))*6;for(let c=0;c<6;c++)v[c]+=f*T[k+c]}return v};
 const skyAt=c=>{const t=P_.sky(c);return[t[0]-c[0],t[1]-c[1],t[2]-c[2]]},m=[0,0,0,0,0],sx=(s.w-1)/(W-1||1),sy=(s.h-1)/(H-1||1);
 for(let y=0,i=0;y<H;y++){const gy=y*sy,j=Math.min(s.h-2,gy|0),fy=gy-j,ny=Math.round(gy);
  for(let x=0;x<W;x++,i+=4){const gx=x*sx,q=Math.min(s.w-2,gx|0),fx=gx-q,p=j*s.w+q,near=ny*s.w+Math.round(gx),
    at=a=>(a[p]*(1-fx)+a[p+1]*fx)*(1-fy)+(a[p+s.w]*(1-fx)+a[p+s.w+1]*fx)*fy;
   const c=look(d[i],d[i+1],d[i+2]),L0=c[0],a0=c[1],b0=c[2];let L=c[3],a=c[4],b=c[5];
   member(L0,a0,b0,at(s.tex),at(s.blu),y/H,m);
   for(let k=0;k<5;k++)if(m[k]){const e=P_.D[k];L+=m[k]*e[0];a+=m[k]*e[1];b+=m[k]*e[2]}
   if(P_.sky){let al=at(s.A);
    if(s.band[near]){const S=near*3,d0=s.SC[S]-s.TC[S],d1=s.SC[S+1]-s.TC[S+1],d2=s.SC[S+2]-s.TC[S+2];al=cl(((L0-s.TC[S])*d0+(a0-s.TC[S+1])*d1+(b0-s.TC[S+2])*d2)/(d0*d0+d1*d1+d2*d2),0,1)}
    if(al<.5&&ny<=s.low){const g=ny*3;if(s.gap[g]>-900){const w=cl((24-Math.hypot(L0-s.gap[g],a0-s.gap[g+1],b0-s.gap[g+2]))/12,0,1);if(w>al)al=w}}
    if(al>.003){const src=[L0,a0,b0];let dS,fg=[L,a,b];
     if(s.band[near]&&al<.99){const S=near*3,sc=[s.SC[S],s.SC[S+1],s.SC[S+2]],tc=[s.TC[S],s.TC[S+1],s.TC[S+2]],tn=P_.base(tc);dS=skyAt(sc).map(v=>v*(1-keepSky));
      fg=src.map((v,n)=>v+al*dS[n]+(1-al)*(tn[n]-tc[n]));L=fg[0];a=fg[1];b=fg[2]}
     else{const t=P_.sky(src),sk=src.map((v,n)=>t[n]+(v-t[n])*keepSky);L+=al*(sk[0]-L);a+=al*(sk[1]-a);b+=al*(sk[2]-b)}}}
   if(keepL)L=L0;
   const rgb=toRgb(L0+(L-L0)*str,a0+(a-a0)*str,b0+(b-b0)*str);o[i]=rgb[0];o[i+1]=rgb[1];o[i+2]=rgb[2];o[i+3]=d[i+3]}}
 out.found=P_.found;return out}
window.DaMau={scan,parts,apply};
/* ---- nối vào app ---- */
const oldTable=refTable,oldLut=lutNow,oldProcess=process,done=new WeakMap();
refTable=function(src,r,mode,keep){if(mode!=='multi')return oldTable(src,r,mode,keep);
 const R=parts(scan(px(ref,900))),all=R.fg.concat(R.sky),T=toneOf(all),lut=toneFix(makeLut(hueFn(src,r),keep),T,T.w);
 lut.multi=R;return lut};/* bảng tra này chỉ dùng cho video và công thức đã lưu */
lutNow=function(){if(!refLut?.multi||vid)return oldLut();const keep=refLut;refLut=null;try{return oldLut()||makeLut(x=>x,false)}finally{refLut=keep}};
process=function(im){const R=refLut?.multi;if(!R||vid||!+P.str)return oldProcess(im);/* độ mạnh 0 = ảnh gốc, khỏi phân tích */
 const str=P.str/100,sk=+$('sky').value/100,kl=$('keep').checked,key=[str,sk,kl].join();let c=done.get(im);
 if(!c||c.key!==key||c.R!==R){c={key,R,out:apply(im,R,str,sk,kl)};done.set(im,c);if(c.out.found.length)say('Đa màu, đã ghép: '+c.out.found.join(', ')+'.')}
 return oldProcess(copyIm(c.out))};
const row=$('sky').closest('label'),show_=()=>{row.hidden=$('mode').value!=='multi';$('near').closest('label').hidden=$('mode').value!=='life'};
$('mode').addEventListener('change',show_);show_();$('sky').oninput=()=>queue();
})();
