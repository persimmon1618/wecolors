/* Xưởng sửa ảnh: xử lý ngay trên máy (riêng toả sáng tự động dùng mô hình MediaPipe chạy tại máy) */
(()=>{
document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@700&family=Cormorant+Garamond:ital,wght@1,500&family=Dancing+Script:wght@700&family=Lobster&family=Oswald:wght@600&family=Pacifico&family=Playfair+Display:wght@700&family=Montserrat&family=Anton&family=Great+Vibes&family=Charm&family=Charmonman&family=Allura&family=Birthstone&family=Playball&family=Style+Script&family=Pattaya&family=Lora&family=Prata&family=Yeseva+One&family=Alfa+Slab+One&family=Sigmar&family=Paytone+One&family=Bungee&family=Baloo+2&family=Lemonada&family=Sriracha&family=Itim&family=Mali&family=Patrick+Hand&family=Quicksand&family=Raleway&display=swap"><style>#zst{position:fixed;inset:0;z-index:999;background:#111;color:#eee;display:none;flex-direction:column;padding:env(safe-area-inset-top) 8px env(safe-area-inset-bottom)}#zst .r{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:4px 0}#zst button,#zst select,#zst input[type=text],#zst label{background:#222;color:#eee;border:1px solid #444;border-radius:20px;padding:8px 12px;font-size:14px}#zst .on{background:#f2c14e;color:#111}#zst main{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}#zst canvas{max-width:100%;max-height:100%;touch-action:none}#zst input[type=range]{width:120px}#zst [data-t=text]{max-height:28dvh;overflow-y:auto}#zst main{overflow:hidden;touch-action:none;position:relative}#zst .tabs{flex-wrap:nowrap;overflow-x:auto}#zst [data-k]{flex:0 0 auto}#zst .top2 button,#zst .top2 label{padding:7px 9px;font-size:13px}#zw{position:absolute;inset:0;z-index:3;display:none;align-items:center;justify-content:center;background:#0008}#zw i{width:44px;height:44px;border:4px solid #f2c14e40;border-top-color:#f2c14e;border-radius:50%;animation:spin .7s linear infinite}</style>`);
const TABS={heal:'Xoá vật',bg:'Tách nền',back:'Nền mới',hide:'Che mờ',frame:'Khung ghép',sun:'Thêm nắng',aura:'Toả sáng',dbl:'Phơi sáng kép',text:'Chữ',sharp:'Làm nét',face:'Nắn mặt',make:'Trang điểm'};
const sel=(id,o)=>`<select id="${id}">${o.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>`,rg=(id,t,a,b,v)=>`<span>${t} <input type="range" id="${id}" min="${a}" max="${b}" value="${v}"></span>`,file=(id,t)=>`<label>${t}<input type="file" accept="image/*" id="${id}" hidden></label>`;
const OPT={heal:rg('zhs','Cọ',5,60,20)+rg('zhf','Lực cọ',10,100,100)+'<span>Tô lên vật cần xoá rồi thả tay</span>',
bg:sel('zbm',[['wand','Chạm chọn màu nền'],['lasso','Khoanh vòng giữ'],['sel','Cọ chọn giữ'],['unsel','Cọ bỏ chọn'],['erase','Tẩy tay'],['restore','Khôi phục']])+'<button id="zcut">Tách vùng đã chọn</button>'+rg('zbt','Độ rộng',5,100,30)+rg('zbf','Lực tẩy/khôi phục',10,100,100),
frame:sel('zfl',[['','Chọn mẫu'],['i2d','Liền 9:16: 2 ảnh dọc'],['i2n','Liền 9:16: 2 ảnh ngang'],['i3n','Liền 9:16: 3 ảnh ngang'],['i3d','Liền 9:16: 3 ảnh dọc'],['i4','Liền 9:16: 4 ảnh'],['i6','Liền 9:16: 6 ảnh dọc'],['i8','Liền 9:16: 8 ảnh'],['i12','Liền 9:16: 1 lớn 2 nhỏ'],['v2','2 ảnh trên dưới'],['h2','2 ảnh trái phải'],['t3','3 ảnh'],['g4','4 ảnh'],['g6','6 ảnh'],['pola','Polaroid'],['s2','Lướt 2 trang'],['s3','Lướt 3 trang'],['pano','Panorama 3 trang']])+sel('zfr',[['1350','4:5'],['1080','1:1'],['1920','9:16']])+file('zfp','Thêm ảnh')+file('zf1','Đổi ảnh ô chọn')+rg('zfz','Phóng ô',100,300,100)+rg('zfg','Viền',0,80,24)+rg('zfd','Bo góc',0,120,0)+'<input type="color" id="zfc" value="#ffffff"><span>Chạm ô để chọn, kéo để dời</span>',
dbl:file('zdf','Chọn ảnh thứ 2')+sel('zdt',[['move','Kéo dời ảnh'],['erase','Xoá'],['back','Khôi phục']])+sel('zdh',[['.95','Ngòi cứng'],['.5','Ngòi mềm'],['0','Ngòi rất mềm']])+rg('zds','Cỡ ngòi',5,100,30)+rg('zdk','Lực ngòi',10,100,100)+sel('zdm',[['source-over','Đè lên'],['screen','Screen'],['lighten','Lighten'],['multiply','Multiply'],['overlay','Overlay']])+rg('zdo','Đậm',5,100,100)+rg('zdz','Cỡ',30,300,100)+'<span>Kéo trên ảnh để dời</span>',
back:sel('znm',[['blur','Làm mờ nền gốc'],['color','Màu'],['img','Ảnh khác'],['none','Chỉ mịn viền']])+'<input type="color" id="znc" value="#ffffff">'+file('znf','Chọn nền')+rg('zne','Mịn viền',0,8,2)+'<span>Tách nền trước</span>',
sun:sel('zst1',[['wash','Nắng hắt'],['rays','Tia nắng'],['flare','Loá ống kính'],['window','Nắng cửa sổ'],['leaf','Nắng qua lá'],['beam','Vệt nắng chéo'],['haze','Sương nắng'],['top','Nắng đỉnh đầu'],['bokeh','Đốm nắng bokeh'],['leak','Cháy sáng film'],['prism','Cầu vồng lăng kính']])+sel('zsp',[['#ffb347','Giờ vàng'],['#ffd9a0','Nắng sớm'],['#ff7a45','Hoàng hôn'],['#fff4e0','Nắng trắng']])+'<input type="color" id="zsunc" value="#ffb347">'+rg('zsi','Đậm',5,100,60)+rg('zsg','Góc',0,360,45)+rg('zsz','Rộng',20,150,80)+'<label><input type="checkbox" id="zsw" checked> Ám ấm</label>'+file('zsr','Theo ảnh mẫu')+'<span>Kéo trên ảnh để đặt mặt trời</span>',
aura:sel('zam',[['rim','Viền sáng'],['soft','Sáng mềm']])+'<input type="color" id="zac" value="#ffd27a">'+rg('zai','Đậm',10,100,70)+rg('zaz','Toả',5,100,40)+rg('zab','Cọ',5,80,25)+rg('zaf','Lực cọ',10,100,100)+sel('zax',[['tap','Chạm vào vật'],['brush','Vẽ cọ']])+'<button id="zaa">Tự động toả sáng</button><label><input type="checkbox" id="zae"> Tẩy vùng</label><span>Chạm vào người hoặc vật muốn toả sáng</span>',
hide:sel('zhm',[['pix','Khảm ô'],['blur','Làm mờ']])+rg('zhz','Cọ',8,80,30)+rg('zhh','Lực cọ',10,100,100),
text:'<input type="text" id="ztv" placeholder="Nhập chữ, chạm ảnh để đặt">'+sel('ztf',['Be Vietnam Pro','Playfair Display','Dancing Script','Pacifico','Lobster','Oswald','Montserrat','Anton','Great Vibes','Charm','Charmonman','Allura','Birthstone','Playball','Style Script','Pattaya','Lora','Prata','Yeseva One','Alfa Slab One','Sigmar','Paytone One','Bungee','Baloo 2','Lemonada','Sriracha','Itim','Mali','Patrick Hand','Quicksand','Raleway'].map(f=>[f,f]))+rg('zts','Cỡ',2,30,8)+rg('ztr','Xoay',-180,180,0)+'<label><input type="checkbox" id="ztb" checked> Bóng</label>'+'<input type="color" id="ztc" value="#ffffff">'+rg('ztsd','Bóng xa',0,30,5)+rg('ztbl','Bóng nhoè',0,60,16)+rg('zto','Viền',0,30,0)+'<input type="color" id="ztoc" value="#000000">'+rg('ztd','Vùng tối',0,90,0)+rg('ztcu','Cong',-100,100,0)+rg('ztg','Giãn chữ',0,60,0)+'<label><input type="checkbox" id="ztcx"> Giữa ngang</label><label><input type="checkbox" id="ztcy"> Giữa dọc</label>',
sharp:rg('zsa','Độ nét',10,200,60),
face:sel('zfm',[['push','Kéo nắn (V-line, mũi, trán)'],['big','Chạm để to mắt/tròng'],['small','Chạm để thu nhỏ']])+rg('zfs','Vùng',10,250,70)+rg('zfk','Lực',20,200,100),
make:sel('zmm',[['multiply|.5','Son môi'],['multiply|.25','Má hồng'],['multiply|.35','Phấn mắt'],['color|.6','Đổi màu tròng'],['soft-light|.6|#ffffff','Làm nổi (highlight)'],['soft-light|.6|#000000','Làm chìm (tạo khối)']])+'<input type="color" id="zmc" value="#c8324f">'+rg('zms','Cọ',4,100,20)+rg('zmf','Lực cọ',10,200,100)};
document.body.insertAdjacentHTML('beforeend',`<div id="zst"><div class="r top2"><button id="zsx">Đóng</button>${file('zso','Mở ảnh')}<button id="zsu" aria-label="Hoàn tác">←</button><button id="zre" aria-label="Làm lại">→</button><button id="zcm">Gốc</button><button id="zsok" class="on">Áp dụng</button></div><main><canvas id="zsc"></canvas><div id="zw"><i></i></div></main><div class="r">${Object.values(OPT).map((h,i)=>`<div class="r o" data-t="${Object.keys(OPT)[i]}">${h}</div>`).join('')}</div><div class="r tabs">${Object.entries(TABS).map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div></div>`);
const q=id=>document.getElementById(id),st=q('zst'),c=q('zsc'),x=c.getContext('2d',{willReadFrequently:true});
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
let tab='heal',hist=[],pv=null,second=null,pos=null,down=null,mask=null,paint=null,redo=[],dirty=false,off=[0,0],bgImg=null,origC=null,pushed=false,fx=null,z=1,tx=0,ty=0,pinch=null,drag=null,pr=0,cmp=null,fc=null,sImg=null,own=false,back=[],sLut=null,sig='';
const PRE=['dbl','text','sharp','back','sun','aura'],P2=new Map();
/* máy Android yếu hơn về xử lý điểm ảnh: Xưởng làm trên ảnh tối đa 2200 thay vì 3000 */
const MAXW=/Android/i.test(navigator.userAgent)?2200:3000;
const get=()=>x.getImageData(0,0,c.width,c.height),add=f=>{hist.push(f);if(hist.length>6)hist.shift();redo=[]},push=()=>{pre=get();add(snapPx(pre))},
snapPx=(d=get(),o=own,g=origC,n=pages,l=LOG.slice())=>()=>{const r=snapPx();LOG=l;c.width=d.width;c.height=d.height;x.putImageData(d,0,0);own=o;origC=g;pages=n;fr=false;q('zfl').value='';return r},restore=()=>{if(pv){unlo();x.putImageData(pv,0,0);pv=null}};
/* đang kéo thì xem trước trên bản nhỏ (tối đa LOW px), thả tay dựng lại cỡ đầy đủ */
const LOW=1100;let hot=false,lo=0,loF=0,pvS=null;
function unlo(){if(!lo)return;lo=0;c.width=pv.width;c.height=pv.height}
/* lực cọ: trộn kết quả nét vẽ với trước đó */
let LOG=[],mpre=null;
let bx=null;const grow=(px,py,r)=>{bx=bx?[Math.min(bx[0],px-r),Math.min(bx[1],py-r),Math.max(bx[2],px+r),Math.max(bx[3],py+r)]:[px-r,py-r,px+r,py+r]};
const mix=(g,el,b,f,box_)=>{if(f>=1||!b)return;const[x0,y0,x1,y1]=box_||[0,0,el.width,el.height],X=Math.max(0,x0|0),Y=Math.max(0,y0|0),w=Math.min(el.width,Math.ceil(x1))-X,h=Math.min(el.height,Math.ceil(y1))-Y;if(w<1||h<1)return;
 const d=g.getImageData(X,Y,w,h),a=d.data;for(let y=0,i=0;y<h;y++)for(let j=((y+Y)*el.width+X)*4,e=j+w*4;j<e;j++,i++)a[i]=b.data[j]+(a[i]-b.data[j])*f;g.putImageData(d,X,Y)};
const view=()=>c.style.transform=`translate(${tx}px,${ty}px) scale(${z})`;
const commit=()=>{if(!pv)return;if(lo)preview();if(tab==='bg'&&sm){x.putImageData(pv,0,0);x.globalCompositeOperation='destination-in';x.drawImage(sm,0,0,c.width,c.height);x.globalCompositeOperation='source-over'}
 add(snapPx(pv));if(tab==='sun'||tab==='sharp')LOG.push({t:tab,v:inputs().map(e=>e.type==='checkbox'?e.checked:e.value),sp:sp.slice()});pv=null;dirty=false;if(tab==='text'){q('ztv').value='';pos=null}if(tab==='dbl'){second=null;off=[0,0]}am=dm=sm=null;vu=[];vr=[]};
const later=()=>{if(!pr)pr=requestAnimationFrame(()=>{pr=0;if(tab!=='frame')preview(hot);else if(fr)compose(true,hot)})};
const work=fn=>{q('zw').style.display='flex';requestAnimationFrame(()=>setTimeout(()=>{try{fn()}catch(e){alert('Lỗi: '+e.message)}q('zw').style.display='none'}))};
/* tách nền: phần đã xoá vẫn hiện mờ dưới lớp xanh lá để biết chỗ mà khôi phục (chỉ để xem, không lưu vào ảnh) */
const tint=()=>{c.style.background=tab==='bg'&&origC?`linear-gradient(#4dff8866,#4dff8866),url(${origC.toDataURL('image/jpeg',.7)}) center/100% 100%`:''};
function setTab(k){if(fr){compose();fr=false}if(dirty)commit();else restore();am=dm=sm=null;vu=[];vr=[];tab=k;st.querySelectorAll('.o').forEach(e=>e.style.display=e.dataset.t===k?'flex':'none');st.querySelectorAll('[data-k]').forEach(b=>b.className=b.dataset.k===k?'on':'');last=cfg();preview();tint()}
function load(src,w,h){const k=Math.min(1,MAXW/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k);x.drawImage(src,0,0,c.width,c.height);origC=mk(c.width,c.height);origC.getContext('2d').drawImage(c,0,0);hist=[];redo=[];LOG=[];pv=null;pos=null;dirty=false;off=[0,0];am=dm=sm=null;vu=[];vr=[];photos=[];fr=false;pages=1;q('zfl').value='';z=1;tx=ty=0;view()}
const cover=(im,m=1,d=[0,0],g=x)=>{const k=Math.max(c.width/im.width,c.height/im.height)*m,w=im.width*k,h=im.height*k;g.drawImage(im,(c.width-w)/2+d[0],(c.height-h)/2+d[1],w,h)};
function backdrop(k){const W=c.width,H=c.height,f=+q('zne').value?Math.max(1,Math.round(q('zne').value*k)):0,m=q('znm').value;
 if(f){if(!fc||fc.b!==pv||fc.f!==f||fc.d.width!==W){const d=get(),a=new Uint8ClampedArray(d.data.length);for(let i=0;i<a.length;i+=4)a[i]=a[i+1]=a[i+2]=d.data[i+3];box(a,W,H,f);for(let i=0;i<a.length;i+=4)d.data[i+3]=Math.min(d.data[i+3],a[i]);fc={b:pv,f,d}}x.putImageData(fc.d,0,0)}
 x.globalCompositeOperation='destination-over';
 if(m==='color'){x.fillStyle=q('znc').value;x.fillRect(0,0,W,H)}
 if(m==='img'&&bgImg)cover(bgImg);
 if(m==='blur'){let s=origC;for(const n of[4,6]){const t=mk(s.width/n|0||1,s.height/n|0||1);t.getContext('2d').drawImage(s,0,0,t.width,t.height);s=t}x.imageSmoothingQuality='high';x.drawImage(s,0,0,W,H)}}
function preview(fast){const cutting=tab==='bg'&&sm;if(!(PRE.includes(tab)||cutting)||!c.width||!origC)return;if(!pv)pv=get();const k=fast&&tab!=='sharp'?Math.min(1,LOW/Math.max(pv.width,pv.height)):1;
 if(k<1){const w=pv.width*k|0,h=pv.height*k|0;if(!pvS||pvS.of!==pv){const f=mk(pv.width,pv.height);f.getContext('2d').putImageData(pv,0,0);const t=mk(w,h);t.getContext('2d').drawImage(f,0,0,w,h);pvS={of:pv,c:t}}
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}lo=k;x.clearRect(0,0,w,h);x.drawImage(pvS.c,0,0)}else{unlo();x.putImageData(pv,0,0)}
 x.save();
 if(tab==='dbl'&&second){const t=mk(c.width,c.height),g=t.getContext('2d');cover(second,q('zdz').value/100,off.map(v=>v*k),g);if(dm){g.globalCompositeOperation='destination-out';g.drawImage(dm,0,0,c.width,c.height)}x.globalCompositeOperation=q('zdm').value;x.globalAlpha=q('zdo').value/100;x.drawImage(t,0,0)}
 if(cutting){x.globalAlpha=.4;x.drawImage(sm,0,0,c.width,c.height)}
 if(tab==='text'&&q('ztv').value){const f=`40px "${q('ztf').value}"`;document.fonts.load(f,q('ztv').value).then(l=>{if(l.length&&!document.fonts.check(f))preview()});drawText(x,c,pos&&pos.map(v=>v*k))}
 if(tab==='back')backdrop(k);
 if(tab==='sun')sun();
 if(tab==='aura'&&am)aura();
 x.restore();if(tab==='sharp')sharpen(q('zsa').value/100)}
/* nắng và toả sáng: vẽ lớp sáng trên bản nhỏ rồi phủ lên ảnh, không dùng AI */
let am=null,sp=[.12,.08];
const soft=(s,n)=>{const st=[s];let t=s;for(let f=2;f<=n*1.5;f*=2){const u=mk(t.width/2|0||1,t.height/2|0||1);u.getContext('2d').drawImage(t,0,0,u.width,u.height);st.push(t=u)}
 for(let i=st.length-2;i>=0;i--){const o=mk(st[i].width,st[i].height),g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(t,0,0,o.width,o.height);t=o}return t};
function sun(){const W=c.width,H=c.height,k=600/Math.max(W,H),w=W*k|0,h=H*k|0,l=mk(w,h),g=l.getContext('2d'),col=q('zsunc').value,type=q('zst1').value,a=q('zsg').value*Math.PI/180,size=q('zsz').value/100,D=Math.hypot(w,h),X=sp[0]*w,Y=sp[1]*h;
 let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,glowAt=(x,y,r,al)=>{const f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,col+al);f.addColorStop(1,col+'00');g.fillStyle=f;g.fillRect(0,0,w,h)};
 if(type==='wash'){const dx=Math.cos(a)*D/2,dy=Math.sin(a)*D/2,f=g.createLinearGradient(w/2-dx,h/2-dy,w/2+dx,h/2+dy);f.addColorStop(0,col);f.addColorStop(Math.min(1,size*.75),col+'00');g.fillStyle=f;g.fillRect(0,0,w,h);glowAt(X,Y,D*.45*size,'cc')}
 if(type==='rays'){glowAt(X,Y,D*.3,'ee');const f=g.createRadialGradient(X,Y,0,X,Y,D*1.2*size);f.addColorStop(0,col+'dd');f.addColorStop(1,col+'00');g.fillStyle=f;for(let i=0;i<16;i++){const t=a+(rnd()-.5)*1.6,d=.01+rnd()*.05;g.globalAlpha=.3+rnd()*.7;g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(t-d)*D*2,Y+Math.sin(t-d)*D*2);g.lineTo(X+Math.cos(t+d)*D*2,Y+Math.sin(t+d)*D*2);g.fill()}}
 if(type==='flare'){glowAt(X,Y,D*.5*size,'ff');for(const[m,r,al]of[[.5,.03,'55'],[.9,.07,'33'],[1.3,.025,'66'],[1.7,.11,'26']]){g.fillStyle=col+al;g.beginPath();g.arc(X+(w/2-X)*m,Y+(h/2-Y)*m,D*r*size,0,7);g.fill()}}
 if(type==='window'){g.translate(w/2,h/2);g.rotate(a);const p=D*.16*size;g.fillStyle=col+'cc';for(let x=-D;x<D;x+=p)g.fillRect(x,-D,p*.55,D*2);g.setTransform(1,0,0,1,0,0)}
 if(type==='leaf'){for(let i=0;i<140;i++){g.fillStyle=col+['44','77','aa'][i%3];g.beginPath();g.ellipse(rnd()*w,rnd()*h,D*.03*size*(.4+rnd()),D*.018*size*(.4+rnd()),a,0,7);g.fill()}}
 moreSun(g,type,{w,h,D,X,Y,a,size,col,rnd,glowAt});
 const al=q('zsi').value/100;x.globalCompositeOperation='screen';x.globalAlpha=al;x.imageSmoothingQuality='high';x.drawImage(soft(l,['flare','bokeh','prism'].includes(type)?2:['wash','haze','top','leak','beam'].includes(type)?4:6),0,0,W,H);
 if(q('zsw').checked){x.globalCompositeOperation='soft-light';x.globalAlpha=al*.45;x.fillStyle=col;x.fillRect(0,0,W,H)}}
