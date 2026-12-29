/* Giả lập màu máy ảnh và cuộn phim: dùng cho ảnh, video và camera trực tiếp */
(()=>{
const R=40,O=65,Y=95,Gr=140,C=200,B=280;
/* c tương phản, g độ tối, s bão hoà, lo/hi điểm đen/trắng, sh/hl ám màu vùng tối/sáng, h [sắc,xoay,bão hoà,sáng], bw trộn đen trắng, gr hạt */
const SET={
'Fujifilm':{'Provia':{c:.18,s:1.06},'Velvia':{c:.38,s:1.25,h:[[Gr,4,1.15,-3],[B,-6,1.2,-5],[R,0,1.08,-2]]},'Astia':{c:.08,s:1.08,lo:.01,h:[[O,3,.94,3],[B,-4,1.12,0]]},
'Classic Chrome':{c:.22,s:.8,g:1.03,sh:[-.01,.005,.012],h:[[R,4,.9,-3],[B,-22,.85,-6],[Gr,-8,.75,-3]]},'Classic Neg':{c:.42,s:.86,lo:.02,sh:[-.02,.012,.016],hl:[.025,.004,-.02],h:[[Gr,30,.7,-5],[R,-4,1.06,-3],[B,-25,.8,-3]]},
'Nostalgic Neg':{c:.12,lo:.025,hl:[.04,.016,-.03],h:[[Y,-8,1.1,0],[B,-12,.85,0]]},'Reala Ace':{c:.24,s:1.02,h:[[O,0,.96,2]]},'Pro Neg Hi':{c:.25,s:.88,h:[[O,2,1.03,2]]},
'Eterna':{c:-.25,s:.72,lo:.035,hi:.965,sh:[-.008,.006,.012]},'Eterna Bleach':{c:.55,s:.5,sh:[-.006,.003,.01]},'Acros':{bw:[.25,.65,.1],c:.32,gr:18},'Acros lọc đỏ':{bw:[.6,.35,.05],c:.38,gr:18},'Pro Neg Std':{c:.06,s:.86,lo:.015},'Acros lọc vàng':{bw:[.4,.55,.05],c:.34,gr:18},'Sepia':{bw:[.3,.59,.11],c:.1,sh:[.035,.012,-.02],hl:[.07,.035,-.04]}},
'Công thức Fuji':{'Kodachrome 64':{c:.36,s:1.04,g:1.05,sh:[-.008,0,.008],hl:[.022,.006,-.018],h:[[R,3,1.14,-5],[B,-14,.92,-6],[Gr,-8,.82,-3]],gr:14},
'Trong trẻo':{c:-.05,s:1.02,g:.86,lo:.02,sh:[-.008,.004,.014],h:[[O,0,.94,3],[B,-6,1.05,4]]},'Hè Nhật':{c:.02,s:.92,g:.84,lo:.035,sh:[-.02,.012,.022],h:[[Gr,22,.85,6],[B,-24,1,5]]},
'Nắng chiều':{c:.22,s:1.08,lo:.015,sh:[.012,-.002,-.014],hl:[.07,.03,-.06],h:[[Y,-12,1.1,0]],gr:10},'Phố đêm':{c:.3,s:.96,g:1.04,sh:[-.03,.004,.042],hl:[.034,.004,-.012],h:[[O,-4,1.1,2]],gr:20},
'Ký ức 90s':{c:.06,s:.9,lo:.05,hi:.96,sh:[-.012,.016,.004],hl:[.04,.018,-.034],gr:24},'Rừng trầm':{c:.3,s:.82,g:1.1,sh:[-.012,.008,.006],h:[[Gr,28,.75,-8],[Y,18,.8,-4]]}},
'Sony':{'ST':{c:.16,s:1.05},'PT':{c:.02,g:.95,h:[[O,4,.92,3],[R,6,.94,2]]},'FL':{c:.35,s:.82,sh:[-.018,.006,.01],h:[[Gr,12,.85,-6],[B,-15,1,-5]]},
'IN':{c:-.15,s:.75,lo:.045,hi:.975},'SH':{c:-.12,s:.9,g:.82,lo:.035,hl:[.006,0,.012]},'VV2':{c:.25,s:1.24,g:.93}},
'Ricoh GR':{'Positive Film':{c:.4,s:1.18,g:1.05,h:[[B,-12,1.15,-7],[R,0,1.08,-3],[Gr,6,.95,-3]]},'Negative Film':{c:-.05,s:.82,lo:.05,hi:.96,sh:[-.01,.012,.006],hl:[.02,.008,-.012]},
'Retro':{c:.05,s:.7,lo:.055,hi:.945,sh:[.012,.002,-.004],hl:[.045,.025,-.035],gr:15},'Cross Process':{c:.45,s:1.05,sh:[-.03,.015,.05],hl:[.035,.03,-.055]},
'Đơn sắc mềm':{bw:[.3,.59,.11],c:-.05,lo:.04,hi:.96},'Đơn sắc gắt':{bw:[.35,.55,.1],c:.85,g:1.12,gr:35}},
'Sigma':{'Teal & Orange':{c:.3,sh:[-.035,.01,.04],hl:[.035,.008,-.035],h:[[C,0,1.15,0],[B,-40,1,0],[Gr,30,.7,0]]},'FOV Blue':{c:.3,s:.85,sh:[-.02,.012,.035],h:[[B,-20,1.05,-5]]},
'FOV Yellow':{c:.3,s:.85,sh:[-.012,.012,0],hl:[.035,.025,-.045]},'Warm Gold':{c:.15,s:.95,sh:[.012,0,-.012],hl:[.05,.022,-.05]},'Powder Blue':{c:-.1,s:.8,g:.9,lo:.03,sh:[-.01,.008,.035],hl:[-.012,.006,.022]},
'Forest Green':{c:.3,s:.9,g:1.08,sh:[-.015,.01,.004],h:[[Gr,25,.9,-8],[Y,15,.85,-4]]},'Sunset Red':{c:.25,s:1.05,sh:[.02,-.006,-.008],hl:[.05,0,-.03],h:[[Y,-18,1.05,0]]}},
'Máy khác':{'Leica Classic':{c:.34,s:.9,g:1.07,hl:[.015,.006,-.012],h:[[R,0,1.1,-4],[Gr,-6,.82,-3]]},'Leica Monochrom':{bw:[.28,.6,.12],c:.45,g:1.06,gr:8},
'Hasselblad':{c:.1,s:.98,h:[[O,0,.96,2],[B,-4,1.04,0]]},'Canon Chân dung':{c:.1,s:1.03,g:.95,hl:[.014,0,.002],h:[[O,-5,.97,3]]},'Nikon Phong cảnh':{c:.3,s:1.15,h:[[B,-4,1.12,-4],[Gr,0,1.12,-2]]}},
'Cuộn phim':{'Portra 160':{c:-.04,s:.9,lo:.025,g:.95,hl:[.018,.006,-.012],h:[[O,2,.95,3],[Gr,14,.8,0]]},'Portra 400':{c:.08,s:.95,lo:.022,sh:[-.004,.004,.008],hl:[.028,.01,-.022],h:[[O,0,1.02,3],[Gr,16,.78,-2],[B,-16,.86,0]],gr:14},
'Gold 200':{c:.18,s:1.08,lo:.02,sh:[.008,.002,-.012],hl:[.05,.028,-.055],h:[[Y,-10,1.12,0],[B,-14,.82,0]],gr:18},'ColorPlus 200':{c:.14,lo:.028,sh:[.012,0,-.008],hl:[.038,.012,-.035],h:[[R,4,1.08,-2]],gr:22},
'UltraMax 400':{c:.28,s:1.14,hl:[.028,.012,-.028],h:[[R,0,1.12,-2],[B,-8,1.06,-3]],gr:24},'Ektar 100':{c:.32,s:1.26,h:[[R,0,1.12,-3],[B,-10,1.15,-6],[O,-4,1.06,0]],gr:6},
'Ektachrome E100':{c:.3,s:1.12,sh:[-.012,0,.018],hl:[-.008,.002,.012],gr:8},'Tri-X 400':{bw:[.3,.55,.15],c:.52,g:1.05,gr:34},
'Superia 400':{c:.25,s:1.04,sh:[-.016,.014,.006],h:[[Gr,12,1.06,-3],[R,-6,1.08,0]],gr:25},'Fuji C200':{c:.18,sh:[-.01,.01,.008],h:[[Gr,8,.94,0],[B,-6,1.04,0]],gr:20},
'Pro 400H':{c:-.08,s:.86,g:.9,lo:.035,sh:[-.012,.012,.016],hl:[0,.008,.006],h:[[Gr,28,.72,5],[B,-35,.85,4]],gr:12},'Agfa Vista 200':{c:.24,s:1.12,lo:.015,h:[[R,-3,1.15,-2],[Gr,-6,.95,0]],gr:20},
'CineStill 800T':{c:.14,s:.94,lo:.025,sh:[-.028,.006,.045],hl:[.012,-.002,.012],h:[[O,-6,1.05,0],[B,-25,1.08,0]],gr:32},'CineStill 50D':{c:.16,lo:.015,sh:[-.012,.004,.014],hl:[.028,.008,-.018],gr:8},
'Lomo 800':{c:.4,s:1.2,sh:[-.008,.006,.014],hl:[.028,.012,-.028],gr:38},'Ilford HP5':{bw:[.28,.56,.16],c:.18,lo:.02,gr:28},'Delta 3200':{bw:[.3,.54,.16],c:.3,lo:.035,hi:.97,gr:55},
'Polaroid 600':{c:-.06,s:.82,lo:.08,hi:.93,sh:[-.012,.008,.03],hl:[.035,.018,-.032],gr:16},
'Portra 800':{c:.18,s:1.02,lo:.025,hl:[.035,.014,-.03],h:[[O,0,1.04,2],[Gr,14,.82,0]],gr:28},'Velvia 50':{c:.45,s:1.3,g:1.06,sh:[.006,-.006,.01],h:[[Gr,5,1.15,-4],[B,-5,1.18,-7]],gr:6},
'Provia 100F':{c:.24,s:1.08,sh:[-.008,0,.012],gr:8},'Superia 800':{c:.3,s:1.02,lo:.02,sh:[-.018,.016,.006],hl:[.018,.006,-.014],gr:34},'Natura 1600':{c:.16,s:.96,lo:.035,sh:[-.014,.016,.012],gr:42},
'Vision3 250D':{c:-.02,s:.94,lo:.03,sh:[-.012,.006,.016],hl:[.022,.008,-.016],gr:14},'Vision3 500T':{c:.04,s:.9,lo:.035,sh:[-.022,.008,.034],hl:[.02,.006,-.012],gr:26},
'T-Max 100':{bw:[.27,.62,.11],c:.3,gr:7},'Ilford XP2':{bw:[.3,.58,.12],c:.08,lo:.03,g:.95,gr:16},'Lomo Purple':{c:.28,s:1.1,h:[[Gr,150,1,-4],[Y,-30,.9,0],[B,-55,.9,0]],gr:24}},
'Đời thường':{'Da trắng hồng':{c:-.06,s:.98,g:.86,hl:[.008,-.004,.01],h:[[O,-6,.86,5],[Y,-4,.8,3]]},'Cà phê':{c:.2,s:.7,lo:.02,sh:[.02,.004,-.018],hl:[.04,.022,-.028],h:[[O,0,1.14,-2]]},
'Đồ ăn ngon':{c:.22,s:1.16,g:.94,hl:[.022,.008,-.018],h:[[R,0,1.08,0],[Y,-6,1.08,3]]},'Biển xanh':{c:.18,s:1.06,g:.95,sh:[-.02,.008,.024],h:[[C,8,1.22,0],[B,-30,1.1,0]]},
'Du lịch':{c:.26,s:1.14,lo:.008,h:[[B,-10,1.14,-4],[Gr,-4,1.06,0],[O,0,.96,3]]}}};
const MUST=new Set(['Classic Chrome','Classic Neg','Nostalgic Neg','Reala Ace','Velvia','Positive Film','Kodachrome 64','Trong trẻo','Portra 400','Gold 200','Pro 400H','CineStill 800T','Tri-X 400','Teal & Orange','Da trắng hồng']);
const MAP={};for(const g in SET)for(const n in SET[g])MAP[g+'/'+n]={n,...SET[g][n]};
const st=t=>t<=0?0:t>=1?1:t*t*(3-2*t),cl=v=>v<0?0:v>1?1:v;
function film([r,g,b],p){let o;
 if(p.bw){const v=gam(p.bw[0]*lin(r)+p.bw[1]*lin(g)+p.bw[2]*lin(b));o=[v,v,v]}
 else{const[L,a,bb]=toLab(r*255,g*255,b*255),w0=Math.min(1,Math.hypot(a,bb)/25);let h=Math.atan2(bb,a)*180/Math.PI,dh=0,sm=1,dl=0;
  for(const[h0,d,s,li]of p.h||[]){const x=Math.abs((h-h0+900)%360-180);if(x<60){const w=(1+Math.cos(Math.PI*x/60))/2;dh+=w*d;sm*=1+w*(s-1);dl+=w*li}}
  const c=Math.hypot(a,bb)*sm*(p.s??1)*(1-.2*st((L-75)/25));h=(h+dh*w0)*Math.PI/180;
  o=toRgb(L+dl*w0,c*Math.cos(h),c*Math.sin(h)).map(v=>v/255)}
 o=o.map(v=>{let x=cl(v);x+=(p.c||0)*(x*x*(3-2*x)-x);return Math.pow(cl(x),p.g||1)});
 const y=.2126*o[0]+.7152*o[1]+.0722*o[2],lo=p.lo||0,hi=p.hi??1;
 return o.map((v,i)=>lo+(hi-lo)*cl(v+(p.sh?.[i]||0)*(1-y)**2+(p.hl?.[i]||0)*y*y*(1-.5*y**4)))}
const mix=(c,p,k)=>{const f=film(c,p);return c.map((v,i)=>v+(f[i]-v)*k)};
/* gắn vào bộ dựng màu chung, nên lưu ảnh, video, hoàn tác, đặt lại đều ăn theo */
const g0=grade;grade=(r,g,b)=>{const c=g0(r,g,b),p=MAP[P.film];return p?mix(c,p,1-(P.fweak||0)/100):c};

document.head.insertAdjacentHTML('beforeend',`<style>
.fg,.ft{display:flex;gap:6px;overflow-x:auto;padding:6px 8px;flex:none}.fg button{flex:none;font-size:12.5px;border-radius:16px;padding:6px 12px}
.ft button{flex:0 0 74px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px;font-size:11px;line-height:1.2;border-radius:12px}.ft canvas{width:64px;height:64px;border-radius:9px}
.fg [aria-pressed=true],.ft [aria-pressed=true],#cam [aria-pressed=true]{background:#f2c14e!important;color:#1a1202!important}
.fo{display:flex;gap:12px;align-items:center;padding:4px 12px;font-size:13px}.fo input[type=range]{flex:1}.fo>span{width:64px}
.must{position:relative}.ft .must::after,#home #pop .must::after{content:'';position:absolute;top:5px;right:7px;width:13px;height:13px;background:#ffd45e;filter:drop-shadow(0 0 2px #000);clip-path:polygon(50% 0,63% 35%,100% 38%,71% 61%,81% 98%,50% 77%,19% 98%,29% 61%,0 38%,37% 35%)}
#cam{position:fixed;inset:0;z-index:50;background:#000;color:#f6ead0;display:flex;flex-direction:column;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}#cam[hidden]{display:none}
#cam .view{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}#cam .view>*{max-width:100%;max-height:100%}
#cam .bar{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 14px}
#cam .shot{width:68px;height:68px;border-radius:50%;background:#f2c14e;border:5px solid #f6ead0;margin:auto}body.zf #camb{display:none}
</style>`);

/* hạt phim là lớp riêng của giả lập, không đụng tới thanh Nhiễu hạt (P.gr) */
const GS=15,filmGrain=()=>MAP[P.film]?P.fgr??MAP[P.film].gr??0:0;
const fx0=effects;effects=(d,W,H,p)=>{fx0(d,W,H,p);const g=p===P&&filmGrain();if(g)grain(d,W,H,g,GS)};
const rd0=renderer;renderer=(W,H)=>{const r=rd0(W,H),draw=r.draw;r.draw=(v,lut,raw)=>{const k=P.gr,g=!raw&&filmGrain();if(g)P.gr=Math.min(100,(k||0)+g);try{draw(v,lut,raw)}finally{P.gr=k}};return r};
/* dùng Copy màu thì tự tắt giả lập */
const filmOff=()=>{delete P.film;delete P.fweak;delete P.fgr;L=null};
const match0=match;match=()=>{if(ref)filmOff();match0()};
for(const e of[$('mode'),$('keep'),$('near'),...document.querySelectorAll('.cp')])if(e.onchange===match0)e.onchange=match;
/* bảng chọn màu dùng chung cho Xưởng sửa và camera */
function picker(box,state,thumb){
 let group=state.id?state.id.split('/')[0]:'Fujifilm';
 const draw=()=>{const sm=thumb&&thumb();box.innerHTML='<div class="fg"></div><div class="ft"></div><div class="fo"><span>Cường độ</span><input type="range" data-k="fweak" min="0" max="100"></div><div class="fo"><span>Hạt phim</span><input type="range" data-k="fgr" min="0" max="100"></div>';
  const[gs,ts,fo,gf]=box.children,btn=(to,on,fn)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',on);b.onclick=fn;to.append(b);return b};
  for(const g in SET)btn(gs,g===group,()=>{group=g;draw()}).textContent=g;
  for(const n of['',...Object.keys(SET[group])]){const id=n&&group+'/'+n,b=btn(ts,id===state.id,()=>{state.id=id;state.pick();state.set();draw()});
   if(sm){const c=cv(sm.width,sm.height),im=new ImageData(sm.data.slice(),sm.width,sm.height),d=im.data;if(id)for(let i=0;i<d.length;i+=4){const o=film([d[i]/255,d[i+1]/255,d[i+2]/255],MAP[id]);for(let k=0;k<3;k++)d[i+k]=o[k]*255}c.getContext('2d').putImageData(im,0,0);b.append(c)}
   b.append(n||'Gốc');if(MUST.has(n))b.classList.add('must')}
  const on=ts.querySelector('[aria-pressed=true]');if(on)ts.scrollLeft=on.offsetLeft-ts.clientWidth/2;const r=fo.querySelector('input'),k=gf.querySelector('input');r.value=state.str;r.oninput=()=>{state.str=+r.value;state.set()};k.value=state.grain??MAP[state.id]?.gr??0;k.disabled=!state.id;k.oninput=()=>state.setGrain(+k.value)};
 draw();return draw}

/* Xưởng sửa ảnh */
TABS.film=['Giả lập',[]];GR[1][1].push('film');
const panel=document.createElement('div');panel.id='film';panel.hidden=true;$('sl').before(panel);
const edit={get id(){return P.film||''},set id(v){v?P.film=v:delete P.film},get str(){return 100-(P.fweak||0)},set str(v){P.fweak=100-v},
 get grain(){return P.fgr},setGrain(v){P.fgr=v;queue()},pick(){delete P.fgr},
 set(){L=null;queue()}};
window.useFilm=id=>{P.film=id;delete P.fweak;delete P.fgr;L=null;show('film');queue()};
const thumb=()=>{if(!src)return;const a=cv(src.width,src.height),c=cv(64,64),x=c.getContext('2d',{willReadFrequently:true}),s=Math.min(src.width,src.height);a.getContext('2d').putImageData(src,0,0);x.drawImage(a,(src.width-s)/2,(src.height-s)/2,s,s,0,0,64,64);return x.getImageData(0,0,64,64)};
const show0=show;show=t=>{show0(t);panel.hidden=t!=='film';if(t==='film')picker(panel,edit,thumb)};

/* Camera trực tiếp */
const cam=document.createElement('div');cam.id='cam';cam.hidden=true;
cam.innerHTML='<div class="bar"><button data-a="close">Đóng</button><button data-a="flip">Đổi camera</button></div><div class="view"></div><div class="pick"></div><div class="bar live"><button class="shot" aria-label="Chụp"></button></div><div class="bar done" hidden><button data-a="again">Chụp lại</button><button data-a="save">Lưu ảnh</button><button data-a="edit">Chỉnh tiếp</button></div>';
document.body.append(cam);
const q=s=>cam.querySelector(s),view=q('.view');
let stream,v,pre,full_,lut=null,loop=0,face='environment',blob,turn=0;
const live={id:'',str:100,grain:null,setGrain(v){this.grain=v},pick(){this.grain=null},set(){lut=null;const p=MAP[this.id];if(!p)return;const k=this.str/100;lut=new Float32Array(N*N*N*3);let i=0;
 for(let b=0;b<N;b++)for(let g=0;g<N;g++)for(let r=0;r<N;r++)for(const x of mix([r/(N-1),g/(N-1),b/(N-1)],p,k))lut[i++]=x*255}};
const free=r=>r&&r.c.getContext('webgl2').getExtension('WEBGL_lose_context')?.loseContext();
function stop(){turn++;cancelAnimationFrame(loop);stream?.getTracks().forEach(t=>t.stop());stream=null;free(pre);free(full_);pre=full_=null}
const mode=done=>{q('.live').hidden=done;q('.done').hidden=!done;q('.pick').hidden=done};
async function start(){stop();const my=turn;mode(false);view.textContent='Đang mở camera…';
 try{const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:face,width:{ideal:2560},height:{ideal:1920}}});
  if(my!==turn)return s.getTracks().forEach(t=>t.stop());stream=s;v=document.createElement('video');v.muted=true;v.playsInline=true;v.srcObject=s;await v.play();if(my!==turn)return;
  const k=Math.min(1,1280/Math.max(v.videoWidth,v.videoHeight));pre=renderer(Math.round(v.videoWidth*k),Math.round(v.videoHeight*k));
  pre.c.style.transform=face==='user'?'scaleX(-1)':'';view.replaceChildren(pre.c);
  const tick=()=>{if(my!==turn)return;if(v.readyState>1)pre.draw(v,lut,true);loop=requestAnimationFrame(tick)};tick()}
 catch(e){view.textContent='Không mở được camera. Hãy cấp quyền camera cho trang (cần địa chỉ https).'}}
