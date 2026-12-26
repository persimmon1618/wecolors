/* Xưởng sửa ảnh: xử lý ngay trên máy, không AI */
(()=>{
document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@700&family=Dancing+Script:wght@700&family=Lobster&family=Oswald:wght@600&family=Pacifico&family=Playfair+Display:wght@700&display=swap"><style>#zst{position:fixed;inset:0;z-index:999;background:#111;color:#eee;display:none;flex-direction:column;padding:env(safe-area-inset-top) 8px env(safe-area-inset-bottom)}#zst .r{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:4px 0}#zst button,#zst select,#zst input[type=text],#zst label{background:#222;color:#eee;border:1px solid #444;border-radius:20px;padding:8px 12px;font-size:14px}#zst .on{background:#f2c14e;color:#111}#zst main{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}#zst canvas{max-width:100%;max-height:100%;touch-action:none}#zst input[type=range]{width:120px}</style>`);
const TABS={heal:'Xoá vật',bg:'Tách nền',dbl:'Phơi sáng kép',text:'Chữ',sharp:'Làm nét',face:'Nắn mặt',make:'Trang điểm'};
const sel=(id,o)=>`<select id="${id}">${o.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>`,rg=(id,t,a,b,v)=>`<span>${t} <input type="range" id="${id}" min="${a}" max="${b}" value="${v}"></span>`,file=(id,t)=>`<label>${t}<input type="file" accept="image/*" id="${id}" hidden></label>`;
const OPT={heal:rg('zhs','Cọ',5,60,20)+'<span>Tô lên vật cần xoá rồi thả tay</span>',
bg:sel('zbm',[['wand','Chạm chọn màu nền'],['erase','Tẩy tay']])+rg('zbt','Độ rộng',5,100,30),
dbl:file('zdf','Chọn ảnh thứ 2')+sel('zdm',[['screen','Screen'],['lighten','Lighten'],['multiply','Multiply'],['overlay','Overlay']])+rg('zdo','Đậm',5,100,70),
text:'<input type="text" id="ztv" placeholder="Nhập chữ, chạm ảnh để đặt">'+sel('ztf',['Be Vietnam Pro','Playfair Display','Dancing Script','Pacifico','Lobster','Oswald'].map(f=>[f,f]))+rg('zts','Cỡ',2,30,8)+'<input type="color" id="ztc" value="#ffffff">',
sharp:rg('zsa','Độ nét',10,200,60),
face:sel('zfm',[['push','Kéo nắn (V-line, mũi, trán)'],['big','Chạm để to mắt/tròng'],['small','Chạm để thu nhỏ']])+rg('zfs','Vùng',10,250,70),
make:sel('zmm',[['multiply|.5','Son môi'],['multiply|.25','Má hồng'],['multiply|.35','Phấn mắt'],['color|.6','Đổi màu tròng'],['soft-light|.6|#ffffff','Làm nổi (highlight)'],['soft-light|.6|#000000','Làm chìm (tạo khối)']])+'<input type="color" id="zmc" value="#c8324f">'+rg('zms','Cọ',4,100,20)};
document.body.insertAdjacentHTML('beforeend',`<div id="zst"><div class="r"><button id="zsx">Đóng</button>${file('zso','Mở ảnh')}<button id="zsu">Hoàn tác</button><button id="zsok" class="on">Áp dụng</button><button id="zss">Lưu</button></div><main><canvas id="zsc"></canvas></main><div class="r">${Object.values(OPT).map((h,i)=>`<div class="r o" data-t="${Object.keys(OPT)[i]}">${h}</div>`).join('')}</div><div class="r">${Object.entries(TABS).map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div></div>`);
const q=id=>document.getElementById(id),st=q('zst'),c=q('zsc'),x=c.getContext('2d',{willReadFrequently:true});
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
let tab='heal',hist=[],base=null,second=null,pos=null,down=null,mask=null,paint=null;
const get=()=>x.getImageData(0,0,c.width,c.height),push=()=>{hist.push(get());if(hist.length>8)hist.shift()},restore=()=>{if(base){x.putImageData(base,0,0);base=null}};
function setTab(k){restore();tab=k;st.querySelectorAll('.o').forEach(e=>e.style.display=e.dataset.t===k?'flex':'none');st.querySelectorAll('[data-k]').forEach(b=>b.className=b.dataset.k===k?'on':'');q('zsok').hidden=!['dbl','text','sharp'].includes(k);preview()}
function load(src,w,h){const k=Math.min(1,2000/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k);x.drawImage(src,0,0,c.width,c.height);hist=[];base=null;pos=null}
function preview(){if(!['dbl','text','sharp'].includes(tab)||!c.width)return;if(!base)base=get();x.putImageData(base,0,0);x.save();
 if(tab==='dbl'&&second){const k=Math.max(c.width/second.width,c.height/second.height),w=second.width*k,h=second.height*k;x.globalCompositeOperation=q('zdm').value;x.globalAlpha=q('zdo').value/100;x.drawImage(second,(c.width-w)/2,(c.height-h)/2,w,h)}
 if(tab==='text'&&q('ztv').value){const s=c.width*q('zts').value/100,f=`${s}px "${q('ztf').value}"`;document.fonts.load(f,q('ztv').value).then(l=>{if(l.length&&!document.fonts.check(f))preview()});x.font=f;x.fillStyle=q('ztc').value;x.textAlign='center';x.textBaseline='middle';x.fillText(q('ztv').value,...(pos||[c.width/2,c.height/2]))}
 x.restore();if(tab==='sharp')sharpen(q('zsa').value/100)}
function sharpen(a){const d=get(),s=base.data,w=c.width,h=c.height;for(let y=1;y<h-1;y++)for(let X=1;X<w-1;X++){const i=(y*w+X)*4;for(let k=0;k<3;k++){const j=i+k,v=s[j];d.data[j]=v+a*(v-(s[j-4]+s[j+4]+s[j-w*4]+s[j+w*4])/4)}}x.putImageData(d,0,0)}
/* xoá vật: lấp dần từ mép vào bằng mảng ảnh giống nhất ở gần */
function heal(){const W=c.width,H=c.height,im=get(),d=im.data,hole=mask.slice(),list=[];for(let i=0;i<W*H;i++)if(hole[i])list.push(i);if(list.length>60000)return alert('Vùng tô lớn quá, hãy xoá từng phần.');
 const R=Math.max(30,Math.sqrt(list.length)*1.5|0),src=new Int32Array(W*H).fill(-1);let left=list;
 while(left.length){const edge=left.filter(i=>!hole[i-1]||!hole[i+1]||!hole[i-W]||!hole[i+W]);if(!edge.length)break;
  for(const i of edge){const px=i%W,py=i/W|0;let best=1e18,b=-1;
   const test=(sx,sy)=>{if(sx<3||sy<3||sx>=W-3||sy>=H-3||mask[sy*W+sx])return;let e=0,n=0;for(let v=-3;v<=3;v++)for(let u=-3;u<=3;u++){const t=(py+v)*W+px+u,s=(sy+v)*W+sx+u;if(px+u<0||px+u>=W||py+v<0||py+v>=H||hole[t])continue;if(mask[s]){e+=20000}for(let k=0;k<3;k++){const z=d[t*4+k]-d[s*4+k];e+=z*z}n++}if(n&&e/n<best){best=e/n;b=sy*W+sx}};
   for(const o of[-1,1,-W,W]){const s=src[i+o];if(s>=0)test((s-o)%W,(s-o)/W|0)}
   for(let k=0;k<90;k++)test(px+((Math.random()*2-1)*R|0),py+((Math.random()*2-1)*R|0));
   if(b>=0){d.copyWithin(i*4,b*4,b*4+4);src[i]=b}hole[i]=0}
  left=left.filter(i=>hole[i])}x.putImageData(im,0,0)}
function wand(px,py){const W=c.width,H=c.height,im=get(),d=im.data,t=+q('zbt').value,i0=(py*W+px)*4,r=d[i0],g=d[i0+1],b=d[i0+2],seen=new Uint8Array(W*H),s=[py*W+px];
 while(s.length){const i=s.pop();if(seen[i])continue;seen[i]=1;const j=i*4;if(!d[j+3]||Math.hypot(d[j]-r,d[j+1]-g,d[j+2]-b)>t)continue;d[j+3]=0;if(i%W)s.push(i-1);if(i%W<W-1)s.push(i+1);if(i>=W)s.push(i-W);if(i<W*(H-1))s.push(i+W)}x.putImageData(im,0,0)}
/* nắn: ánh xạ ngược, nội suy song tuyến */
function warp(cx,cy,R,map){const W=c.width,H=c.height,a=get(),o=new ImageData(new Uint8ClampedArray(a.data),W,H);
 for(let y=Math.max(0,cy-R|0);y<Math.min(H,cy+R);y++)for(let X=Math.max(0,cx-R|0);X<Math.min(W,cx+R);X++){const r=Math.hypot(X-cx,y-cy)/R;if(r>=1)continue;let[u,v]=map(X,y,r);u=Math.min(W-1.001,Math.max(0,u));v=Math.min(H-1.001,Math.max(0,v));
  const i=u|0,j=v|0,fu=u-i,fv=v-j,p=(j*W+i)*4;for(let k=0;k<4;k++)o.data[(y*W+X)*4+k]=a.data[p+k]*(1-fu)*(1-fv)+a.data[p+4+k]*fu*(1-fv)+a.data[p+W*4+k]*(1-fu)*fv+a.data[p+W*4+4+k]*fu*fv}x.putImageData(o,0,0)}
const xy=e=>{const r=c.getBoundingClientRect(),k=c.width/r.width;return[Math.round((e.clientX-r.left)*k),Math.round((e.clientY-r.top)*k),k]};
function dab(px,py,k){
 if(tab==='heal'){const R=q('zhs').value*k;x.fillStyle='rgba(255,0,80,.25)';x.beginPath();x.arc(px,py,R,0,7);x.fill();for(let y=Math.max(1,py-R|0);y<Math.min(c.height-1,py+R);y++)for(let X=Math.max(1,px-R|0);X<Math.min(c.width-1,px+R);X++)if(Math.hypot(X-px,y-py)<R)mask[y*c.width+X]=1}
 else if(tab==='bg'){x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(px,py,q('zbt').value*k/2,0,7);x.fill();x.restore()}
 else{const[mode,a,fix]=q('zmm').value.split('|'),R=q('zms').value*k,p=paint.getContext('2d'),g=p.createRadialGradient(px,py,0,px,py,R),col=fix||q('zmc').value;g.addColorStop(0,col);g.addColorStop(.5,col+'cc');g.addColorStop(1,col+'00');p.fillStyle=g;p.fillRect(px-R,py-R,R*2,R*2);
  x.putImageData(hist[hist.length-1],0,0);x.save();x.globalCompositeOperation=mode;x.globalAlpha=+a;x.drawImage(paint,0,0);x.restore()}}
c.onpointerdown=e=>{if(!c.width)return;c.setPointerCapture(e.pointerId);const[px,py,k]=xy(e);
 if(tab==='text'){pos=[px,py];return preview()}if(tab==='dbl'||tab==='sharp')return;push();
 if(tab==='bg'&&q('zbm').value==='wand')return wand(px,py);
 if(tab==='face'){const R=q('zfs').value*k,m=q('zfm').value;if(m==='push'){down=[px,py]}else{const s=m==='big'?.25:-.25;warp(px,py,R,(X,y,r)=>{const f=1-s*(1-r)**2;return[px+(X-px)*f,py+(y-py)*f]})}return}
 if(tab==='heal')mask=new Uint8Array(c.width*c.height);if(tab==='make')paint=mk(c.width,c.height);down=[px,py];dab(px,py,k)};
c.onpointermove=e=>{if(down&&tab!=='face'){const[px,py,k]=xy(e),n=Math.ceil(Math.hypot(px-down[0],py-down[1])/(4*k))||1;for(let i=1;i<=n;i++)dab(down[0]+(px-down[0])*i/n|0,down[1]+(py-down[1])*i/n|0,k);down=[px,py]}};
c.onpointerup=c.onpointercancel=e=>{if(!down)return;const[px,py,k]=xy(e),[ax,ay]=down;down=null;
 if(tab==='face')warp(px,py,q('zfs').value*k,(X,y,r)=>{const f=(1-r*r)**2;return[X-(px-ax)*f,y-(py-ay)*f]});
 if(tab==='heal'){x.putImageData(hist[hist.length-1],0,0);heal()}};
const open=(f,done)=>{if(!f)return;const i=new Image();i.onload=()=>{done(i);URL.revokeObjectURL(i.src)};i.src=URL.createObjectURL(f)};
q('zso').onchange=e=>open(e.target.files[0],i=>{load(i,i.width,i.height);setTab(tab)});
q('zdf').onchange=e=>open(e.target.files[0],i=>{second=i;preview()});
st.addEventListener('input',e=>{if(e.target.type!=='file')preview()});
st.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>setTab(b.dataset.k));
q('zsok').onclick=()=>{if(base){hist.push(base);base=null;if(tab==='text')q('ztv').value='';if(tab==='dbl')second=null}};
q('zsu').onclick=()=>{if(base){restore();return}const h=hist.pop();if(h)x.putImageData(h,0,0)};
q('zsx').onclick=()=>{restore();st.style.display='none'};
q('zss').onclick=()=>{const t=get().data;let png=false;for(let i=3;i<t.length;i+=4)if(t[i]<255){png=true;break}c.toBlob(b=>save('wecolors.'+(png?'png':'jpg'),b),png?'image/png':'image/jpeg',.95)};
document.getElementById('save').insertAdjacentHTML('afterend','<button id="studio" class="go">Xưởng sửa ảnh</button>');
document.getElementById('studio').onclick=()=>{st.style.display='flex';try{const[a,ax]=full(2000);L=L||lutNow();ax.putImageData(process(ax.getImageData(0,0,a.width,a.height)),0,0);load(a,a.width,a.height)}catch(e){}setTab(tab)};
})();