function moreSun(g,type,{w,h,D,X,Y,a,size,col,rnd,glowAt}){
 if(type==='beam'){g.save();g.translate(X,Y);g.rotate(a);for(const[o,t,al]of[[0,.14,'ee'],[.2,.06,'99'],[-.16,.04,'77']]){const y=o*D*size,b=t*D*size,f=g.createLinearGradient(0,y-b,0,y+b);f.addColorStop(0,col+'00');f.addColorStop(.5,col+al);f.addColorStop(1,col+'00');g.fillStyle=f;g.fillRect(-D*2,y-b,D*4,b*2)}g.restore()}
 if(type==='haze'){g.fillStyle=col+'44';g.fillRect(0,0,w,h);glowAt(X,Y,D*1.1*size,'ee')}
 if(type==='top'){const f=g.createLinearGradient(0,0,0,h*Math.min(1,size*.8));f.addColorStop(0,col+'ee');f.addColorStop(1,col+'00');g.fillStyle=f;g.fillRect(0,0,w,h);glowAt(X,0,D*.35*size,'cc')}
 if(type==='bokeh'){glowAt(X,Y,D*.4*size,'99');for(let i=0;i<55;i++){g.fillStyle=col+['44','77','aa'][i%3];g.beginPath();g.arc(X+(rnd()-.5)*w*2*size,Y+(rnd()-.35)*h*1.4*size,D*(.008+rnd()*.035),0,7);g.fill()}}
 if(type==='leak'){const e=X<w/2?0:w;for(const[c2,dy,r]of[[col,0,.65],['#ff3d2e',.35,.45],['#ff9a1f',-.25,.35]]){const R=D*r*size,f=g.createRadialGradient(e,Y+h*dy,0,e,Y+h*dy,R);f.addColorStop(0,c2+'ee');f.addColorStop(1,c2+'00');g.fillStyle=f;g.fillRect(0,0,w,h)}}
 if(type==='prism'){const f=g.createRadialGradient(X,Y,0,X,Y,D*.8*size);[[0,col+'aa'],[.3,col+'00'],[.58,'#ff000000'],[.64,'#ff3b30aa'],[.69,'#ffd60aaa'],[.74,'#34c759aa'],[.8,'#0a84ffaa'],[.86,'#bf5af200']].forEach(s=>f.addColorStop(...s));g.fillStyle=f;g.fillRect(0,0,w,h)}}
