/* Bộ lọc khoá mã, cắt tự do, chữ nâng cao, hiệu ứng Tết */
(()=>{
const el=(h,p=document.body)=>{p.insertAdjacentHTML('beforeend',h);return p.lastElementChild};
el(`<style>#msg{z-index:1000}.xo{position:fixed;inset:0;z-index:900;background:#080603;color:#f6ead0;display:flex;flex-direction:column;gap:8px;padding:calc(12px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom))}.xo[hidden]{display:none}.xo button,.xo input,.xb{background:#171006;color:#f6ead0;border:1px solid #f2c14e55;border-radius:20px;padding:9px 14px}.xo .go{color:#1a1202}.xl{flex:1;overflow:auto;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start}
#cst{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}#cw{position:relative;clip-path:inset(-15px);touch-action:none}#cw canvas{display:block;width:100%;height:100%}#cb{position:absolute;border:2px solid #f2c14e;box-shadow:0 0 0 9999px #000a;cursor:move}#cb i{position:absolute;width:30px;height:30px;margin:-15px;border-radius:50%;background:#f2c14e}
header .xb{font-size:12px;padding:4px 10px;margin-left:4px}#tet{display:flex;gap:4px;margin-left:auto}#tet .xb{font-size:12px;padding:6px 7px;opacity:.55}#tet [aria-pressed=true]{opacity:1;color:#f2c14e!important;background:#171006!important}.tfx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}#fw{z-index:3}#fx{z-index:4}body:has(#edit:not([hidden]) #work:not([hidden])) .tfx{display:none}</style>`,document.head);
const head=document.querySelector('header'),hb=(t,f)=>el(`<button class="xb">${t}</button>`,head).onclick=f;
/* bộ lọc */
const F=el(`<div class="xo" hidden><b>Bộ lọc màu</b><div><input id="fc" placeholder="Nhập mã mở khoá" autocapitalize="characters"> <button id="fo" class="go">Mở khoá</button></div><div class="xl" id="fl"></div><button id="fp" hidden>Đăng công thức của tôi thành bộ lọc</button><button id="fx0">Đóng</button></div>`);
const store_=(k,v)=>{try{if(v!==undefined)localStorage.setItem(k,v);return localStorage.getItem(k)}catch(e){return null}};
const dev=()=>store_('wc_dev')||store_('wc_dev',crypto.randomUUID());
async function open_(code){if(!sb)return say('Cần có mạng để mở bộ lọc.');const id=dev();if(!id)return say('Trình duyệt đang chặn bộ nhớ, chưa mở khoá được.');
 if(code){const a=await sb.rpc('redeem_code',{p_code:code,p_device:id});if(a.error)return say(a.error.message);store_('wc_ok','1');say('Đã mở khoá bộ lọc.')}
 const r=await sb.rpc('get_filters',{p_device:id});if(r.error)return say(r.error.message);$('fc').parentElement.hidden=true;$('fl').innerHTML='';
 for(const f of r.data){const b=el('<button></button>',$('fl'));b.textContent=f.name;b.onclick=()=>{if(!src)return say('Hãy chọn ảnh trước.');unpack(f.data);F.hidden=true}}
 if(!r.data.length)$('fl').textContent='Chưa có bộ lọc nào.'}
const openF=()=>{F.hidden=false;$('fp').hidden=!user;if(store_('wc_ok'))open_();else $('fl').textContent='Nhập mã để mở khoá bộ lọc.'};
hb('Bộ lọc',openF);
new MutationObserver(()=>{const t=$('strip');if(document.body.dataset.m!=='fix'||$('sfl'))return;const b=document.createElement('button');b.id='sfl';
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="9" r="5.5"/><circle cx="15" cy="9" r="5.5"/><circle cx="12" cy="15" r="5.5"/></svg><span>Bộ lọc</span>';
 b.onclick=e=>{e.stopPropagation();openF()};t.prepend(b)}).observe($('strip'),{childList:true});
/* tên tác giả */
el('<small id="by">by persimmon1618</small>',$('drop'));
el('<style>#drop>#by{align-self:flex-end;margin:8px -18px -12px 0}</style>',document.head);
$('fo').onclick=()=>{const c=$('fc').value.trim().toUpperCase();if(c)open_(c)};$('fx0').onclick=()=>F.hidden=true;
$('fp').onclick=async()=>{await ready;const r=await sb.rpc('publish_filters',{p:load()});say(r.error?r.error.message:'Đã đăng '+r.data+' bộ lọc.')};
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
$('cok').onclick=()=>{const W=img.width,H=img.height,c=cv(Math.round((R[2]-R[0])*W),Math.round((R[3]-R[1])*H));c.getContext('2d').drawImage(img,-R[0]*W,-R[1]*H);base=c;G={rot:0,flip:false,ratio:0};P.tilt=P.ox=P.oy=0;setup();C.hidden=true;show('geo')};
/* chữ */
window.drawText=(x,c,pos)=>{const v=id=>+$(id).value,t=$('ztv').value.normalize('NFC'),s=c.width*v('zts')/100;x.save();x.font=`${s}px "${$('ztf').value}"`;x.textAlign='center';x.textBaseline='middle';
 const gap=s*v('ztg')/100,wd=i=>x.measureText([...t].slice(0,i).join('')).width+i*gap,ch=[...t],W=wd(ch.length)-gap;
 x.translate($('ztcx').checked||!pos?c.width/2:pos[0],$('ztcy').checked||!pos?c.height/2:pos[1]);x.rotate(v('ztr')*Math.PI/180);
 if(v('ztd')){x.save();x.scale(1,.45);const r=W*.6+s,g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(0,0,0,${v('ztd')/100})`);g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(-r,-r,r*2,r*2);x.restore()}
 const put=(q,X,Y)=>{if($('ztb').checked){x.shadowColor='#000c';x.shadowBlur=s*v('ztbl')/100;x.shadowOffsetX=x.shadowOffsetY=s*v('ztsd')/100}if(v('zto')){x.lineWidth=s*v('zto')/100;x.lineJoin='round';x.strokeStyle=$('ztoc').value;x.strokeText(q,X,Y);x.shadowColor='#0000'}x.fillStyle=$('ztc').value;x.fillText(q,X,Y)};
 const A=v('ztcu')/100*Math.PI*1.3;
 if(!A&&!gap)put(t,0,0);else ch.forEach((q,i)=>{const m=wd(i)+x.measureText(q).width/2-W/2;x.save();if(A){const r=W/A,a=m/r;x.translate(r*Math.sin(a),r*(1-Math.cos(a)));x.rotate(a)}else x.translate(m,0);put(q,0,0);x.restore()});
 x.restore()};
/* Tết: hoa đào đọng trên thanh dưới, pháo hoa */
const layer=id=>el(`<canvas id="${id}" class="tfx"></canvas>`),fc=layer('fw'),cvs=layer('fx'),f=fc.getContext('2d'),g=cvs.getContext('2d'),nav=document.querySelector('nav');
const bar=el('<div id="tet"></div>'),place=()=>($('signed').hidden?$('signin'):$('signed')).querySelector('.row').append(bar),on={};
new MutationObserver(place).observe($('signed'),{attributes:true});place();
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
for(const[k,n]of[['hoa','Hoa đào'],['phao','Pháo hoa']]){const b=el(`<button class="xb">${n}</button>`,bar),set=v=>{on[k]=v;b.setAttribute('aria-pressed',v)};set((store_('wc_'+k)??(calm?'0':'1'))==='1');b.onclick=()=>{set(!on[k]);store_('wc_'+k,on[k]?'1':'0')}}
const rnd=(a,b)=>a+Math.random()*(b-a),mk=(n,fn)=>{const c=cv(n,n),x=c.getContext('2d');x.translate(n/2,n/2);fn(x);return c};
/* cánh đào: đáy nhọn, đầu tròn khía nhẹ */
const petal=(x,r,a,b)=>{const q=x.createLinearGradient(0,r,0,-r);q.addColorStop(0,a);q.addColorStop(1,b);x.fillStyle=q;x.beginPath();x.moveTo(0,r);x.bezierCurveTo(-r*.5,r*.7,-r*.85,0,-r*.7,-r*.5);x.quadraticCurveTo(-r*.5,-r*1.02,-r*.1,-r*.86);x.lineTo(0,-r*.74);x.lineTo(r*.1,-r*.86);x.quadraticCurveTo(r*.5,-r*1.02,r*.7,-r*.5);x.bezierCurveTo(r*.85,0,r*.5,r*.7,0,r);x.fill()};
const spr=[['#e4577f','#ffd6e2'],['#f07c9e','#fff0f4'],['#d9436f','#ffb3c8']].map(([a,b])=>mk(64,x=>{x.shadowColor='#ff8fb066';x.shadowBlur=5;petal(x,27,a,b)}));
spr.push(mk(64,x=>{for(let i=0;i<5;i++){x.save();x.rotate(i*1.2566);x.translate(0,-15);petal(x,15,'#e4577f','#ffe6ee');x.restore()}x.fillStyle='#ffd45c';for(let i=0;i<7;i++){x.beginPath();x.arc(Math.cos(i*.9)*5,Math.sin(i*.9)*5,1.8,0,7);x.fill()}x.fillStyle='#b8305c';x.beginPath();x.arc(0,0,2.5,0,7);x.fill()}));
const born=top=>{const b=Math.random()<.06;return{x:rnd(0,innerWidth),y:top?rnd(-60,-8):rnd(-innerHeight,innerHeight*.6),s:b?rnd(3.6,5):rnd(1.7,3.4),v:rnd(.45,1.1),vx:0,vy:.6,a:rnd(0,6),w:rnd(.012,.035),k:b?3:Math.random()*3|0}};
let fall=Array.from({length:75},()=>born()),rest=[],pile=[],NR=nav.getBoundingClientRect();
const bin=x=>Math.max(0,x/5|0),floor=x=>{const m=26,d=Math.max(0,NR.left+m-x,x-NR.right+m);return NR.top+m-Math.sqrt(Math.max(0,m*m-d*d))};
const leaf=(p,x,y,a,sy)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(1,sy);const d=p.s*2.4;g.globalAlpha=p.s<2.3?.7:.96;g.drawImage(spr[p.k],-d/2,-d/2,d,d);g.restore()};
/* vuốt hoặc chạm để quét hoa */
let lx=0,ly=0;
const sweep=(x,y,first)=>{if(!on.hoa||!cvs.getClientRects().length)return;const c=v=>Math.max(-30,Math.min(30,v)),dx=first?0:c(x-lx),dy=first?0:c(y-ly);lx=x;ly=y;
 for(const p of fall){const d=Math.hypot(p.x-x,p.y-y);if(d<60){const q=1-d/60;p.vx+=dx*.12*q+(p.x-x)/40*q;p.vy+=dy*.08*q-q}}
 const n=rest.length;rest=rest.filter(r=>{const ry=floor(r.x)-r.h;if(Math.hypot(r.x-x,ry-y)>32)return true;fall.push({...r,y:ry-4,v:rnd(.45,1.1),w:rnd(.012,.035),vx:dx*.18+rnd(-1.3,1.3),vy:-rnd(1.2,3.5)});return false});
 if(n!==rest.length){pile=[];for(const r of rest)pile[bin(r.x)]=Math.max(pile[bin(r.x)]||0,r.h+r.s*.8)}};
addEventListener('pointerdown',e=>sweep(e.clientX,e.clientY,true),true);
addEventListener('mousemove',e=>sweep(e.clientX,e.clientY),true);
addEventListener('touchmove',e=>sweep(e.touches[0].clientX,e.touches[0].clientY),{passive:true,capture:true});
/* pháo hoa */
const COL=['#ffcf5a','#ff9a2e','#ff5d8f','#ff4a3d','#ffe9b0'],DOT=COL.map(c=>mk(32,x=>{const q=x.createRadialGradient(0,0,0,0,0,16);q.addColorStop(0,'#ffffff');q.addColorStop(.25,c);q.addColorStop(1,c+'00');x.fillStyle=q;x.fillRect(-16,-16,32,32)}));
let up=[],sp=[],next=0,last=0,idle=0;
const spark=(x,y,dx,dy,c,d,s,dr,cr)=>sp.push({x,y,dx,dy,c,d,s,dr,cr,l:1});
const burst=(x,y)=>{const c=Math.random()*5|0,willow=Math.random()<.25,cr=Math.random()<.45,V=Math.min(innerWidth,700)*.015*rnd(.85,1.15);
 for(let i=0;i<230;i++){const a=rnd(0,6.283),v=V*(.08+Math.pow(Math.random(),.6))*rnd(.8,1.15);
  spark(x,y,Math.cos(a)*v,Math.sin(a)*v-rnd(0,.5),willow?0:Math.random()<.22?(c+2)%5:c,willow?rnd(.004,.007):rnd(.006,.013),rnd(.5,1.2),rnd(.948,.97),cr)}};
const fit=(c,x,W,H,d)=>{if(c.width!==Math.round(W*d)||c.height!==Math.round(H*d)){c.width=Math.round(W*d);c.height=Math.round(H*d);x.setTransform(d,0,0,d,0,0)}};
function tick(now){requestAnimationFrame(tick);const k=Math.min(3,(now-last)/16.7);last=now;if(!cvs.getClientRects().length)return;
 const W=innerWidth,H=innerHeight,d=Math.min(2,devicePixelRatio);fit(cvs,g,W,H,d);fit(fc,f,W,H,d);NR=nav.getBoundingClientRect();g.clearRect(0,0,W,H);
 if(!on.phao){up=[];sp=[];f.clearRect(0,0,W,H)}else{
  if(now>next){next=now+rnd(1300,2600);const h=H-rnd(.13,.42)*H;up.push({x:rnd(.2,.8)*W,y:H,vx:rnd(-.6,.6),vy:-Math.sqrt(.36*h)})}
  f.globalAlpha=1;f.globalCompositeOperation='destination-out';f.fillStyle=`rgba(0,0,0,${1-Math.pow(.8,k)})`;f.fillRect(0,0,W,H);f.globalCompositeOperation='lighter';
  up=up.filter(r=>{r.x+=r.vx*k;r.y+=r.vy*k;r.vy+=.18*k;f.drawImage(DOT[4],r.x-3,r.y-3,6,6);spark(r.x,r.y,rnd(-.35,.35),rnd(.2,1.2),0,rnd(.03,.06),.7,.95);if(r.vy<-1)return true;burst(r.x,r.y);return false});
  f.lineCap='round';
  sp=sp.filter(p=>{const X=p.x,Y=p.y,q=Math.pow(p.dr,k);p.x+=p.dx*k;p.y+=p.dy*k;p.dx*=q;p.dy=p.dy*q+.03*k;if((p.l-=p.d*k)<=0)return false;
   if(p.l<.35&&Math.random()<.35)return true;
   f.globalAlpha=Math.min(1,p.l*1.6);f.strokeStyle=p.l>.86?'#fff6df':COL[p.c];f.lineWidth=(.4+1.5*p.l)*p.s;f.beginPath();f.moveTo(X,Y);f.lineTo(p.x,p.y);f.stroke();
   if(Math.random()<.12){const z=(3+6*p.l)*p.s;f.drawImage(DOT[p.c],p.x-z/2,p.y-z/2,z,z)}
   if(p.cr&&p.l<.3&&Math.random()<.05){f.fillStyle='#fff';f.fillRect(p.x+rnd(-6,6),p.y+rnd(-6,6),1.6,1.6)}
   return true});
  if(sp.length||up.length)idle=0;else if(++idle>40)f.clearRect(0,0,W,H)}
 if(!on.hoa)return;
 for(const r of rest)leaf(r,r.x,floor(r.x)-r.h-r.s*.4,r.a,.65);
 fall=fall.filter(p=>{p.a+=p.w*k;p.vx*=Math.pow(.95,k);p.vy+=(p.v-p.vy)*.04*k;p.x+=(p.vx+Math.sin(p.a)*.45)*k;p.y+=p.vy*k;if(p.x<-10)p.x=W+10;if(p.x>W+10)p.x=-10;
  let i=bin(p.x);if(p.vy>0&&p.y>=floor(p.x)-(pile[i]||0)&&p.y<NR.top+30&&rest.length<360){for(const j of[i-1,i+1])if(j>=0&&j<=bin(W)&&(pile[j]||0)<(pile[i]||0))i=j;const h=pile[i]||0;
   if(h<10){const x=i*5+rnd(0,5);rest.push({x,h,s:p.s,k:p.k,a:rnd(0,6)});pile[i]=h+p.s*.8;return false}}
  leaf(p,p.x,p.y,p.a,p.k===3?1:.35+.65*Math.abs(Math.cos(p.a*1.7)));return p.y<H+12});
 while(fall.length<75)fall.push(born(1))}
requestAnimationFrame(tick);
})();
