/* Bộ lọc khoá mã, cắt tự do, chữ nâng cao, hiệu ứng Tết */
(()=>{
const el=(h,p=document.body)=>{p.insertAdjacentHTML('beforeend',h);return p.lastElementChild};
el(`<style>#msg{z-index:1000}.xo{position:fixed;inset:0;z-index:900;background:#080603;color:#f6ead0;display:flex;flex-direction:column;gap:8px;padding:calc(12px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom))}.xo[hidden]{display:none}.xo button,.xo input,.xb{background:#171006;color:#f6ead0;border:1px solid #f2c14e55;border-radius:20px;padding:9px 14px}.xo .go{color:#1a1202}.xl{flex:1;overflow:auto;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start}
#cst{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}#cw{position:relative;clip-path:inset(-15px);touch-action:none}#cw canvas{display:block;width:100%;height:100%}#cb{position:absolute;border:2px solid #f2c14e;box-shadow:0 0 0 9999px #000a;cursor:move}#cb i{position:absolute;width:30px;height:30px;margin:-15px;border-radius:50%;background:#f2c14e}
header .xb{font-size:12px;padding:4px 10px;margin-left:4px}#tet{display:flex;gap:4px;margin-left:auto}#tet .xb{font-size:12px;padding:6px 7px;opacity:.55}#tet [aria-pressed=true]{opacity:1;color:#f2c14e!important;background:#171006!important}.tfx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}#fw{z-index:3}#fx{z-index:4}body:has(#edit:not([hidden]) #work:not([hidden])) .tfx{display:none}</style>`,document.head);
const head=document.querySelector('header'),hb=(t,f)=>el(`<button class="xb">${t}</button>`,head).onclick=f;
/* bộ lọc */
const F=el(`<div id="flt" hidden><div class="fh"><b>Bộ lọc màu</b><button id="fx0" aria-label="Đóng">✕</button></div><div class="fk"><input id="fc" placeholder="Nhập mã mở khoá" autocapitalize="characters"><button id="fo" class="go">Mở khoá</button></div><div id="fl"></div><div class="fa" hidden><button id="fn" class="go">Cập nhật công thức mới</button><button id="fp">Đăng lại tất cả</button></div></div>`);
el(`<style>#flt{position:fixed;left:0;right:0;bottom:0;z-index:900;background:#100c06f5;color:#f6ead0;border-top:1px solid #f2c14e55;border-radius:18px 18px 0 0;padding:8px 10px calc(10px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px}#flt[hidden],#flt [hidden]{display:none}
#flt button,#flt input{background:#171006;color:#f6ead0;border:1px solid #f2c14e55;border-radius:16px;padding:7px 12px;font-size:13px}#flt .go{color:#1a1202}
.fh{display:flex;justify-content:space-between;align-items:center;font-size:14px}.fk,.fa{display:flex;gap:8px}.fk input,.fa button{flex:1;min-width:0}
#fl{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;min-height:74px;align-items:center;font-size:13px}
#flt #fl button{flex:0 0 94px;height:74px;padding:13px 5px;border-radius:10px;font-size:11.5px;line-height:1.25;overflow:hidden;background:repeating-linear-gradient(90deg,#f6ead0aa 0 5px,#0000 5px 11px) 4px 4px/calc(100% - 8px) 4px no-repeat,repeating-linear-gradient(90deg,#f6ead0aa 0 5px,#0000 5px 11px) 4px calc(100% - 4px)/calc(100% - 8px) 4px no-repeat,linear-gradient(160deg,#37270a,#120c03)}
#flt #fl button[aria-pressed=true]{border:2px solid #ffe29a;color:#ffe29a}body:has(#flt:not([hidden])) #work{visibility:hidden}body:has(#flt:not([hidden])) #msg{bottom:calc(220px + env(safe-area-inset-bottom))}</style>`,document.head);
const store_=(k,v)=>{try{if(v!==undefined)localStorage.setItem(k,v);return localStorage.getItem(k)}catch(e){return null}};
const dev=()=>store_('wc_dev')||store_('wc_dev',crypto.randomUUID());
const got={};let pick_='',busy_=0;
async function open_(code){if(!sb)return say('Cần có mạng để mở bộ lọc.');const id=dev();if(!id)return say('Trình duyệt đang chặn bộ nhớ, chưa mở khoá được.');
 if(code){const a=await sb.rpc('redeem_code',{p_code:code,p_device:id});if(a.error)return say(a.error.message);store_('wc_ok','1');say('Đã mở khoá bộ lọc.')}
 const r=await sb.rpc('list_filters',{p_device:id});if(r.error)return say(r.error.message);$('fc').parentElement.hidden=true;const l=$('fl'),at=l.scrollLeft;l.innerHTML='';
 for(const f of r.data){const b=el('<button></button>',l);b.textContent=f.name;b.setAttribute('aria-pressed',f.name===pick_);b.onclick=async()=>{if(!src)return say('Hãy chọn ảnh trước.');const me=++busy_;
  if(!got[f.name]){say('Đang tải bộ lọc…');const x=await sb.rpc('get_filter',{p_device:id,p_name:f.name});if(x.error||!x.data)return say('Không tải được bộ lọc, thử lại.');got[f.name]=x.data}
  if(me!==busy_)return;snap();unpack(got[f.name]);show(tab);pick_=f.name;for(const o of l.children)o.setAttribute('aria-pressed',o===b);say('Đã áp '+f.name+'.')}}
 if(!r.data.length)l.textContent='Chưa có bộ lọc nào.';l.scrollLeft=at}
const openF=()=>{if(tab==='geo')show('light');F.hidden=false;F.querySelector('.fa').hidden=!user;if(store_('wc_ok'))open_();else $('fl').textContent='Nhập mã để mở khoá bộ lọc.'};
hb('Bộ lọc',openF);
/* chọn công cụ khác, đổi trang hay đổi ảnh thì đóng bảng Bộ lọc */
addEventListener('click',e=>{if(e.target.closest('#strip button:not(#sfl),nav button,#zback,#zsave,#fold'))F.hidden=true},true);
for(const id of['fs','fvid'])$(id).addEventListener('change',()=>F.hidden=true);
new MutationObserver(()=>{const t=$('strip');if(document.body.dataset.m!=='fix'||$('sfl'))return;const b=document.createElement('button');b.id='sfl';
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="9" r="5.5"/><circle cx="15" cy="9" r="5.5"/><circle cx="12" cy="15" r="5.5"/></svg><span>Bộ lọc</span>';
 b.onclick=e=>{e.stopPropagation();openF()};t.prepend(b)}).observe($('strip'),{childList:true});
/* tên tác giả */
el('<small id="by">by persimmon1618</small>',$('drop'));
el('<style>#drop>#by{align-self:flex-end;margin:8px -18px -12px 0}</style>',document.head);
$('fo').onclick=()=>{const c=$('fc').value.trim().toUpperCase();if(c)open_(c)};$('fx0').onclick=()=>F.hidden=true;
$('fp').onclick=async()=>{const b=$('fp'),t=b.textContent;if(b.disabled)return;b.disabled=true;let n=0,err='';
 try{await ready;const a=Object.entries(load()).filter(([k,v])=>v&&!k.startsWith('★ '));
  /* gửi từng công thức: gộp cả kho vào một lượt (vài MB) thì mạng điện thoại dễ đứt */
  for(const[k,v]of a){b.textContent=`Đang đăng ${n+1}/${a.length}…`;let r;
   for(let i=1;i<=3;i++){r=await sb.rpc('publish_filters',{p:{[k]:v}});if(!r.error||!/load failed|fetch|network|timeout/i.test(r.error.message))break;if(i<3)await new Promise(s=>setTimeout(s,1500*i))}
   if(r.error){err=r.error.message;break}n++}
  say(err?`Mới đăng ${n}/${a.length} bộ lọc, lỗi: ${err}`:`Đã đăng ${n} bộ lọc.`);if(store_('wc_ok'))await open_()}
 catch(e){say('Lỗi: '+e.message)}finally{b.disabled=false;b.textContent=t}};
/* chỉ đưa lên công thức mới hoặc vừa sửa: máy chủ tự so với bộ lọc đã đăng, không tải lại cả kho */
$('fn').onclick=async()=>{const b=$('fn');if(b.disabled)return;b.disabled=true;b.textContent='Đang cập nhật…';
 try{await ready;await queueSync();if(!pushOk)return say('Công thức chưa đồng bộ lên tài khoản. Kiểm tra mạng rồi bấm lại.');
  const r=await sb.rpc('publish_new');if(r.error)return say(r.error.message);const d=r.data;for(const k in got)delete got[k];
  if(store_('wc_ok'))await open_();say((d.added+d.updated?`Thêm ${d.added} mới, cập nhật ${d.updated} bộ lọc.`:'Không có công thức mới.')+(d.dup.length?' Trùng màu: '+d.dup.join('; '):''))}
 catch(e){say('Lỗi: '+e.message)}finally{b.disabled=false;b.textContent='Cập nhật công thức mới'}};
/* cắt tự do */
const C=el(`<div class="xo" hidden><div id="cst"><div id="cw"><canvas></canvas><div id="cb">${['0;top:0','100%;top:0','0;top:100%','100%;top:100%'].map((p,i)=>`<i data-h="${i}" style="left:${p}"></i>`).join('')}</div></div></div><button id="cok" class="go">Cắt</button><button id="cx">Huỷ</button></div>`);
const w=$('cw'),cb=$('cb');let R,D;
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const draw=()=>Object.assign(cb.style,{left:R[0]*100+'%',top:R[1]*100+'%',width:(R[2]-R[0])*100+'%',height:(R[3]-R[1])*100+'%'});
const openCrop=()=>{if(!src||vid)return say('Hãy chọn ảnh trước.');C.hidden=false;const s=$('cst'),k=Math.min((s.clientWidth-30)/img.width,(s.clientHeight-30)/img.height),c=w.firstElementChild;
 w.style.width=img.width*k+'px';w.style.height=img.height*k+'px';c.width=img.width*k*2;c.height=img.height*k*2;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 const a=img.width/img.height,cw=Math.min(1,9/16/a),ch=Math.min(1,a*16/9);R=[(1-cw)/2,(1-ch)/2,(1+cw)/2,(1+ch)/2];draw()};
new MutationObserver(()=>{const q=$('geo');if($('fcrop')||q.children.length<2)return;const b=document.createElement('button');b.id='fcrop';b.textContent='Cắt tự do';b.onclick=openCrop;q.insertBefore(b,q.children[2]||null)}).observe($('geo'),{childList:true});
cb.onpointerdown=e=>{cb.setPointerCapture(e.pointerId);D={h:e.target.dataset.h,x:e.clientX,y:e.clientY,R:[...R]}};
cb.onpointermove=e=>{if(!D)return;const b=w.getBoundingClientRect(),dx=(e.clientX-D.x)/b.width,dy=(e.clientY-D.y)/b.height,[l,t,r,u]=D.R;R=[...D.R];
 if(D.h===undefined){const x=lim(dx,-l,1-r),y=lim(dy,-t,1-u);R=[l+x,t+y,r+x,u+y]}else{const h=+D.h;h%2?R[2]=lim(r+dx,l+.08,1):R[0]=lim(l+dx,0,r-.08);h>1?R[3]=lim(u+dy,t+.08,1):R[1]=lim(t+dy,0,u-.08)}draw()};
cb.onpointerup=cb.onpointercancel=()=>D=null;$('cx').onclick=()=>C.hidden=true;
$('cok').onclick=()=>{const W=img.width,H=img.height,c=cv(Math.round((R[2]-R[0])*W),Math.round((R[3]-R[1])*H));c.getContext('2d').drawImage(img,-R[0]*W,-R[1]*H);rebase(c);C.hidden=true;show('geo')};
/* chữ */
window.drawText=(x,c,pos)=>{const v=id=>+$(id).value,t=$('ztv').value.normalize('NFC'),s=c.width*v('zts')/100;x.save();x.font=`${s}px "${$('ztf').value}"`;x.textAlign='center';x.textBaseline='middle';
 const gap=s*v('ztg')/100,wd=i=>x.measureText([...t].slice(0,i).join('')).width+i*gap,ch=[...t],W=wd(ch.length)-gap;
 x.translate($('ztcx').checked||!pos?c.width/2:pos[0],$('ztcy').checked||!pos?c.height/2:pos[1]);x.rotate(v('ztr')*Math.PI/180);
 if(v('ztd')){x.save();x.scale(1,.45);const r=W*.6+s,g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(0,0,0,${v('ztd')/100})`);g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(-r,-r,r*2,r*2);x.restore()}
 const put=(q,X,Y)=>{if($('ztb').checked){x.shadowColor='#000c';x.shadowBlur=s*v('ztbl')/100;x.shadowOffsetX=x.shadowOffsetY=s*v('ztsd')/100}if(v('zto')){x.lineWidth=s*v('zto')/100;x.lineJoin='round';x.strokeStyle=$('ztoc').value;x.strokeText(q,X,Y);x.shadowColor='#0000'}x.fillStyle=$('ztc').value;x.fillText(q,X,Y)};
 const A=v('ztcu')/100*Math.PI*1.3;
 if(!A&&!gap)put(t,0,0);else ch.forEach((q,i)=>{const m=wd(i)+x.measureText(q).width/2-W/2;x.save();if(A){const r=W/A,a=m/r;x.translate(r*Math.sin(a),r*(1-Math.cos(a)));x.rotate(a)}else x.translate(m,0);put(q,0,0);x.restore()});
 x.restore()};
/* Tết: hoa mai vàng và pháo hoa vàng kim */
const layer=id=>el(`<canvas id="${id}" class="tfx" aria-hidden="true"></canvas>`),fc=layer('fw'),cvs=layer('fx'),f=fc.getContext('2d'),g=cvs.getContext('2d'),nav=document.querySelector('nav');
const bar=el('<div id="tet"></div>'),place=()=>($('signed').hidden?$('signin'):$('signed')).querySelector('.row').append(bar),on={},btn={};
new MutationObserver(place).observe($('signed'),{attributes:true});place();
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=(a,b)=>a+Math.random()*(b-a),mk=(n,fn)=>{const c=cv(n,n),x=c.getContext('2d');x.translate(n/2,n/2);fn(x);return c};
/* cánh mai: tròn đầu, gân mảnh */
const petal=(x,r)=>{const q=x.createLinearGradient(0,r,0,-r);q.addColorStop(0,'#c67800');q.addColorStop(.3,'#f2ae00');q.addColorStop(.72,'#ffd426');q.addColorStop(1,'#ffec8c');x.fillStyle=q;x.beginPath();x.moveTo(0,r);x.bezierCurveTo(-r*.25,r*.75,-r*1.05,r*.15,-r*.86,-r*.45);x.bezierCurveTo(-r*.68,-r*1.02,-r*.18,-r*.98,0,-r*.86);x.bezierCurveTo(r*.2,-r*1.04,r*.76,-r*.96,r*.88,-r*.4);x.bezierCurveTo(r*1.02,r*.18,r*.25,r*.75,0,r);x.fill();
 x.strokeStyle='#a8640050';x.lineWidth=r*.04;for(const a of[-.32,0,.32]){x.beginPath();x.moveTo(0,r*.8);x.quadraticCurveTo(a*r*.5,r*.1,a*r*1.5,-r*.55);x.stroke()}};
const shade=x=>{x.shadowColor='#2a1600b0';x.shadowBlur=5};
const spr=[mk(96,x=>{shade(x);for(let i=0;i<5;i++){x.save();x.rotate(i*1.2566+rnd(-.06,.06));x.translate(0,-22);petal(x,22);x.restore()}x.shadowBlur=0;
  for(let i=0;i<16;i++){const a=i*2.4,L=9+i%4*2.6,X=Math.cos(a)*L,Y=Math.sin(a)*L;x.strokeStyle='#d98200';x.lineWidth=1.1;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(X*.3,Y*.7,X,Y);x.stroke();x.fillStyle='#9c4a00';x.beginPath();x.arc(X,Y,1.9,0,7);x.fill()}
  x.fillStyle='#8a9a20';x.beginPath();x.arc(0,0,3.2,0,7);x.fill()}),
 mk(64,x=>{shade(x);petal(x,27)}),mk(64,x=>{shade(x);x.rotate(.25);x.scale(.68,1);petal(x,27)})];
const born=top=>{const b=Math.random()<.2;return{x:rnd(0,innerWidth),y:top?rnd(-60,-10):rnd(-innerHeight,innerHeight*.6),s:b?rnd(4.5,6.6):rnd(1.9,3.6),v:rnd(.4,1.05),vx:0,vy:.5,a:rnd(0,6),w:rnd(.009,.03),k:b?0:1+(Math.random()*2|0)}};
let fall=Array.from({length:55},()=>born()),rest=[],pile=[],NR=nav.getBoundingClientRect();
const bin=x=>Math.max(0,x/5|0),floor=x=>{const m=26,d=Math.max(0,NR.left+m-x,x-NR.right+m);return NR.top+m-Math.sqrt(Math.max(0,m*m-d*d))};
const leaf=(p,x,y,a,sy)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(1,sy);const d=p.s*2.4;g.globalAlpha=p.s<2.4?.75:.97;g.drawImage(spr[p.k],-d/2,-d/2,d,d);g.restore()};
let lx=0,ly=0;
const sweep=(x,y,first)=>{if(!on.tet||!on.hoa||!cvs.getClientRects().length)return;const c=v=>Math.max(-30,Math.min(30,v)),dx=first?0:c(x-lx),dy=first?0:c(y-ly);lx=x;ly=y;
 for(const p of fall){const d=Math.hypot(p.x-x,p.y-y);if(d<60){const q=1-d/60;p.vx+=dx*.12*q+(p.x-x)/40*q;p.vy+=dy*.08*q-q}}
 const n=rest.length;rest=rest.filter(r=>{const ry=floor(r.x)-r.h;if(Math.hypot(r.x-x,ry-y)>32)return true;fall.push({...r,y:ry-4,v:rnd(.4,1.05),w:rnd(.009,.03),vx:dx*.18+rnd(-1.3,1.3),vy:-rnd(1.2,3.5)});return false});
 if(n!==rest.length){pile=[];for(const r of rest)pile[bin(r.x)]=Math.max(pile[bin(r.x)]||0,r.h+2)}};
addEventListener('pointerdown',e=>sweep(e.clientX,e.clientY,true),true);
addEventListener('mousemove',e=>sweep(e.clientX,e.clientY),true);
addEventListener('touchmove',e=>sweep(e.touches[0].clientX,e.touches[0].clientY),{passive:true,capture:true});
/* pháo hoa */
const GOLD=['#ffd36b','#e3a132','#f7e3b0','#fff6e2','#ffbb45'],DOT=GOLD.map(c=>mk(32,x=>{const q=x.createRadialGradient(0,0,0,0,0,16);q.addColorStop(0,'#fffdf5');q.addColorStop(.22,c);q.addColorStop(1,c+'00');x.fillStyle=q;x.fillRect(-16,-16,32,32)}));
const stars=Array.from({length:14},()=>({x:Math.random(),y:rnd(.05,.75),t:rnd(0,6),v:rnd(.0006,.0017),s:rnd(2,5)}));
let up=[],sp=[],dust=[],queue=[],add=[],next=0,last=0,idle=0,raf=0;
const spark=(x,y,a,v,o)=>{if(sp.length+add.length<(innerWidth<700?650:900))add.push({x,y,dx:Math.cos(a)*v,dy:Math.sin(a)*v-(o.lift||0),l:1,...o})};
const burst=r=>{const{x,y,z,type}=r,V=Math.min(innerWidth,760)*.0135*z*rnd(.8,1.25),c=[0,0,2,4,1][Math.random()*5|0],al=.45+.55*Math.min(1,z),lift=rnd(0,.5);
 const many=(n,fn)=>{for(let i=0;i<n*z;i++)fn()},any=()=>rnd(0,6.283),vel=m=>V*(m+Math.pow(Math.random(),.57))*rnd(.85,1.15);
 if(type===0)many(170,()=>spark(x,y,any(),vel(.08),{d:rnd(.007,.013),dr:rnd(.95,.969),gr:.027,w:1.25*z,c:Math.random()<.2?3:c,al,lift}));
 if(type===1)many(120,()=>spark(x,y,any(),vel(.2)*.82,{d:rnd(.0036,.0056),dr:.957,gr:.043,w:z,c:Math.random()<.5?0:1,al,lift}));
 if(type===2){const n=9+(Math.random()*5|0);for(let i=0;i<n;i++)spark(x,y,i/n*6.283+rnd(-.3,.3),V*rnd(.75,1.25),{d:rnd(.008,.011),dr:.969,gr:.038,w:2.6*z,c,al,lift:.8,tail:1})}
 if(type===3)many(130,()=>spark(x,y,any(),vel(.05)*.9,{d:rnd(.008,.017),dr:rnd(.94,.965),gr:.022,w:.8*z,c:Math.random()<.5?2:3,al,lift,glit:1}))};
const fit=(c,x,W,H,d)=>{if(c.width!==Math.round(W*d)||c.height!==Math.round(H*d)){c.width=Math.round(W*d);c.height=Math.round(H*d);x.setTransform(d,0,0,d,0,0)}};
function fireworks(now,k,W,H){
 if(now>next&&!queue.length){let t=now;for(let i=Math.random()*3|0;i>=0;i--){queue.push(t);t+=rnd(230,780)}next=t+rnd(1700,3400)}
 while(queue.length&&queue[0]<=now){queue.shift();up.push({x:rnd(.13,.87)*W,y:H,vx:rnd(-.7,.7),vy:-Math.sqrt(.36*H*rnd(.48,.88)),z:rnd(.6,1.12),type:[0,0,0,1,1,2,3,3][Math.random()*8|0]})}
 f.globalAlpha=1;f.globalCompositeOperation='destination-out';f.fillStyle=`rgba(0,0,0,${1-Math.pow(.8,k)})`;f.fillRect(0,0,W,H);f.globalCompositeOperation='lighter';f.lineCap='round';
 up=up.filter(r=>{r.x+=r.vx*k;r.y+=r.vy*k;r.vy+=.18*k;f.globalAlpha=.85;f.drawImage(DOT[0],r.x-3,r.y-3,6,6);spark(r.x,r.y,rnd(1.2,1.9),rnd(.2,1.1),{d:rnd(.03,.065),dr:.95,gr:.02,w:.7,c:1,al:.8});if(r.vy<-1)return true;burst(r);return false});
 sp=sp.filter(p=>{const X=p.x,Y=p.y,q=Math.pow(p.dr,k);p.x+=p.dx*k;p.y+=p.dy*k;p.dx*=q;p.dy=p.dy*q+p.gr*k;p.l-=p.d*k;
  if(p.l<=0){if(Math.random()<.2&&dust.length<170)dust.push({x:p.x,y:p.y,l:1,c:p.c});return false}
  if(p.tail&&Math.random()<.8)spark(p.x,p.y,rnd(0,6.283),rnd(.1,.7),{d:rnd(.022,.045),dr:.95,gr:.025,w:.8,c:p.c,al:p.al,glit:1});
  if(p.glit&&p.l<.5&&Math.random()<.42)return true;
  f.globalAlpha=Math.min(1,p.l*1.6)*p.al;f.strokeStyle=p.l>.85?GOLD[3]:GOLD[p.c];f.lineWidth=p.w*(.35+p.l);f.beginPath();f.moveTo(X,Y);f.lineTo(p.x,p.y);f.stroke();
  if(p.tail||Math.random()<.1){const s=(p.tail?4:6)*p.w*(.4+p.l);f.drawImage(DOT[p.c],p.x-s/2,p.y-s/2,s,s)}return true});
 sp.push(...add);add=[];
 dust=dust.filter(m=>{m.l-=.011*k;m.y+=.35*k;m.x+=rnd(-.25,.25);if(m.l>0&&Math.random()<.45){f.globalAlpha=m.l;f.fillStyle=GOLD[m.c];f.fillRect(m.x,m.y,1.4,1.4)}return m.l>0});
 if(sp.length||up.length||dust.length)idle=0;else if(++idle>30)f.clearRect(0,0,W,H);
 g.strokeStyle='#ffe7a8';g.lineWidth=.8;for(const s of stars){const a=Math.pow(Math.max(0,Math.sin(now*s.v+s.t)),8);if(a<.05)continue;const x=s.x*W,y=s.y*H,z=s.s*a;g.globalAlpha=a*.8;g.beginPath();g.moveTo(x-z,y);g.lineTo(x+z,y);g.moveTo(x,y-z);g.lineTo(x,y+z);g.stroke()}}
function tick(now){raf=requestAnimationFrame(tick);const k=Math.max(0,Math.min(3,(now-last)/16.7));last=now;if(!cvs.getClientRects().length)return;
 const W=innerWidth,H=innerHeight,d=Math.min(2,devicePixelRatio);fit(cvs,g,W,H,d);fit(fc,f,W,H,d);NR=nav.getBoundingClientRect();g.clearRect(0,0,W,H);
 if(on.phao)fireworks(now,k,W,H);else{up=[];sp=[];dust=[];queue=[];add=[];f.clearRect(0,0,W,H)}
 if(!on.hoa)return;
 for(const r of rest)leaf(r,r.x,floor(r.x)-r.h-r.s*.4,r.a,.62);
 fall=fall.filter(p=>{p.a+=p.w*k;p.vx*=Math.pow(.95,k);p.vy+=(p.v-p.vy)*.04*k;p.x+=(p.vx+Math.sin(p.a*1.3)*.45)*k;p.y+=p.vy*k;if(p.x<-10)p.x=W+10;if(p.x>W+10)p.x=-10;
  let i=bin(p.x);if(p.vy>0&&p.y>=floor(p.x)-(pile[i]||0)&&p.y<NR.top+30&&rest.length<280){for(const j of[i-1,i+1])if(j>=0&&j<=bin(W)&&(pile[j]||0)<(pile[i]||0))i=j;const h=pile[i]||0;
   if(h<10){rest.push({x:i*5+rnd(0,5),h,s:p.s,k:p.k,a:rnd(0,6)});pile[i]=h+Math.min(p.s,3.6)*.8;return false}}
  const t=Math.abs(Math.cos(p.a*1.7));leaf(p,p.x,p.y,p.a,p.k?.35+.65*t:.55+.45*t);return p.y<H+12});
 while(fall.length<55)fall.push(born(1))}
const run=()=>{const want=on.tet&&(on.hoa||on.phao)&&!document.hidden;
 if(want&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}
 if(!want){cancelAnimationFrame(raf);raf=0;up=[];sp=[];dust=[];queue=[];add=[];g.clearRect(0,0,cvs.width,cvs.height);f.clearRect(0,0,fc.width,fc.height)}};
const sync=()=>{for(const k in btn){btn[k].setAttribute('aria-pressed',on[k]);btn[k].disabled=k!=='tet'&&!on.tet}document.body.classList.toggle('tetbg',on.tet&&on.nen);run()};
for(const[k,n]of[['tet','Tết'],['hoa','Mai'],['phao','Pháo'],['nen','Nền']]){const b=btn[k]=el(`<button class="xb">${n}</button>`,bar);on[k]=(store_('wc_'+k)??(calm&&k!=='nen'?'0':'1'))==='1';b.onclick=()=>{on[k]=!on[k];store_('wc_'+k,on[k]?'1':'0');sync()}}
el('<style>body.tetbg #edit:has(>#drop:not([hidden])){background-color:#000;background-image:linear-gradient(#0000 72%,#000b),url(bg-tet.jpg);background-size:cover;background-position:center}#signed .row{gap:6px}#signed .row>button{padding:8px 10px}#tet{gap:3px}#tet .xb{font-size:11.5px;padding:6px 5px}</style>',document.head);
document.addEventListener('visibilitychange',run);sync();
})();