/* toả sáng tự động: nhận vật thể ngay trên máy (MediaPipe), ảnh không gửi đi đâu */
let seg=null,busy=false;
const MP='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14',GS='https://storage.googleapis.com/';
async function getSeg(){if(seg)return seg;const v=await import(MP+'/vision_bundle.mjs'),fs=await v.FilesetResolver.forVisionTasks(MP+'/wasm');let err;
 for(const p of['mediapipe-models/interactive_segmenter/magic_touch/float32/1/magic_touch.tflite','mediapipe-tasks/interactive_segmenter/ptm_512_hdt_ptm_woid.tflite'])try{return seg=await v.InteractiveSegmenter.createFromOptions(fs,{baseOptions:{modelAssetPath:GS+p},outputConfidenceMasks:true,outputCategoryMask:false})}catch(e){err=e}throw err}
async function autoAura(u,v){if(!origC||busy)return;busy=true;q('zw').style.display='flex';const o=origC;
 try{const s=await getSeg();if(o!==origC||tab!=='aura')return;await new Promise(r=>setTimeout(r,30));
  const full=mk(c.width,c.height);pv?full.getContext('2d').putImageData(pv,0,0):full.getContext('2d').drawImage(c,0,0);
  const k=Math.min(1,1024/Math.max(c.width,c.height)),t=mk(c.width*k|0,c.height*k|0);t.getContext('2d').drawImage(full,0,0,t.width,t.height);
  const res=s.segment(t,{keypoint:{x:u,y:v}}),m=res.confidenceMasks[0],d=m.getAsFloat32Array(),W=m.width,H=m.height;
  /* điểm vừa chạm luôn thuộc vật thể: nếu mặt nạ bị ngược thì đảo lại */
  const inv=d[Math.min(H-1,v*H|0)*W+Math.min(W-1,u*W|0)]<.5,im=new ImageData(W,H);let n=0;
  for(let i=0;i<d.length;i++){const p=inv?1-d[i]:d[i],al=Math.max(0,Math.min(1,(p-.35)/.3));if(al>.5)n++;im.data.set([255,0,68,al*255],i*4)}res.close?.();
  if(n<d.length*.002||n>d.length*.97)return alert('Chưa nhận ra vật thể. Chạm vào giữa vật khác, hoặc chuyển sang Vẽ cọ.');
  if(!am)am=mk(c.width/4|0,c.height/4|0);vu.push(layer(am));vr=[];const l=mk(W,H);l.getContext('2d').putImageData(im,0,0);
  const g=am.getContext('2d');g.globalCompositeOperation=q('zae').checked?'destination-out':'source-over';g.drawImage(l,0,0,am.width,am.height);g.globalCompositeOperation='source-over';dirty=true;preview()
 }catch(e){alert('Không tải được bộ nhận vật thể (lần đầu cần mạng). Anh chị có thể dùng Vẽ cọ.')}
 finally{busy=false;q('zw').style.display='none'}}
