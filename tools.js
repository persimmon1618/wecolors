/* Xưởng sửa ảnh: xử lý ngay trên máy, không AI */
(()=>{
document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@700&family=Dancing+Script:wght@700&family=Lobster&family=Oswald:wght@600&family=Pacifico&family=Playfair+Display:wght@700&display=swap"><style>#zst{position:fixed;inset:0;z-index:999;background:#111;color:#eee;display:none;flex-direction:column;padding:env(safe-area-inset-top) 8px env(safe-area-inset-bottom)}#zst .r{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:4px 0}#zst button,#zst select,#zst input[type=text],#zst label{background:#222;color:#eee;border:1px solid #444;border-radius:20px;padding:8px 12px;font-size:14px}#zst .on{background:#f2c14e;color:#111}#zst main{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}#zst canvas{max-width:100%;max-height:100%;touch-action:none}#zst input[type=range]{width:120px}#zst main{overflow:hidden;touch-action:none;position:relative}#zst .tabs{flex-wrap:nowrap;overflow-x:auto}#zst [data-k]{flex:0 0 auto}#zst .top2 button,#zst .top2 label{padding:7px 9px;font-size:13px}#zw{position:absolute;inset:0;z-index:3;display:none;align-items:center;justify-content:center;background:#0008}#zw i{width:44px;height:44px;border:4px solid #f2c14e40;border-top-color:#f2c14e;border-radius:50%;animation:spin .7s linear infinite}</style>`);
const TABS={heal:'Xoá vật',bg:'Tách nền',back:'Nền mới',hide:'Che mờ',dbl:'Phơi sáng kép',text:'Chữ',sharp:'Làm nét',face:'Nắn mặt',make:'Trang điểm'};
const sel=(id,o)=>`<select id="${id}">${o.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>`,rg=(id,t,a,b,v)=>`<span>${t} <input type="range" id="${id}" min="${a}" max="${b}" value="${v}"></span>`,file=(id,t)=>`<label>${t}<input type="file" accept="image/*" id="${id}" hidden></label>`;
const OPT={heal:rg('zhs','Cọ',5,60,20)+'<span>Tô lên vật cần xoá rồi thả tay</span>',
bg:sel('zbm',[['wand','Chạm chọn màu nền'],['erase','Tẩy tay']])+rg('zbt','Độ rộng',5,100,30),
dbl:file('zdf','Chọn ảnh thứ 2')+sel('zdm',[['screen','Screen'],['lighten','Lighten'],['multiply','Multiply'],['overlay','Overlay']])+rg('zdo','Đậm',5,100,70)+rg('zdz','Cỡ',30,300,100)+'<span>Kéo trên ảnh để dời</span>',
back:sel('znm',[['blur','Làm mờ nền gốc'],['color','Màu'],['img','Ảnh khác'],['none','Chỉ mịn viền']])+'<input type="color" id="znc" value="#ffffff">'+file('znf','Chọn nền')+rg('zne','Mịn viền',0,8,2)+'<span>Tách nền trước</span>',
hide:sel('zhm',[['pix','Khảm ô'],['blur','Làm mờ']])+rg('zhz','Cọ',8,80,30),
text:'<input type="text" id="ztv" placeholder="Nhập chữ, chạm ảnh để đặt">'+sel('ztf',['Be Vietnam Pro','Playfair Display','Dancing Script','Pacifico','Lobster','Oswald'].map(f=>[f,f]))+rg('zts','Cỡ',2,30,8)+rg('ztr','Xoay',-180,180,0)+'<label><input type="checkbox" id="ztb" checked> Bóng</label>'+'<input type="color" id="ztc" value="#ffffff">',
sharp:rg('zsa','Độ nét',10,200,60),
face:sel('zfm',[['push','Kéo nắn (V-line, mũi, trán)'],['big','Chạm để to mắt/tròng'],['small','Chạm để thu nhỏ']])+rg('zfs','Vùng',10,250,70),
make:sel('zmm',[['multiply|.5','Son môi'],['multiply|.25','Má hồng'],['multiply|.35','Phấn mắt'],['color|.6','Đổi màu tròng'],['soft-light|.6|#ffffff','Làm nổi (highlight)'],['soft-light|.6|#000000','Làm chìm (tạo khối)']])+'<input type="color" id="zmc" value="#c8324f">'+rg('zms','Cọ',4,100,20)};
document.body.insertAdjacentHTML('beforeend',`<div id="zst"><div class="r top2"><button id="zsx">Đóng</button>${file('zso','Mở ảnh')}<button id="zsu">Hoàn tác</button><button id="zre">Làm lại</button><button id="zcm">Giữ xem gốc</button><button id="zsok" class="on">Áp dụng</button></div><main><canvas id="zsc"></canvas><div id="zw"><i></i></div></main><div class="r">${Object.values(OPT).map((h,i)=>`<div class="r o" data-t="${Object.keys(OPT)[i]}">${h}</div>`).join('')}</div><div class="r tabs">${Object.entries(TABS).map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div></div>`);
const q=id=>document.getElementById(id),st=q('zst'),c=q('zsc'),x=c.getContext('2d',{willReadFrequently:true});
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
let tab='heal',hist=[],pv=null,second=null,pos=null,down=null,mask=null,paint=null,redo=[],dirty=false,off=[0,0],bgImg=null,origC=null,pushed=false,fx=null,z=1,tx=0,ty=0,pinch=null,drag=null,pr=0,cmp=null,fc=null,sImg=null,own=false,back=[],sLut=null,sig='';
const PRE=['dbl','text','sharp','back'],P2=new Map();
const get=()=>x.getImageData(0,0,c.width,c.height),push=()=>{hist.push(get());if(hist.length>6)hist.shift();redo=[]},restore=()=>{if(pv){x.putImageData(pv,0,0);pv=null}};
const view=()=>c.style.transform=`translate(${tx}px,${ty}px) scale(${z})`;
const commit=()=>{if(!pv)return;hist.push(pv);if(hist.length>6)hist.shift();redo=[];pv=null;dirty=false;if(tab==='text'){q('ztv').value='';pos=null}if(tab==='dbl'){second=null;off=[0,0]}};
const later=()=>{if(!pr)pr=requestAnimationFrame(()=>{pr=0;preview()})};
const work=fn=>{q('zw').style.display='flex';requestAnimationFrame(()=>setTimeout(()=>{try{fn()}catch(e){alert('Lỗi: '+e.message)}q('zw').style.display='none'}))};
function setTab(k){if(dirty)commit();else restore();tab=k;st.querySelectorAll('.o').forEach(e=>e.style.display=e.dataset.t===k?'flex':'none');st.querySelectorAll('[data-k]').forEach(b=>b.className=b.dataset.k===k?'on':'');preview()}
function load(src,w,h){const k=Math.min(1,3000/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k);x.drawImage(src,0,0,c.width,c.height);origC=mk(c.width,c.height);origC.getContext('2d').drawImage(c,0,0);hist=[];redo=[];pv=null;pos=null;dirty=false;off=[0,0];z=1;tx=ty=0;view()}
const cover=(im,m=1,d=[0,0])=>{const k=Math.max(c.width/im.width,c.height/im.height)*m,w=im.width*k,h=im.height*k;x.drawImage(im,(c.width-w)/2+d[0],(c.height-h)/2+d[1],w,h)};
function backdrop(){const W=c.width,H=c.height,f=+q('zne').value,m=q('znm').value;
 if(f){if(!fc||fc.b!==pv||fc.f!==f){const d=get(),a=new Uint8ClampedArray(d.data.length);for(let i=0;i<a.length;i+=4)a[i]=a[i+1]=a[i+2]=d.data[i+3];box(a,W,H,f);for(let i=0;i<a.length;i+=4)d.data[i+3]=Math.min(d.data[i+3],a[i]);fc={b:pv,f,d}}x.putImageData(fc.d,0,0)}
 x.globalCompositeOperation='destination-over';
 if(m==='color'){x.fillStyle=q('znc').value;x.fillRect(0,0,W,H)}
 if(m==='img'&&bgImg)cover(bgImg);
 if(m==='blur'){let s=origC;for(const n of[4,6]){const t=mk(s.width/n|0||1,s.height/n|0||1);t.getContext('2d').drawImage(s,0,0,t.width,t.height);s=t}x.imageSmoothingQuality='high';x.drawImage(s,0,0,W,H)}}
function preview(){if(!PRE.includes(tab)||!c.width||!origC)return;if(!pv)pv=get();x.putImageData(pv,0,0);x.save();
 if(tab==='dbl'&&second){x.globalCompositeOperation=q('zdm').value;x.globalAlpha=q('zdo').value/100;cover(second,q('zdz').value/100,off)}
 if(tab==='text'&&q('ztv').value){const s=c.width*q('zts').value/100,f=`${s}px "${q('ztf').value}"`;document.fonts.load(f,q('ztv').value).then(l=>{if(l.length&&!document.fonts.check(f))preview()});x.font=f;x.fillStyle=q('ztc').value;x.textAlign='center';x.textBaseline='middle';x.translate(...(pos||[c.width/2,c.height/2]));x.rotate(q('ztr').value*Math.PI/180);if(q('ztb').checked){x.shadowColor='#000b';x.shadowBlur=s/6;x.shadowOffsetY=s/20}x.fillText(q('ztv').value,0,0)}
 if(tab==='back')backdrop();
 x.restore();if(tab==='sharp')sharpen(q('zsa').value/100)}
function sharpen(a){const d=get(),s=pv.data,w=c.width,h=c.height;for(let y=1;y<h-1;y++)for(let X=1;X<w-1;X++){const i=(y*w+X)*4;for(let k=0;k<3;k++){const j=i+k,v=s[j];d.data[j]=v+a*(v-(s[j-4]+s[j+4]+s[j-w*4]+s[j+w*4])/4)}}x.putImageData(d,0,0)}
/* xoá vật: lấp dần từ mép vào bằng mảng ảnh giống nhất ở gần */
/* vùng lớn thì lấp trên bản thu nhỏ rồi phóng lại, chỉ ghi vào vùng đã tô */
function heal(){let n=0;for(const v of mask)n+=v;const W=c.width,H=c.height,k=Math.min(1,Math.sqrt(50000/n));if(k===1){const im=get();fill(im,mask);return x.putImageData(im,0,0)}
 const s=mk(W*k|0,H*k|0),g=s.getContext('2d',{willReadFrequently:true});g.drawImage(c,0,0,s.width,s.height);const sm=g.getImageData(0,0,s.width,s.height),m=new Uint8Array(s.width*s.height);
 for(let i=0;i<mask.length;i++)if(mask[i])m[Math.min(s.height-1,(i/W|0)*k|0)*s.width+Math.min(s.width-1,(i%W)*k|0)]=1;
 fill(sm,m);g.putImageData(sm,0,0);const v=mk(W,H).getContext('2d',{willReadFrequently:true});v.imageSmoothingQuality='high';v.drawImage(s,0,0,W,H);const b=v.getImageData(0,0,W,H).data,a=get();for(let i=0;i<mask.length;i++)if(mask[i])a.data.set(b.subarray(i*4,i*4+4),i*4);x.putImageData(a,0,0)}
function fill(im,mask){const W=im.width,H=im.height,d=im.data,hole=mask.slice(),list=[];for(let i=0;i<W*H;i++)if(hole[i])list.push(i);
 const R=Math.max(30,Math.sqrt(list.length)*1.5|0),src=new Int32Array(W*H).fill(-1);let left=list;
 while(left.length){const edge=left.filter(i=>!hole[i-1]||!hole[i+1]||!hole[i-W]||!hole[i+W]);if(!edge.length)break;
  for(const i of edge){const px=i%W,py=i/W|0;let best=1e18,b=-1;
   const test=(sx,sy)=>{if(sx<3||sy<3||sx>=W-3||sy>=H-3||mask[sy*W+sx])return;let e=0,n=0;for(let v=-3;v<=3;v++)for(let u=-3;u<=3;u++){const t=(py+v)*W+px+u,s=(sy+v)*W+sx+u;if(px+u<0||px+u>=W||py+v<0||py+v>=H||hole[t])continue;if(mask[s]){e+=20000}for(let k=0;k<3;k++){const z=d[t*4+k]-d[s*4+k];e+=z*z}n++}if(n&&e/n<best){best=e/n;b=sy*W+sx}};
   for(const o of[-1,1,-W,W]){const s=src[i+o];if(s>=0)test((s-o)%W,(s-o)/W|0)}
   for(let k=0;k<90;k++)test(px+((Math.random()*2-1)*R|0),py+((Math.random()*2-1)*R|0));
   if(b>=0){d.copyWithin(i*4,b*4,b*4+4);src[i]=b}hole[i]=0}
  left=left.filter(i=>hole[i])}}
function wand(px,py){const W=c.width,H=c.height,im=get(),d=im.data,t=+q('zbt').value,i0=(py*W+px)*4,r=d[i0],g=d[i0+1],b=d[i0+2],seen=new Uint8Array(W*H),s=[py*W+px];
 while(s.length){const i=s.pop();if(seen[i])continue;seen[i]=1;const j=i*4;if(!d[j+3]||Math.hypot(d[j]-r,d[j+1]-g,d[j+2]-b)>t)continue;d[j+3]=0;if(i%W)s.push(i-1);if(i%W<W-1)s.push(i+1);if(i>=W)s.push(i-W);if(i<W*(H-1))s.push(i+W)}x.putImageData(im,0,0)}
/* nắn: ánh xạ ngược, nội suy song tuyến */
function warp(cx,cy,R,map){const W=c.width,H=c.height,a=get(),o=new ImageData(new Uint8ClampedArray(a.data),W,H);
 for(let y=Math.max(0,cy-R|0);y<Math.min(H,cy+R);y++)for(let X=Math.max(0,cx-R|0);X<Math.min(W,cx+R);X++){const r=Math.hypot(X-cx,y-cy)/R;if(r>=1)continue;let[u,v]=map(X,y,r);u=Math.min(W-1.001,Math.max(0,u));v=Math.min(H-1.001,Math.max(0,v));
  const i=u|0,j=v|0,fu=u-i,fv=v-j,p=(j*W+i)*4;for(let k=0;k<4;k++)o.data[(y*W+X)*4+k]=a.data[p+k]*(1-fu)*(1-fv)+a.data[p+4+k]*fu*(1-fv)+a.data[p+W*4+k]*(1-fu)*fv+a.data[p+W*4+4+k]*fu*fv}x.putImageData(o,0,0)}
const xy=e=>{const r=c.getBoundingClientRect(),k=c.width/r.width;return[Math.round((e.clientX-r.left)*k),Math.round((e.clientY-r.top)*k),k]};
function dab(px,py,k){
 if(tab==='hide'){x.save();x.beginPath();x.arc(px,py,q('zhz').value*k,0,7);x.clip();x.drawImage(fx,0,0);x.restore()}
 else if(tab==='heal'){const R=q('zhs').value*k;x.fillStyle='rgba(255,0,80,.25)';x.beginPath();x.arc(px,py,R,0,7);x.fill();for(let y=Math.max(1,py-R|0);y<Math.min(c.height-1,py+R);y++)for(let X=Math.max(1,px-R|0);X<Math.min(c.width-1,px+R);X++)if(Math.hypot(X-px,y-py)<R)mask[y*c.width+X]=1}
 else if(tab==='bg'){x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(px,py,q('zbt').value*k/2,0,7);x.fill();x.restore()}
 else{const[mode,a,fix]=q('zmm').value.split('|'),R=q('zms').value*k,p=paint.getContext('2d'),g=p.createRadialGradient(px,py,0,px,py,R),col=fix||q('zmc').value;g.addColorStop(0,col);g.addColorStop(.5,col+'cc');g.addColorStop(1,col+'00');p.fillStyle=g;p.fillRect(px-R,py-R,R*2,R*2);
  x.putImageData(hist[hist.length-1],0,0);x.save();x.globalCompositeOperation=mode;x.globalAlpha=+a;x.drawImage(paint,0,0);x.restore()}}
function start(e){if(!origC)return;const[px,py,k]=xy(e);
 if(tab==='text'||tab==='dbl'){drag=[px,py];if(tab==='text')pos=[px,py];dirty=true;return later()}
 if(PRE.includes(tab))return;push();pushed=true;
 if(tab==='bg'&&q('zbm').value==='wand')return wand(px,py);
 if(tab==='face'){const R=q('zfs').value*k,m=q('zfm').value;if(m==='push'){down=[px,py]}else{const s=m==='big'?.25:-.25;warp(px,py,R,(X,y,r)=>{const f=1-s*(1-r)**2;return[px+(X-px)*f,py+(y-py)*f]})}return}
 if(tab==='hide'){const n=Math.max(c.width,c.height)/60,t=mk(c.width/n|0||1,c.height/n|0||1);t.getContext('2d').drawImage(c,0,0,t.width,t.height);fx=mk(c.width,c.height);const f=fx.getContext('2d');f.imageSmoothingEnabled=q('zhm').value==='blur';f.drawImage(t,0,0,c.width,c.height)}
 if(tab==='heal')mask=new Uint8Array(c.width*c.height);if(tab==='make')paint=mk(c.width,c.height);down=[px,py];dab(px,py,k)}
function move(e){const[px,py,k]=xy(e);
 if(drag){if(tab==='text')pos=[px,py];else off=[off[0]+px-drag[0],off[1]+py-drag[1]];drag=[px,py];return later()}
 if(down&&tab!=='face'){const n=Math.ceil(Math.hypot(px-down[0],py-down[1])/(4*k))||1;for(let i=1;i<=n;i++)dab(down[0]+(px-down[0])*i/n|0,down[1]+(py-down[1])*i/n|0,k);down=[px,py]}}
function end(e){drag=null;pushed=false;if(!down)return;const[px,py,k]=xy(e),[ax,ay]=down;down=null;
 if(tab==='face')warp(px,py,q('zfs').value*k,(X,y,r)=>{const f=(1-r*r)**2;return[X-(px-ax)*f,y-(py-ay)*f]});
 if(tab==='heal')work(()=>{x.putImageData(hist[hist.length-1],0,0);heal()})}
/* một ngón: sửa; hai ngón: phóng và dời ảnh */
const M=c.parentElement,two=()=>{const[a,b]=[...P2.values()],r=M.getBoundingClientRect();return{d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,x:(a[0]+b[0])/2-r.left-r.width/2,y:(a[1]+b[1])/2-r.top-r.height/2}};
M.onpointerdown=e=>{try{M.setPointerCapture(e.pointerId)}catch(_){}P2.set(e.pointerId,[e.clientX,e.clientY]);
 if(P2.size===2){if(pushed){x.putImageData(hist.pop(),0,0);pushed=false}down=drag=null;pinch={...two(),z,tx,ty};return}
 if(P2.size===1&&!pinch&&e.target===c)start(e)};
M.onpointermove=e=>{if(!P2.has(e.pointerId))return;P2.set(e.pointerId,[e.clientX,e.clientY]);if(!pinch)return move(e);if(P2.size<2)return;const n=two();z=Math.min(8,Math.max(1,pinch.z*n.d/pinch.d));const s=z/pinch.z;tx=z>1?n.x-(pinch.x-pinch.tx)*s:0;ty=z>1?n.y-(pinch.y-pinch.ty)*s:0;view()};
M.onpointerup=M.onpointercancel=e=>{if(!P2.delete(e.pointerId))return;if(pinch){if(!P2.size)pinch=null;return}end(e)};
const open=(f,done)=>{if(!f)return;const i=new Image();i.onload=()=>{done(i);URL.revokeObjectURL(i.src)};i.src=URL.createObjectURL(f)};
q('zso').onchange=e=>open(e.target.files[0],i=>{own=true;load(i,i.width,i.height);setTab(tab)});
q('zdf').onchange=e=>open(e.target.files[0],i=>{second=i;dirty=true;preview()});
q('znf').onchange=e=>open(e.target.files[0],i=>{bgImg=i;q('znm').value='img';dirty=true;preview()});
st.addEventListener('input',e=>{if(e.target.type!=='file'&&PRE.includes(tab)){dirty=true;later()}});
st.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>setTab(b.dataset.k));
q('zsu').onclick=()=>{if(pv&&dirty){restore();dirty=false;return}restore();const h=hist.pop();if(h){redo.push(get());x.putImageData(h,0,0)}};
q('zre').onclick=()=>{restore();dirty=false;const h=redo.pop();if(h){hist.push(get());x.putImageData(h,0,0)}};
q('zcm').onpointerdown=()=>{if(!origC)return;cmp=get();x.clearRect(0,0,c.width,c.height);x.drawImage(origC,0,0)};
q('zcm').onpointerup=q('zcm').onpointercancel=q('zcm').onpointerleave=()=>{if(cmp){x.putImageData(cmp,0,0);cmp=null}};
q('zsx').onclick=()=>{if(dirty)commit();else restore();st.style.display='none';if(hist.length)say('Phần sửa chưa Áp dụng vẫn giữ trong Xưởng.')};
document.getElementById('save').insertAdjacentHTML('afterend','<button id="studio" class="go">Xưởng sửa ảnh</button>');
/* giữ phần đang sửa khi đóng rồi mở lại */
const now=()=>[JSON.stringify(P),spots.length,F&&F.reduce((a,v)=>a+Math.abs(v),0)].join();
/* dựng ảnh màn chính (đã áp màu); giữ vùng trong suốt nếu có */
function grab(max){const[a,ax]=full(max);if(base&&base.cut){ax.clearRect(0,0,a.width,a.height);ax.drawImage(img,0,0,a.width,a.height)}
 const im=ax.getImageData(0,0,a.width,a.height);if(!(base&&base.cut)&&!im.data[3])throw new Error('Máy không đủ bộ nhớ');L=L||lutNow();ax.putImageData(process(im),0,0);return a}
document.getElementById('studio').onclick=()=>{st.style.display='flex';setTab(tab);if(!img||(img===sImg&&refLut===sLut&&now()===sig))return;
 const keep=hist.length&&!confirm('Ảnh ở màn chính đã đổi. Lấy ảnh mới và bỏ phần đang sửa?');sImg=img;sLut=refLut;sig=now();
 if(keep){own=true;return}work(()=>{const a=grab(3000);load(a,a.width,a.height);own=false;setTab(tab)})};
/* Áp dụng: đưa phần sửa về màn chính. Chỉ vùng đã sửa lấy từ Xưởng, vùng còn lại giữ nguyên độ phân giải gốc */
function apply(){if(!origC){st.style.display='none';return}if(pv)commit();
 const W0=c.width,H0=c.height,cur=get().data,o=origC.getContext('2d').getImageData(0,0,W0,H0).data,m=new ImageData(W0,H0);let n=0,cut=false;
 for(let i=0;i<cur.length;i+=4){if(cur[i+3]<250)cut=true;if(Math.abs(cur[i]-o[i])>2||Math.abs(cur[i+1]-o[i+1])>2||Math.abs(cur[i+2]-o[i+2])>2||Math.abs(cur[i+3]-o[i+3])>2){m.data[i+3]=255;n++}}
 if(!n&&!own){st.style.display='none';return}
 if(vid&&!confirm('Đang sửa video: Áp dụng sẽ biến khung hình này thành ảnh. Tiếp tục?'))return;
 let out;if(own){out=mk(W0,H0);out.getContext('2d').drawImage(c,0,0)}
 else{out=grab(1e9);const W=out.width,H=out.height,mc=mk(W0,H0),r=mk(W,H),g=r.getContext('2d'),t=out.getContext('2d');mc.getContext('2d').putImageData(m,0,0);
  g.drawImage(c,0,0,W,H);g.globalCompositeOperation='destination-in';g.drawImage(mc,0,0,W,H);
  t.globalCompositeOperation='destination-out';t.drawImage(mc,0,0,W,H);t.globalCompositeOperation='lighter';t.drawImage(r,0,0);t.globalCompositeOperation='source-over';r.width=0}
 out.cut=cut;snap();
 back.push({out,base,P:{...P},G:{...G},F:F&&F.slice(),spots:spots.slice(),refLut,ref,refS,noiseInfo,H:H_});if(back.length>2)back.shift();
 base=out;$('v').hidden=$('work').hidden=false;fresh();if(cut)$('fmt').value='png';
 hist=[];redo=[];own=false;sImg=null;origC=null;st.style.display='none';say('Đã áp dụng. Chỉnh tiếp hoặc bấm Lưu ảnh.')}
q('zsok').onclick=()=>work(()=>apply());
/* hoàn tác ở màn chính lùi được cả bước Áp dụng */
const snap0=snap,undo0=$('ub').onclick;
snap=()=>{snap0();if(back.length&&back[back.length-1].out!==base)back=[];if(back.length)$('ub').disabled=false};
$('ub').onclick=()=>{snap();if(H_.length>1||!back.length)return undo0();
 const b=back.pop();base=b.base;P=b.P;G=b.G;refLut=b.refLut;ref=b.ref;refS=b.refS;noiseInfo=b.noiseInfo;L=null;setup();F=b.F;spots=b.spots;H_=b.H;hB=base;show('light');queue();say('Đã hoàn tác bước Áp dụng.')};
/* ảnh đã tách nền: xuất PNG giữ nền trong suốt */
const exp=$('save').onclick;
$('save').onclick=()=>{if(vid||!(base&&base.cut)||$('fmt').value!=='png')return exp();say('Đang xuất ảnh cỡ gốc, vui lòng chờ…');
 setTimeout(()=>{try{grab(1e9).toBlob(b=>b?save('anh-da-chinh.png',b):say('Máy không đủ bộ nhớ để xuất cỡ này.'),'image/png')}catch(e){say('Máy không đủ bộ nhớ để xuất cỡ gốc.')}},50)};
})();