q('.shot').onclick=()=>{if(!pre)return;const W=v.videoWidth,H=v.videoHeight;full_=full_||renderer(W,H);full_.draw(v,lut,true);
 const c=cv(W,H),x=c.getContext('2d',{willReadFrequently:true});if(face==='user'){x.translate(W,0);x.scale(-1,1)}x.drawImage(full_.c,0,0);
 const g=MAP[live.id]&&(live.grain??MAP[live.id].gr);if(g){const im=x.getImageData(0,0,W,H);grain(im.data,W,H,g,GS);x.putImageData(im,0,0)}
 c.toBlob(b=>{if(!b)return;blob=b;stop();const i=new Image();i.src=URL.createObjectURL(b);i.onload=()=>URL.revokeObjectURL(i.src);view.replaceChildren(i);mode(true)},'image/jpeg',.95)};
const close=()=>{stop();cam.hidden=true};
cam.onclick=async e=>{const a=e.target.dataset.a;if(a==='close')close();if(a==='flip'){face=face==='user'?'environment':'user';start()}if(a==='again')start();
 if(a==='save')save('wecolors-'+Date.now()+'.jpg',blob);
 if(a==='edit'){const bm=await createImageBitmap(blob);close();base=bm;go('edit');$('v').hidden=$('work').hidden=false;fresh();$('n_fix').click()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!cam.hidden&&stream)close()});
const open=document.createElement('button');open.id='camb';open.textContent='Chụp ảnh';
open.onclick=()=>{cam.hidden=false;picker(q('.pick'),live);start()};$('fs').parentElement.after(open);
})();