function aura(){const W=c.width,H=c.height,w=am.width,h=am.height,n=Math.max(2,q('zaz').value/100*Math.max(w,h)/14|0),b=soft(soft(am,n),Math.max(2,n/2|0)),col=q('zac').value,l=mk(w,h),g=l.getContext('2d'),op=(o,i)=>{g.globalCompositeOperation=o;g.drawImage(i,0,0,w,h)};
 if(q('zam').value==='rim'){op('source-over',b);op('destination-out',am);const i=mk(w,h),j=i.getContext('2d');j.drawImage(am,0,0);j.globalCompositeOperation='destination-out';j.drawImage(b,0,0);op('lighter',i);op('lighter',l);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,w,h)}
 else{g.drawImage(c,0,0,w,h);op('destination-in',am);const s=soft(l,Math.max(2,n/2|0));g.clearRect(0,0,w,h);op('source-over',s);g.globalCompositeOperation='source-atop';g.globalAlpha=.55;g.fillStyle=col;g.fillRect(0,0,w,h)}
 x.globalCompositeOperation='screen';x.globalAlpha=q('zai').value/100;x.drawImage(l,0,0,W,H);
 if(drag){x.globalCompositeOperation='source-over';x.globalAlpha=.3;x.drawImage(am,0,0,W,H)}}
function mark(px,py,k){if(!am)am=mk(c.width/4|0,c.height/4|0);const g=am.getContext('2d');g.globalCompositeOperation=q('zae').checked?'destination-out':'source-over';g.fillStyle='#f04';g.beginPath();g.arc(px/4,py/4,q('zab').value*k/4,0,7);g.fill()}
/* gợi ý hướng và màu nắng từ 5% điểm sáng nhất của ảnh mẫu */
function sunFrom(im){const k=64/Math.max(im.width,im.height),w=Math.max(2,im.width*k|0),h=Math.max(2,im.height*k|0),t=mk(w,h),g=t.getContext('2d');g.drawImage(im,0,0,w,h);const d=g.getImageData(0,0,w,h).data,p=[];let mean=0;
 for(let i=0;i<w*h;i++){const L=.2126*d[i*4]+.7152*d[i*4+1]+.0722*d[i*4+2];mean+=L;p.push([L,i])}mean/=w*h;p.sort((a,b)=>b[0]-a[0]);
 const top=p.slice(0,Math.max(4,w*h/20|0)),v=[0,0,0,0,0];let lum=0;for(const[L,i]of top){v[0]+=d[i*4];v[1]+=d[i*4+1];v[2]+=d[i*4+2];v[3]+=(i%w)/(w-1);v[4]+=(i/w|0)/(h-1);lum+=L}
 const m=v.map(a=>a/top.length);sp=[m[3],m[4]];const max=Math.max(m[0],m[1],m[2])||1;q('zsunc').value='#'+m.slice(0,3).map(a=>Math.round(a*255/max).toString(16).padStart(2,'0')).join('');
 q('zsg').value=(Math.atan2(.5-m[4],.5-m[3])*180/Math.PI+360)%360|0;q('zsi').value=Math.max(20,Math.min(80,(lum/top.length-mean)*.6))|0;
 if(Math.hypot(m[3]-.5,m[4]-.5)<.12)alert('Ảnh mẫu không có hướng nắng rõ (vùng sáng nằm giữa). Sếp chỉnh tay góc và vị trí.')}
