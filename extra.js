/* Bộ lọc khoá mã, cắt tự do, chữ nâng cao, hiệu ứng Tết */
(()=>{
const el=(h,p=document.body)=>{p.insertAdjacentHTML('beforeend',h);return p.lastElementChild};
el(`<style>#msg{z-index:1000}.xo{position:fixed;inset:0;z-index:900;background:#080603;color:#f6ead0;display:flex;flex-direction:column;gap:8px;padding:calc(12px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom))}.xo[hidden]{display:none}.xo button,.xo input,.xb{background:#171006;color:#f6ead0;border:1px solid #f2c14e55;border-radius:20px;padding:9px 14px}.xo .go{color:#1a1202}.xl{flex:1;overflow:auto;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start}
#cst{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}#cw{position:relative;clip-path:inset(-15px);touch-action:none}#cw canvas{display:block;width:100%;height:100%}#cb{position:absolute;border:2px solid #f2c14e;box-shadow:0 0 0 9999px #000a;cursor:move}#cb i{position:absolute;width:30px;height:30px;margin:-15px;border-radius:50%;background:#f2c14e}
header .xb{font-size:12px;padding:4px 10px;margin-left:4px}#tet{position:fixed;right:8px;top:calc(48px + env(safe-area-inset-top));z-index:6;display:flex;gap:6px}#tet .xb{font-size:12px;opacity:.6}#tet [aria-pressed=true]{opacity:1;color:#f2c14e!important;background:#171006!important}#fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:4}body:has(#edit:not([hidden]) #work:not([hidden])) :is(#tet,#fx){display:none}</style>`,document.head);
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
hb('Bộ lọc',()=>{F.hidden=false;$('fp').hidden=!user;if(store_('wc_ok'))open_()});
$('fo').onclick=()=>{const c=$('fc').value.trim().toUpperCase();if(c)open_(c)};$('fx0').onclick=()=>F.hidden=true;
$('fp').onclick=async()=>{await ready;const r=await sb.rpc('publish_filters',{p:load()});say(r.error?r.error.message:'Đã đăng '+r.data+' bộ lọc.')};
/* cắt tự do */
const C=el(`<div class="xo" hidden><div id="cst"><div id="cw"><canvas></canvas><div id="cb">${['0;top:0','100%;top:0','0;top:100%','100%;top:100%'].map((p,i)=>`<i data-h="${i}" style="left:${p}"></i>`).join('')}</div></div></div><button id="cok" class="go">Cắt</button><button id="cx">Huỷ</button></div>`);
const w=$('cw'),cb=$('cb');let R,D;
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const draw=()=>Object.assign(cb.style,{left:R[0]*100+'%',top:R[1]*100+'%',width:(R[2]-R[0])*100+'%',height:(R[3]-R[1])*100+'%'});
hb('Cắt',()=>{if(!src||vid)return say('Hãy chọn ảnh trước.');C.hidden=false;const s=$('cst'),k=Math.min((s.clientWidth-30)/img.width,(s.clientHeight-30)/img.height),c=w.firstElementChild;
 w.style.width=img.width*k+'px';w.style.height=img.height*k+'px';c.width=img.width*k*2;c.height=img.height*k*2;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 const a=img.width/img.height,cw=Math.min(1,9/16/a),ch=Math.min(1,a*16/9);R=[(1-cw)/2,(1-ch)/2,(1+cw)/2,(1+ch)/2];draw()});
cb.onpointerdown=e=>{cb.setPointerCapture(e.pointerId);D={h:e.target.dataset.h,x:e.clientX,y:e.clientY,R:[...R]}};
cb.onpointermove=e=>{if(!D)return;const b=w.getBoundingClientRect(),dx=(e.clientX-D.x)/b.width,dy=(e.clientY-D.y)/b.height,[l,t,r,u]=D.R;R=[...D.R];
 if(D.h===undefined){const x=lim(dx,-l,1-r),y=lim(dy,-t,1-u);R=[l+x,t+y,r+x,u+y]}else{const h=+D.h;h%2?R[2]=lim(r+dx,l+.08,1):R[0]=lim(l+dx,0,r-.08);h>1?R[3]=lim(u+dy,t+.08,1):R[1]=lim(t+dy,0,u-.08)}draw()};
cb.onpointerup=cb.onpointercancel=()=>D=null;$('cx').onclick=()=>C.hidden=true;
$('cok').onclick=()=>{const W=img.width,H=img.height,c=cv(Math.round((R[2]-R[0])*W),Math.round((R[3]-R[1])*H));c.getContext('2d').drawImage(img,-R[0]*W,-R[1]*H);base=c;G={rot:0,flip:false,ratio:0};P.tilt=P.ox=P.oy=0;setup();C.hidden=true};
/* chữ */
window.drawText=(x,c,pos)=>{const v=id=>+$(id).value,t=$('ztv').value.normalize('NFC'),s=c.width*v('zts')/100;x.save();x.font=`${s}px "${$('ztf').value}"`;x.textAlign='center';x.textBaseline='middle';
 const gap=s*v('ztg')/100,wd=i=>x.measureText([...t].slice(0,i).join('')).width+i*gap,ch=[...t],W=wd(ch.length)-gap;
 x.translate($('ztcx').checked||!pos?c.width/2:pos[0],$('ztcy').checked||!pos?c.height/2:pos[1]);x.rotate(v('ztr')*Math.PI/180);
 if(v('ztd')){x.save();x.scale(1,.45);const r=W*.6+s,g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(0,0,0,${v('ztd')/100})`);g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(-r,-r,r*2,r*2);x.restore()}
 const put=(q,X,Y)=>{if($('ztb').checked){x.shadowColor='#000c';x.shadowBlur=s*v('ztbl')/100;x.shadowOffsetX=x.shadowOffsetY=s*v('ztsd')/100}if(v('zto')){x.lineWidth=s*v('zto')/100;x.lineJoin='round';x.strokeStyle=$('ztoc').value;x.strokeText(q,X,Y);x.shadowColor='#0000'}x.fillStyle=$('ztc').value;x.fillText(q,X,Y)};
 const A=v('ztcu')/100*Math.PI*1.3;
 if(!A&&!gap)put(t,0,0);else ch.forEach((q,i)=>{const m=wd(i)+x.measureText(q).width/2-W/2;x.save();if(A){const r=W/A,a=m/r;x.translate(r*Math.sin(a),r*(1-Math.cos(a)));x.rotate(a)}else x.translate(m,0);put(q,0,0);x.restore()});
 x.restore()};
/* Tết: hoa đào và pháo hoa */
const cvs=el('<canvas id="fx"></canvas>'),g=cvs.getContext('2d'),bar=el('<div id="tet"></div>'),on={};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
for(const[k,n]of[['hoa','Hoa đào'],['phao','Pháo hoa']]){const b=el(`<button class="xb">${n}</button>`,bar),set=v=>{on[k]=v;b.setAttribute('aria-pressed',v)};set((store_('wc_'+k)??(calm?'0':'1'))==='1');b.onclick=()=>{set(!on[k]);store_('wc_'+k,on[k]?'1':'0')}}
const rnd=(a,b)=>a+Math.random()*(b-a),petal=any=>({x:rnd(0,innerWidth),y:any?rnd(0,innerHeight):-20,s:rnd(5,11),v:rnd(.4,1.1),a:rnd(0,6),w:rnd(.01,.03),o:rnd(.55,.95)}),P_=Array.from({length:26},()=>petal(1));
let up=[],sp=[],next=0,last=0;
function tick(now){requestAnimationFrame(tick);const k=Math.min(3,(now-last)/16.7);last=now;if(!cvs.getClientRects().length)return;
 const W=innerWidth,H=innerHeight,d=Math.min(2,devicePixelRatio);if(cvs.width!==W*d||cvs.height!==H*d){cvs.width=W*d;cvs.height=H*d}g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);
 if(on.phao){if(now>next){next=now+rnd(900,2200);up.push({x:rnd(.15,.85)*W,y:H,t:rnd(.12,.45)*H,c:[43,36,48,5,340][Math.random()*5|0]})}
  g.globalCompositeOperation='lighter';up=up.filter(r=>{r.y-=9*k;g.fillStyle='#ffe29a';g.fillRect(r.x,r.y,2,10);if(r.y>r.t)return true;for(let i=0;i<56;i++){const a=i/56*6.283,v=rnd(1.2,3.4);sp.push({x:r.x,y:r.y,dx:Math.cos(a)*v,dy:Math.sin(a)*v,l:1,c:r.c})}return false});
  sp=sp.filter(p=>{const X=p.x,Y=p.y;p.x+=p.dx*k;p.y+=p.dy*k;p.dy+=.035*k;p.dx*=.975;p.dy*=.975;p.l-=.014*k;if(p.l<=0)return false;g.strokeStyle=`hsla(${p.c},95%,66%,${p.l})`;g.lineWidth=2;g.beginPath();g.moveTo(X-p.dx*2,Y-p.dy*2);g.lineTo(p.x,p.y);g.stroke();return true});g.globalCompositeOperation='source-over'}
 if(on.hoa)P_.forEach((p,i)=>{p.y+=p.v*k;p.a+=p.w*k;p.x+=Math.sin(p.a)*.6*k;if(p.y>H+20)P_[i]=petal();g.save();g.translate(p.x,p.y);g.rotate(p.a);g.scale(1,.4+.6*Math.abs(Math.cos(p.a*1.7)));const s=p.s,gr=g.createLinearGradient(0,s,0,-s);gr.addColorStop(0,'#e8557f');gr.addColorStop(1,'#ffd3df');g.fillStyle=gr;g.globalAlpha=p.o;g.beginPath();g.moveTo(0,s);g.bezierCurveTo(-s*1.3,s*.2,-s*.8,-s*1.2,0,-s*.6);g.bezierCurveTo(s*.8,-s*1.2,s*1.3,s*.2,0,s);g.fill();g.restore()})}
requestAnimationFrame(tick);
})();