/* hoàn tác từng bước trong công cụ xem trước, lớp xoá/chọn và khung ghép */
let dm=null,sm=null,vu=[],vr=[],last=null,pre=null,photos=[],cur=0,fr=false,pages=1,cells=[],path=null;
const inputs=()=>[...st.querySelectorAll(`.o[data-t=${tab}] input:not([type=file]),.o[data-t=${tab}] select`)];
const cfg=()=>({v:inputs().map(e=>e.type==='checkbox'?e.checked:e.value),pos,off,sp,dirty,p:photos.map(o=>o&&{...o})});
const rest=o=>()=>{const r=rest(cfg());inputs().forEach((e,i)=>e.type==='checkbox'?e.checked=o.v[i]:e.value=o.v[i]);({pos,off,sp,dirty}=o);photos=o.p.map(a=>a&&{...a});last=cfg();if(tab==='frame')compose(true);else if(dirty)preview();else restore();return r};
const note=()=>{vu.push(rest(last));vr=[];last=cfg()};
const layer=m=>{const t=mk(m.width,m.height);t.getContext('2d').drawImage(m,0,0);return()=>{const r=layer(m),g=m.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(t,0,0);g.globalCompositeOperation='source-over';preview();return r}};
const half=()=>mk(c.width/2|0||1,c.height/2|0||1);
function stamp(m,px,py,r,hard,off_){const g=m.getContext('2d'),f=g.createRadialGradient(px/2,py/2,r*hard/2,px/2,py/2,r/2);const a=hard>=.8?'f':hard?'6':'3';f.addColorStop(0,'#3f7'+a);f.addColorStop(1,'#3f70');g.globalCompositeOperation=off_?'destination-out':'source-over';g.fillStyle=f;g.beginPath();g.arc(px/2,py/2,r/2,0,7);g.fill()}
const masking=()=>tab==='aura'||(tab==='dbl'&&q('zdt').value!=='move')||(tab==='bg'&&['lasso','sel','unsel'].includes(q('zbm').value));
function brush(px,py,k){if(tab==='aura')return mark(px,py,k);if(tab==='dbl')return stamp(dm,px,py,q('zds').value*k,+q('zdh').value,q('zdt').value==='back');
 const m=q('zbm').value;if(m==='lasso')return path.push([px/2,py/2]);stamp(sm,px,py,q('zbt').value*k/2,.8,m==='unsel')}
/* khung ghép ảnh */
const LAY={v2:[1,[[0,0,1,.5],[0,.5,1,.5]]],h2:[1,[[0,0,.5,1],[.5,0,.5,1]]],t3:[1,[[0,0,1,.62],[0,.62,.5,.38],[.5,.62,.5,.38]]],g4:[1,[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]]],g6:[1,[0,1,2,3,4,5].map(i=>[i%2/2,(i/2|0)/3,.5,1/3])],pola:[1,[[0,0,1,.82]]],
s2:[2,[[0,0,.38,1],[.38,0,.3,.6],[.38,.6,.3,.4],[.68,.08,.32,.84]]],s3:[3,[[0,0,.26,1],[.26,0,.3,.5],[.26,.5,.3,.5],[.56,.08,.26,.84],[.82,0,.18,1]]],pano:[3,[[0,0,1,1]]]};
const grid=(n,m)=>[1,Array.from({length:n*m},(_,i)=>[i%n/n,(i/n|0)/m,1/n,1/m])];
Object.assign(LAY,{i2d:grid(2,1),i2n:grid(1,2),i3n:grid(1,3),i3d:grid(3,1),i4:grid(2,2),i6:grid(2,3),i8:grid(2,4),i12:[1,[[0,0,1,.6],[0,.6,.5,.4],[.5,.6,.5,.4]]]});
function compose(guide,fast){const l=q('zfl').value,T=LAY[l];if(!T)return;const W=1080*T[0],flat=l[0]==='i',H=flat?1920:+q('zfr').value,g=flat||l==='pano'?0:+q('zfg').value,rd=flat?0:+q('zfd').value;if(flat)q('zfr').value='1920';
 pages=T[0];const k=fast?Math.min(1,LOW/Math.max(W,H)):1;loF=k<1?W:0;c.width=W*k|0;c.height=H*k|0;x.setTransform(k,0,0,k,0,0);x.fillStyle=q('zfc').value;x.fillRect(0,0,W,H);
 cells=T[1].map(([a,b,w,h])=>[g+a*(W-g),g+b*(H-g),w*(W-g)-g,h*(H-g)-g]);
 cells.forEach(([X,Y,w,h],i)=>{x.save();x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,rd):x.rect(X,Y,w,h);x.clip();const p=photos[i];
  if(p){const n=Math.max(w/p.im.width,h/p.im.height)*p.z,iw=p.im.width*n,ih=p.im.height*n,mx=(iw-w)/2,my=(ih-h)/2;p.dx=Math.max(-mx,Math.min(mx,p.dx));p.dy=Math.max(-my,Math.min(my,p.dy));x.drawImage(p.im,X-mx+p.dx,Y-my+p.dy,iw,ih)}
  else if(guide){x.fillStyle='#8886';x.fillRect(X,Y,w,h);x.fillStyle='#fff';x.font='120px sans-serif';x.textAlign='center';x.fillText(i+1,X+w/2,Y+h/2);x.strokeStyle='#fff';x.lineWidth=3;x.strokeRect(X,Y,w,h)}x.restore()});
 if(!fast){origC=mk(W,H);origC.getContext('2d').drawImage(c,0,0)}
 if(guide){x.save();x.strokeStyle='#f2c14e';x.lineWidth=5;x.setLineDash([24,18]);for(let i=1;i<pages;i++){x.beginPath();x.moveTo(i*1080,0);x.lineTo(i*1080,H);x.stroke()}x.restore()}x.setTransform(1,0,0,1,0,0);view()}
const shrink2=i=>{const n=Math.min(1,2160/Math.max(i.width,i.height)),t=mk(i.width*n|0,i.height*n|0);t.getContext('2d').drawImage(i,0,0,t.width,t.height);return{im:t,z:1,dx:0,dy:0}};
function begin(){if(fr||!q('zfl').value)return;if(!photos.length&&origC)photos=[shrink2(c)];if(origC)add(snapPx(undefined));own=true;fr=true;cur=0}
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
const xy=e=>{const r=c.getBoundingClientRect(),k=(lo?pv.width:loF||c.width)/r.width;return[Math.round((e.clientX-r.left)*k),Math.round((e.clientY-r.top)*k),k]};
function dab(px,py,k){
 const rz={hide:'zhz',heal:'zhs',bg:'zbt'}[tab];if(rz)grow(px,py,q(rz).value*k+2);
 if(tab==='hide'){x.save();x.beginPath();x.arc(px,py,q('zhz').value*k,0,7);x.clip();x.drawImage(fx,0,0);x.restore()}
 else if(tab==='heal'){const R=q('zhs').value*k;x.fillStyle='rgba(255,0,80,.25)';x.beginPath();x.arc(px,py,R,0,7);x.fill();for(let y=Math.max(1,py-R|0);y<Math.min(c.height-1,py+R);y++){const s=Math.sqrt(Math.max(0,R*R-(y-py)**2)),a=Math.max(1,px-s|0),b=Math.min(c.width-1,Math.ceil(px+s));if(b>a)mask.fill(1,y*c.width+a,y*c.width+b)}}
 else if(tab==='bg'){x.save();if(q('zbm').value==='restore'){x.beginPath();x.arc(px,py,q('zbt').value*k/2,0,7);x.clip();x.drawImage(origC,0,0);return x.restore()}x.globalCompositeOperation='destination-out';x.beginPath();x.arc(px,py,q('zbt').value*k/2,0,7);x.fill();x.restore()}
 else{const[mode,a,fix]=q('zmm').value.split('|'),R=q('zms').value*k,p=paint.getContext('2d'),g=p.createRadialGradient(px,py,0,px,py,R),col=fix||q('zmc').value;g.addColorStop(0,col);g.addColorStop(.5,col+'cc');g.addColorStop(1,col+'00');p.fillStyle=g;p.fillRect(px-R,py-R,R*2,R*2);
  const X0=Math.max(0,px-R-1|0),Y0=Math.max(0,py-R-1|0),w=Math.min(c.width,px+R+2|0)-X0,h=Math.min(c.height,py+R+2|0)-Y0;if(w<1||h<1)return;
  x.putImageData(pre,0,0,X0,Y0,w,h);x.save();x.globalCompositeOperation=mode;x.globalAlpha=Math.min(1,a*q('zmf').value/100);x.drawImage(paint,X0,Y0,w,h,X0,Y0,w,h);x.restore()}}
function start(e){const[px,py,k]=xy(e);
 if(tab==='frame'){const i=cells.findIndex(([X,Y,w,h])=>px>=X&&px<=X+w&&py>=Y&&py<=Y+h);if(fr&&i>=0){cur=i;q('zfz').value=(photos[i]?.z||1)*100;drag=[px,py]}return}
 if(!origC)return;
 if(tab==='aura'&&q('zax').value==='tap')return autoAura(px/c.width,py/c.height);
 if(masking()){if(tab==='dbl'&&!second)return;if(tab==='aura'){if(!am)am=mk(c.width/4|0,c.height/4|0);vu.push(layer(am))}else if(tab==='dbl'){dm=dm||half();vu.push(layer(dm))}else{sm=sm||half();vu.push(layer(sm));path=[]}{const m=tab==='aura'?am:tab==='dbl'?dm:null;mpre=m&&m.getContext('2d').getImageData(0,0,m.width,m.height)}vr=[];drag=[px,py];brush(px,py,k);dirty=true;return later()}
 if(['text','dbl','sun'].includes(tab)){drag=[px,py];if(tab==='text')pos=[px,py];if(tab==='sun')sp=[px/(lo?pv.width:c.width),py/(lo?pv.height:c.height)];dirty=true;return later()}
 if(PRE.includes(tab))return;push();pushed=true;
 if(tab==='bg'&&q('zbm').value==='wand')return wand(px,py);
 if(tab==='face'){const R=q('zfs').value*k,m=q('zfm').value;if(m==='push'){down=[px,py]}else{const s=(m==='big'?.25:-.25)*q('zfk').value/100;warp(px,py,R,(X,y,r)=>{const f=1-s*(1-r)**2;return[px+(X-px)*f,py+(y-py)*f]})}return}
 if(tab==='hide'){const n=Math.max(c.width,c.height)/60,t=mk(c.width/n|0||1,c.height/n|0||1);t.getContext('2d').drawImage(c,0,0,t.width,t.height);fx=mk(c.width,c.height);const f=fx.getContext('2d');f.imageSmoothingEnabled=q('zhm').value==='blur';f.drawImage(t,0,0,c.width,c.height)}
 if(tab==='heal')mask=new Uint8Array(c.width*c.height);if(tab==='make')paint=mk(c.width,c.height);down=[px,py];bx=null;dab(px,py,k)}
function move(e){const[px,py,k]=xy(e);
 if(drag){if(tab==='frame'){const p=photos[cur];if(p){p.dx+=px-drag[0];p.dy+=py-drag[1]}}
  else if(masking()){if(px===drag[0]&&py===drag[1])return;const n=Math.ceil(Math.hypot(px-drag[0],py-drag[1])/(5*k))||1;for(let i=1;i<=n;i++)brush(drag[0]+(px-drag[0])*i/n,drag[1]+(py-drag[1])*i/n,k)}
  else if(tab==='text')pos=[px,py];else if(tab==='sun')sp=[px/(lo?pv.width:c.width),py/(lo?pv.height:c.height)];else off=[off[0]+px-drag[0],off[1]+py-drag[1]];drag=[px,py];return later()}
 if(down&&tab!=='face'){const n=Math.ceil(Math.hypot(px-down[0],py-down[1])/(4*k))||1;for(let i=1;i<=n;i++)dab(down[0]+(px-down[0])*i/n|0,down[1]+(py-down[1])*i/n|0,k);down=[px,py]}}
function end(e){if(drag){if(tab==='bg'&&path&&path.length>2){const g=sm.getContext('2d');g.globalCompositeOperation='source-over';g.fillStyle='#3f7';g.beginPath();path.forEach(p=>g.lineTo(...p));g.fill()}path=null;if(masking()){const m=tab==='aura'?am:tab==='dbl'?dm:null;if(m&&mpre)mix(m.getContext('2d'),m,mpre,q(tab==='aura'?'zaf':'zdk').value/100);mpre=null;later()}else note()}drag=null;pushed=false;if(!down)return;const[px,py,k]=xy(e),[ax,ay]=down;down=null;
 if(tab==='face')warp(px,py,q('zfs').value*k,(X,y,r)=>{const f=(1-r*r)**2*q('zfk').value/100;return[X-(px-ax)*f,y-(py-ay)*f]});
 if(tab==='hide'||tab==='bg')mix(x,c,pre,q(tab==='hide'?'zhh':'zbf').value/100,bx);
 if(tab==='heal'){const b=pre,f=q('zhf').value/100,r=bx;work(()=>{x.putImageData(b,0,0);heal();mix(x,c,b,f,r)})}}
/* một ngón: sửa; hai ngón: phóng và dời ảnh */
const M=c.parentElement,two=()=>{const[a,b]=[...P2.values()],r=M.getBoundingClientRect();return{d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,x:(a[0]+b[0])/2-r.left-r.width/2,y:(a[1]+b[1])/2-r.top-r.height/2}};
M.onpointerdown=e=>{hot=true;try{M.setPointerCapture(e.pointerId)}catch(_){}P2.set(e.pointerId,[e.clientX,e.clientY]);
 if(P2.size===2){if(pushed){hist.pop()();pushed=false}down=drag=null;settle();hot=false;pinch={...two(),z,tx,ty};return}
 if(P2.size===1&&!pinch&&e.target===c)start(e)};
M.onpointermove=e=>{if(!P2.has(e.pointerId))return;P2.set(e.pointerId,[e.clientX,e.clientY]);if(!pinch)return move(e);if(P2.size<2)return;const n=two();z=Math.min(8,Math.max(1,pinch.z*n.d/pinch.d));const s=z/pinch.z;tx=z>1?n.x-(pinch.x-pinch.tx)*s:0;ty=z>1?n.y-(pinch.y-pinch.ty)*s:0;view()};
/* thả tay: trả canvas về cỡ đầy đủ */
function settle(){hot=false;if(lo)preview();if(loF)compose(true)}
st.addEventListener('pointerdown',e=>{if(e.target.type==='range')hot=true},true);
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(hot&&e.target.type==='range')settle()},true);
M.onpointerup=M.onpointercancel=e=>{if(!P2.delete(e.pointerId))return;hot=false;if(pinch){if(!P2.size)pinch=null;return}end(e);settle()};
const open=(f,done)=>{if(!f)return;const i=new Image();i.onload=()=>{done(i);URL.revokeObjectURL(i.src)};i.src=URL.createObjectURL(f)};
q('zso').onchange=e=>open(e.target.files[0],i=>{own=true;opened=i;load(i,i.width,i.height);setTab(tab)});
q('zdf').onchange=e=>open(e.target.files[0],i=>{second=i;dirty=true;preview()});
q('znf').onchange=e=>open(e.target.files[0],i=>{bgImg=i;q('znm').value='img';dirty=true;preview()});
st.addEventListener('input',e=>{const t=e.target;if(t.type==='file'||t.id==='zax')return;if(tab==='frame'){if(t.id==='zfz'&&photos[cur])photos[cur].z=t.value/100;begin();later()}else if(PRE.includes(tab)){dirty=true;if(t.id!=='zsa')later()}});
st.addEventListener('change',e=>{const t=e.target;if(t.type==='file')return;if(t.id==='zsa')later();if(t.id==='zbm'){if(!masking()){restore();sm=null;dirty=false;vu=[]}return}
 if(/^z(dt|dh|ds|ae|ab|ax)$/.test(t.id)){last=cfg();return}if(tab==='frame'){if(last.v[0])note();else last=cfg()}else if(PRE.includes(tab))note()});
q('zaa').onclick=()=>autoAura(.5,.5);
q('zcut').onclick=()=>{if(sm)commit()};
q('zfp').multiple=true;
const addPhotos=(files,one)=>{if(!q('zfl').value)return alert('Chọn mẫu khung trước.');begin();Promise.all([...files].map(f=>new Promise(r=>open(f,r)))).then(list=>{for(const i of list){let n=cur;if(!one){n=0;while(photos[n])n++}photos[n]=shrink2(i)}compose(true);note()})};
q('zfp').onchange=e=>{addPhotos(e.target.files);e.target.value=''};q('zf1').onchange=e=>{addPhotos(e.target.files,true);e.target.value=''};
st.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>setTab(b.dataset.k));
q('zsu').onclick=()=>{if(vu.length){vr.push(vu.pop()());return}if(dirty&&pv){const again=()=>{dirty=true;preview();return()=>{restore();dirty=false;return again}};restore();dirty=false;vr=[again];return}restore();const h=hist.pop();if(h)redo.push(h())};
q('zre').onclick=()=>{if(vr.length){vu.push(vr.pop()());return}restore();dirty=false;const h=redo.pop();if(h)hist.push(h())};
q('zcm').onpointerdown=()=>{if(!origC)return;cmp=get();x.clearRect(0,0,c.width,c.height);x.drawImage(origC,0,0)};
q('zcm').onpointerup=q('zcm').onpointercancel=q('zcm').onpointerleave=()=>{if(cmp){x.putImageData(cmp,0,0);cmp=null}};
q('zsx').onclick=()=>{if(fr){compose();fr=false}if(dirty)commit();else restore();st.style.display='none';if(hist.length)say('Phần sửa chưa Áp dụng vẫn giữ trong Xưởng.')};
document.getElementById('save').insertAdjacentHTML('afterend','<button id="studio" class="go">Xưởng sửa ảnh</button>');
/* giữ phần đang sửa khi đóng rồi mở lại */
const now=()=>[JSON.stringify(P),spots.length,F&&F.reduce((a,v)=>a+Math.abs(v),0)].join();
/* dựng ảnh màn chính (đã áp màu); giữ vùng trong suốt nếu có */
function grab(max){const[a,ax]=full(max);if(base&&base.cut){ax.clearRect(0,0,a.width,a.height);ax.drawImage(img,0,0,a.width,a.height)}
 const im=ax.getImageData(0,0,a.width,a.height);if(!(base&&base.cut)&&!im.data[3])throw new Error('Máy không đủ bộ nhớ');L=L||lutNow();ax.putImageData(process(im),0,0);return a}
document.getElementById('studio').onclick=()=>{st.style.display='flex';setTab(tab);if(!img||(img===sImg&&refLut===sLut&&now()===sig))return;
 const keep=hist.length&&!confirm('Ảnh ở màn chính đã đổi. Lấy ảnh mới và bỏ phần đang sửa?');sImg=img;sLut=refLut;sig=now();
 if(keep){own=true;return}work(()=>{const a=grab(MAXW);load(a,a.width,a.height);own=false;opened=null;setTab(tab)})};
/* Áp dụng: đưa phần sửa về màn chính. Chỉ vùng đã sửa lấy từ Xưởng, vùng còn lại giữ nguyên độ phân giải gốc */
/* nới mặt nạ và làm mềm mép để không lộ đường viền quanh vùng đã sửa */
function feather(m){const d=m.data,W=m.width,H=m.height;for(let i=0;i<d.length;i+=4)d[i]=d[i+1]=d[i+2]=d[i+3];box(d,W,H,Math.max(2,Math.round(Math.max(W,H)/700)));for(let i=0;i<d.length;i+=4)d[i+3]=Math.min(255,d[i]*2)}
function apply(){if(!origC){st.style.display='none';return}if(fr){compose();fr=false}if(pv)commit();
 const W0=c.width,H0=c.height,cur=get().data,o=origC.getContext('2d').getImageData(0,0,W0,H0).data,m=new ImageData(W0,H0);let n=0,cut=false;
 for(let i=0;i<cur.length;i+=4){if(cur[i+3]<250)cut=true;if(Math.abs(cur[i]-o[i])>2||Math.abs(cur[i+1]-o[i+1])>2||Math.abs(cur[i+2]-o[i+2])>2||Math.abs(cur[i+3]-o[i+3])>2){m.data[i+3]=255;n++}}
 if(!n&&!own){st.style.display='none';return}
 if(!cut&&!own)feather(m);
 if(vid&&!confirm('Đang sửa video: Áp dụng sẽ biến khung hình này thành ảnh. Tiếp tục?'))return;
 let out;if(own){out=mk(W0,H0);out.getContext('2d').drawImage(c,0,0)}
 else{out=grab(1e9);const W=out.width,H=out.height,mc=mk(W0,H0),r=mk(W,H),g=r.getContext('2d'),t=out.getContext('2d');mc.getContext('2d').putImageData(m,0,0);
  g.drawImage(c,0,0,W,H);g.globalCompositeOperation='destination-in';g.drawImage(mc,0,0,W,H);
  /* chỉ đè lớp đã sửa lên trên, không cộng sáng: mép chuyển mềm, không thể sáng hơn cả hai lớp.
     Riêng tách nền phải đục lỗ trước để giữ phần trong suốt */
  if(cut){t.globalCompositeOperation='destination-out';t.drawImage(mc,0,0,W,H)}t.globalCompositeOperation='source-over';t.drawImage(r,0,0);r.width=0}
 if(vid)first=base;else if(opened||!first){first=opened||out;opened=null}out.steps=own?[]:[...(base.steps||[]),{...pack(),fx:LOG.slice()}];out.cut=cut;out.slices=own?pages:base&&base.slices;snap();
 back.push({out,base,P:{...P},G:{...G},F:F&&F.slice(),spots:spots.slice(),refLut,ref,refS,noiseInfo,H:H_});if(back.length>2)back.shift();
 base=out;$('v').hidden=$('work').hidden=false;fresh();if(cut)$('fmt').value='png';
 hist=[];redo=[];own=false;sImg=null;origC=null;st.style.display='none';say('Đã áp dụng. Chỉnh tiếp hoặc bấm Lưu ảnh.')}
q('zsp').oninput=()=>q('zsunc').value=q('zsp').value;
q('zsr').onchange=e=>open(e.target.files[0],i=>{sunFrom(i);dirty=true;preview()});
q('zsok').onclick=()=>work(()=>apply());
/* hoàn tác ở màn chính lùi được cả bước Áp dụng */
const snap0=snap,undo0=$('ub').onclick;let rdo=[];
$('ub').textContent='←';$('ub').insertAdjacentHTML('afterend','<button id="redo" aria-label="Làm lại" disabled>→</button>');
snap=()=>{const t=H_[H_.length-1];snap0();if(back.length&&back[back.length-1].out!==base)back=[];if(back.length)$('ub').disabled=false;if(H_[H_.length-1]!==t)rdo=[];$('redo').disabled=!rdo.length};
/* đổi ảnh nền (cắt tự do) mà vẫn hoàn tác được */
window.rebase=o=>{snap();back.push({out:o,base,P:{...P},G:{...G},F:F.slice(),spots:spots.slice(),refLut,ref,refS,noiseInfo,H:H_});if(back.length>2)back.shift();o.steps=base.steps;base=o;G={rot:0,flip:false,ratio:0};P.tilt=P.ox=P.oy=0;rdo=[];$('redo').disabled=true;setup()};
/* preset: lặp lại các bước đã Áp dụng (màu rồi nắng/làm nét) */
window.replaySteps=steps=>{for(const s of steps){unpack(s);const a=grab(1e9),was=tab;c.width=a.width;c.height=a.height;x.drawImage(a,0,0);
 for(const f of s.fx||[]){tab=f.t;inputs().forEach((e,i)=>e.type==='checkbox'?e.checked=f.v[i]:e.value=f.v[i]);sp=f.sp.slice();pv=get();if(tab==='sun'){x.save();sun();x.restore()}else sharpen(q('zsa').value/100);pv=null}
 tab=was;const o=mk(c.width,c.height);o.getContext('2d').drawImage(c,0,0);o.cut=base.cut;o.steps=[...(base.steps||[]),s];snap();
 back.push({out:o,base,P:{...P},G:{...G},F:F.slice(),spots:spots.slice(),refLut,ref,refS,noiseInfo,H:H_});if(back.length>2)back.shift();base=o;hist=[];redo=[];LOG=[];sImg=null;origC=null;fresh()}};
const cap=()=>({base,P:{...P},G:{...G},F:F.slice(),spots:spots.slice(),refLut,ref,refS,noiseInfo,H:H_.slice(),B:back.slice()});
const put=o=>{base=o.base;P={...o.P};G={...o.G};refLut=o.refLut;ref=o.ref;refS=o.refS;noiseInfo=o.noiseInfo;L=null;setup();F=o.F.slice();spots=o.spots.slice();H_=(o.H).slice();hB=base;back=(o.B||back).slice();show($('strip')?.querySelector('[aria-pressed=true]')?.dataset.t||'light');queue()};
$('ub').onclick=()=>{snap();const now_=cap();if(H_.length>1)undo0();else if(back.length){const b=back.pop();put({...b,H:b.H,B:back});say('Đã hoàn tác bước Áp dụng.')}else return;rdo.push(now_);$('redo').disabled=false};
$('redo').onclick=()=>{if(!rdo.length)return;put(rdo.pop());$('redo').disabled=!rdo.length;$('ub').disabled=H_.length<2&&!back.length};
function split(){say('Đang cắt trang…');setTimeout(async()=>{try{const a=grab(1e9),n=base.slices,w=a.width/n|0,png=$('fmt').value==='png',files=[];
 for(let i=0;i<n;i++){const t=mk(w,a.height);t.getContext('2d').drawImage(a,-i*w,0);const b=await new Promise(r=>t.toBlob(r,png?'image/png':'image/jpeg',.95));files.push(new File([b],`trang-${i+1}.${png?'png':'jpg'}`,{type:b.type}))}
 if(navigator.maxTouchPoints&&navigator.canShare?.({files}))try{await navigator.share({files});return}catch(e){if(e.name==='AbortError')return}
 for(const f of files){const l=document.createElement('a');l.href=URL.createObjectURL(f);l.download=f.name;l.click();await new Promise(r=>setTimeout(r,300))}say('Đã xuất '+n+' trang.')}catch(e){say('Lỗi xuất: '+e.message)}},50)}
/* xem ảnh gốc: luôn giữ riêng tấm ảnh chọn ban đầu, kể cả sau khi Áp dụng nhiều lần */
let first=null,opened=null;
setTimeout(()=>document.fonts.load('italic 500 19px "Cormorant Garamond"','Ảnh gốc'),1500);
const ov=mk(1,1);ov.id='ov';ov.style.cssText='position:fixed;z-index:1001;object-fit:contain;background:#080603;pointer-events:none';
function peek(on,host){const main=!host||host===$('box'),t=main?$('v'):c;let im=vid?(main?frame(vid):null):!main&&opened||first||base;if(!on||!im){ov.remove();return false}
 /* cùng cắt, xoay như ảnh đang chỉnh */
 if(!vid&&im!==opened){const keep=base;base=im;try{im=geometry()}finally{base=keep}}
 const r=t.getBoundingClientRect(),h=t.parentElement.getBoundingClientRect(),same=Math.abs(im.width/im.height-t.width/t.height)<.01,n=Math.min(t.width/im.width,t.height/im.height);
 ov.width=same?t.width:Math.round(im.width*n);ov.height=same?t.height:Math.round(im.height*n);const g=ov.getContext('2d');g.drawImage(shrink(im,ov.width,ov.height,'#fff'),0,0);
 ov.style.clipPath=`inset(${Math.max(0,h.top-r.top)}px ${Math.max(0,r.right-h.right)}px ${Math.max(0,r.bottom-h.bottom)}px ${Math.max(0,h.left-r.left)}px)`;
 /* cỡ chữ cố định theo màn hình, không phụ thuộc cỡ ảnh */
 const k=1/(Math.min(r.width/ov.width,r.height/ov.height)||1),f=19*k;g.font=`italic 500 ${f}px "Cormorant Garamond",Georgia,serif`;g.letterSpacing=`${.6*k}px`;g.shadowColor='#000c';g.shadowBlur=6*k;g.shadowOffsetY=k;g.fillStyle='#fff8e8';g.fillText('Ảnh gốc',14*k,26*k);
 Object.assign(ov.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});document.body.append(ov);return true}
window.peek=peek;
const pick0=$('fs').onchange;$('fs').onchange=async e=>{const b=base;await pick0(e);if(base!==b){first=base;opened=null}};
/* xem ảnh gốc: chạm 1 lần để bật, chạm lần nữa (hoặc chạm chỗ khác) để tắt */
function holdBtn(b,host){const set=on=>{if(on){if(vid&&host()!==c.parentElement)vid.pause();on=peek(true,host());if(!on)say('Chưa có ảnh gốc để xem.')}else peek(false);b.classList.toggle('on',on)};
 b.onpointerdown=b.onpointerup=b.onpointercancel=b.onpointerleave=null;b.onclick=()=>set(!b.classList.contains('on'));
 document.addEventListener('pointerdown',e=>{if(b.classList.contains('on')&&!b.contains(e.target))set(false)},true);
 addEventListener('resize',()=>b.classList.contains('on')&&set(false))}
holdBtn($('orig'),()=>$('box'));holdBtn(q('zcm'),()=>c.parentElement);
/* Đặt lại: về ảnh ban đầu, bấm ← để lấy lại */
const reset0=$('reset').onclick;
/* xoá sạch mọi thứ Xưởng đang giữ, để lần mở sau lấy lại ảnh gốc */
function resetStudio(){st.querySelectorAll('.o input,.o select').forEach(e=>{if(e.type==='file')e.value='';else if(e.type==='checkbox')e.checked=e.defaultChecked;else if(e.tagName==='SELECT')e.selectedIndex=Math.max(0,[...e.options].findIndex(o=>o.defaultSelected));else e.value=e.defaultValue});
 hist=[];redo=[];vu=[];vr=[];photos=[];pv=origC=sImg=sLut=opened=second=bgImg=fc=am=dm=sm=pre=pos=mask=paint=fx=null;sig='';own=dirty=fr=false;pages=1;off=[0,0];sp=[.12,.08]}
$('reset').onclick=()=>{resetStudio();rdo=[];$('redo').disabled=true;if(vid||!first||base===first)return reset0();snap();
 back.push({out:first,base,P:{...P},G:{...G},F:F.slice(),spots:spots.slice(),refLut,ref,refS,noiseInfo,H:H_});if(back.length>2)back.shift();base=first;fresh();say('Đã về ảnh gốc ban đầu. Bấm ← để lấy lại.')};
/* ảnh đã tách nền: xuất PNG giữ nền trong suốt */
const exp=$('save').onclick;
$('save').onclick=()=>{if(!vid&&base&&base.slices>1&&!toLib)return split();if(vid||!(base&&base.cut)||$('fmt').value!=='png')return exp();say('Đang xuất ảnh cỡ gốc, vui lòng chờ…');
 setTimeout(()=>{try{grab(1e9).toBlob(b=>b?save('anh-da-chinh.png',b):say('Máy không đủ bộ nhớ để xuất cỡ này.'),'image/png')}catch(e){say('Máy không đủ bộ nhớ để xuất cỡ gốc.')}},50)};
})();
