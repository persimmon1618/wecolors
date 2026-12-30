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
'Ký ức 90s':{c:.06,s:.9,lo:.05,hi:.96,sh:[-.012,.016,.004],hl:[.04,.018,-.034],gr:24},'Rừng trầm':{c:.3,s:.82,g:1.1,sh:[-.012,.008,.006],h:[[Gr,28,.75,-8],[Y,18,.8,-4]]},
'Nàng thơ':{c:-.08,s:.92,g:.88,lo:.035,sh:[-.004,.002,.012],hl:[.018,0,.004],h:[[O,-4,.92,4],[Gr,14,.72,4],[B,-6,.9,4]]},
'Da sứ':{c:.04,s:.94,g:.86,hl:[-.002,0,.008],h:[[O,-3,.82,6],[Y,-10,.75,5],[R,0,1.04,0]]},
'Hồng đào':{c:.02,s:1.02,g:.9,lo:.025,sh:[.008,-.004,.006],hl:[.032,.002,-.004],h:[[O,-8,1,3],[R,4,1.06,2],[Gr,20,.75,3]]},
'Kem sữa':{c:-.1,s:.86,g:.9,lo:.05,hi:.975,sh:[.01,.004,-.008],hl:[.03,.018,-.022],h:[[O,0,.95,3],[B,-10,.8,3]]},
'Mùa xuân':{c:.08,s:1.08,g:.88,lo:.015,hl:[.012,-.004,.012],h:[[R,-6,1.08,4],[Gr,-6,1.05,6],[B,-4,1.04,5],[O,-3,.95,3]]},
'Hoàng hôn mật':{c:.14,s:1.04,g:.95,lo:.03,sh:[.014,-.004,.004],hl:[.062,.022,-.04],h:[[Y,-16,1.08,0],[B,-12,.85,0]],gr:10}},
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
'Kodak':{'Pro Image 100':{c:.14,s:1.04,lo:.012,hl:[.026,.012,-.022],h:[[O,0,1.02,2],[Gr,8,.92,0]],gr:10},
'Gold 100':{c:.2,s:1.1,hl:[.042,.022,-.045],h:[[Y,-8,1.1,0],[B,-10,.9,0]],gr:10},
'Elite Chrome 100':{c:.34,s:1.18,sh:[-.008,0,.012],h:[[R,0,1.08,-2],[B,-6,1.1,-5]],gr:6},
'Kodachrome 200':{c:.38,s:1.08,g:1.04,sh:[.004,-.004,.002],hl:[.028,.01,-.022],h:[[R,4,1.16,-4],[B,-12,.95,-5],[Gr,-6,.82,-3]],gr:20},
'Portra 400 đẩy sáng':{c:-.06,s:.94,g:.82,lo:.035,sh:[-.008,.006,.008],hl:[.022,.008,-.014],h:[[O,0,.97,3],[Gr,18,.76,3]],gr:16},
'Vision3 50D':{c:.06,s:.98,lo:.022,sh:[-.01,.004,.012],hl:[.022,.01,-.018],gr:6},
'Vision3 200T':{c:.08,s:.92,lo:.028,sh:[-.02,.006,.028],hl:[.014,.004,-.008],gr:18},
'Phim chiếu 2383':{c:.44,s:1.02,g:1.04,sh:[-.022,.004,.026],hl:[.034,.012,-.032],h:[[O,0,1.06,0],[B,-14,.95,-4]]}},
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
#cam .adj{max-height:34dvh;overflow-y:auto;padding:4px 14px}#cam .adj[hidden],#cam .pick[hidden]{display:none}#cam .adj label{display:grid;grid-template-columns:104px 34px 1fr;align-items:center;gap:8px;min-height:36px;font-size:13px}#cam .adj output{text-align:right;color:#f2c14e}#cam .adj button{margin:6px auto;display:block}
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
/* nhóm Kodak gồm cả các cuộn đã có: giữ nguyên mã cũ để công thức đã lưu không hỏng */
const OLD=['Portra 160','Portra 400','Portra 800','Gold 200','ColorPlus 200','UltraMax 400','Ektar 100','Ektachrome E100','Tri-X 400','T-Max 100','Vision3 250D','Vision3 500T'].map(n=>'Cuộn phim/'+n);
const ids=g=>[...(g==='Kodak'?[...OLD,'Công thức Fuji/Kodachrome 64']:[]),...Object.keys(SET[g]).map(n=>g+'/'+n)];
const GROUPS=Object.keys(SET).filter(g=>g!=='Kodak');GROUPS.splice(GROUPS.indexOf('Cuộn phim'),0,'Kodak');
/* cuộn ngang chỉ khi nút đang bị che, không đụng tới vị trí người dùng đang xem */
const reveal=(row,el)=>{if(!el)return;const a=row.getBoundingClientRect(),b=el.getBoundingClientRect();if(b.left<a.left||b.right>a.right)row.scrollLeft+=b.left-a.left-(a.width-b.width)/2};
let thumbs=new Map(),thumbsOf=null;
/* bảng 17 mức đủ cho ô nhỏ: tính màu ít hơn số điểm ảnh, nên ô 192 điểm vẫn dựng nhanh */
function thumbColor(d,p){const M=17,q=(M-1)/255,T=new Float32Array(M*M*M*3);let k=0;
 for(let b=0;b<M;b++)for(let g=0;g<M;g++)for(let r=0;r<M;r++){const o=film([r/(M-1),g/(M-1),b/(M-1)],p);for(let c=0;c<3;c++)T[k++]=o[c]*255}
 const dr=3,dg=M*3,db=M*M*3;
 for(let i=0;i<d.length;i+=4){const x=d[i]*q,y=d[i+1]*q,z=d[i+2]*q,r=Math.min(M-2,x|0),g=Math.min(M-2,y|0),b=Math.min(M-2,z|0),u=x-r,v=y-g,w=z-b,o=r*dr+g*dg+b*db;
  for(let c=0;c<3;c++){const j=o+c,a0=T[j]+(T[j+dr]-T[j])*u,a1=T[j+dg]+(T[j+dg+dr]-T[j+dg])*u,a2=T[j+db]+(T[j+db+dr]-T[j+db])*u,a3=T[j+db+dg]+(T[j+db+dg+dr]-T[j+db+dg])*u,m=a0+(a1-a0)*v;d[i+c]=m+(a2+(a3-a2)*v-m)*w}}}
function paintThumb(c,sm,id){if(thumbsOf!==src){thumbsOf=src;thumbs=new Map()}
 let im=thumbs.get(id);if(!im){im=new ImageData(sm.data.slice(),sm.width,sm.height);if(id)thumbColor(im.data,MAP[id]);thumbs.set(id,im)}
 c.getContext('2d').putImageData(im,0,0)}
function picker(box,state,thumb){
 let group=state.id?state.id.split('/')[0]:'Fujifilm',turn=0;
 box.innerHTML='<div class="fg"></div><div class="ft"></div><div class="fo"><span>Cường độ</span><input type="range" min="0" max="100"></div><div class="fo"><span>Hạt phim</span><input type="range" min="0" max="100"></div>';
 const[gs,ts,fo,gf]=box.children,r=fo.querySelector('input'),k=gf.querySelector('input');
 const btn=(to,fn)=>{const b=document.createElement('button');b.type='button';b.onclick=fn;to.append(b);return b};
 const mark=()=>{for(const b of gs.children)b.setAttribute('aria-pressed',b.textContent===group);
  for(const b of ts.children)b.setAttribute('aria-pressed',b.dataset.id===state.id);
  r.value=state.str;k.value=state.grain??MAP[state.id]?.gr??0;k.disabled=!state.id};
 const tiles=()=>{const my=++turn,sm=thumb&&thumb(),todo=[];ts.textContent='';
  for(const id of['',...ids(group)]){const n=id?MAP[id].n:'',b=btn(ts,()=>{if(state.id===id)return;state.id=id;state.pick();mark();reveal(ts,b);(state.choose||state.set).call(state)});
   b.dataset.id=id;if(sm){const c=cv(sm.width,sm.height);b.append(c);todo.push([c,id])}
   b.append(n||'Gốc');if(MUST.has(n))b.classList.add('must')}
  ts.scrollLeft=0;
  /* vẽ từng đợt ngắn để ngón tay vẫn bấm, vuốt được */
  let i=0;const step=()=>{if(my!==turn||!ts.isConnected)return;const t=performance.now();while(i<todo.length&&performance.now()-t<10){const[c,id]=todo[i++];paintThumb(c,sm,id)}if(i<todo.length)setTimeout(step,16)};setTimeout(step)};
 for(const g of GROUPS){const b=btn(gs,()=>{if(group===g)return;group=g;tiles();mark();reveal(gs,b)});b.textContent=g}
 r.oninput=()=>{state.str=+r.value;state.slide?state.slide('str'):state.set()};k.oninput=()=>state.setGrain(+k.value);
 for(const[el,kind]of[[r,'str'],[k,'grain']]){el.addEventListener('pointerdown',()=>state.begin?.(kind));for(const n of['change','pointerup','pointercancel'])el.addEventListener(n,()=>state.end?.())}
 tiles();mark();reveal(gs,gs.querySelector('[aria-pressed=true]'));reveal(ts,ts.querySelector('[aria-pressed=true]'))}

/* Xưởng sửa ảnh */
TABS.film=['Giả lập',[]];GR[1][1].push('film');
const panel=document.createElement('div');panel.id='film';panel.hidden=true;$('sl').before(panel);
const edit={get id(){return P.film||''},set id(v){v?P.film=v:delete P.film},get str(){return 100-(P.fweak||0)},set str(v){P.fweak=100-v},
 get grain(){return P.fgr},setGrain(v){P.fgr=v;slide('grain')},begin:k=>prepare(k),slide:k=>slide(k),end(){finish()},pick(){delete P.fgr},
 set(){L=null;queue()},choose(){apply()}};
/* kéo thanh: dựng sẵn hai đầu (0 và 100) một lần, mỗi nấc chỉ pha hai ảnh */
let last=null,two={},raf2=0;
const stateKey=skip=>JSON.stringify(Object.entries(P).filter(([n,v])=>v&&n!==skip));
const proc0=process;process=im=>{const out=proc0(im);if(im===src)last={out,key:stateKey(),ref:refLut,src};return out};
const toCv=im=>{const c=cv(im.width,im.height);c.getContext('2d').putImageData(im,0,0);return c};
/* hạt phim cố định theo vị trí nên tách ra, cộng vào được mà không phải dựng lại ảnh */
function addGrain(im,amount){const out=new ImageData(im.data.slice(),im.width,im.height);if(!amount)return out;
 const n=new Uint8ClampedArray(im.data.length).fill(128);grain(n,im.width,im.height,100,GS);const d=out.data,t=amount/100;for(let i=0;i<d.length;i+=4){const z=(n[i]-128)*t;d[i]+=z;d[i+1]+=z;d[i+2]+=z}return out}
/* chỉ có giả lập, không chỉnh gì khác: đầu 0% chính là ảnh gốc */
function onlyFilm(){const keep={film:P.film,fweak:P.fweak,fgr:P.fgr};delete P.film;delete P.fweak;delete P.fgr;const ok=neutral()&&!spots.length&&F.every(v=>!v)&&FXK.every(n=>['det','ang','grs','bpow','bsize'].includes(n)||!P[n]);Object.assign(P,keep);return ok}
function prepare(kind){if(!src||vid||!P.film)return null;
 const skip=kind==='str'?'fweak':'fgr',key=stateKey(skip),t=two[kind];
 if(t&&t.key===key&&t.ref===refLut&&t.src===src)return t;
 const now=()=>last&&last.src===src&&last.ref===refLut&&last.key===stateKey()?last.out:(L=lutNow(),process(src));
 const keep={fweak:P.fweak,fgr:P.fgr},at=v=>{P.fweak=v;L=lutNow();return process(src)},l=L;let A,B;
 try{
  if(kind==='str'){const k0=1-(P.fweak||0)/100,g=filmGrain();
   if(onlyFilm()){A=g?addGrain(src,g):src;
    /* đang ở mức k0 thì suy ra mức 100 từ ảnh hiện có, khỏi dựng lại; mức quá thấp mới dựng */
    if(!P.fweak)B=now();else if(k0>=.25){B=new ImageData(src.width,src.height);const c=now().data,a=A.data,o=B.data;for(let i=0;i<o.length;i++)o[i]=a[i]+(c[i]-a[i])/k0}else B=at(0)}
   else{B=P.fweak?at(0):now();A=at(100)}}
  else{A=addGrain(now(),-filmGrain());B=addGrain(A,100)}
 }finally{Object.assign(P,keep);L=l}
 return two[kind]={key,ref:refLut,src,A:toCv(A),B:toCv(B)}}
/* lớp B nằm đè lên ảnh: kéo thanh chỉ đổi độ trong suốt, máy không phải vẽ lại ảnh */
let over=null,moved=false;
function lay(B){const v=$('v'),r=v.getBoundingClientRect(),h=$('box').getBoundingClientRect();
 B.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;pointer-events:none;z-index:3;clip-path:inset(${Math.max(0,h.top-r.top)}px ${Math.max(0,r.right-h.right)}px ${Math.max(0,r.bottom-h.bottom)}px ${Math.max(0,h.left-r.left)}px)`;
 document.body.append(B)}
/* gộp hai lớp vào ảnh chính rồi gỡ lớp đè */
function flush(){cancelAnimationFrame(raf2);if(!over)return;const g=$('v').getContext('2d');g.globalAlpha=+over.el.style.opacity;g.drawImage(over.el,0,0);g.globalAlpha=1;over.el.remove();over=null}
const amount=kind=>kind==='str'?(100-(P.fweak||0))/100:filmGrain()/100;
function slide(kind){run++;moved=true;if(kind==='str')L=null;
 if(!src||vid||!P.film)return queue();
 cancelAnimationFrame(raf2);raf2=requestAnimationFrame(()=>{const t=prepare(kind);if(!t)return;
  if(over?.t!==t){over?.el.remove();$('v').getContext('2d').drawImage(t.A,0,0);lay(t.B);over={t,el:t.B}}
  over.el.style.opacity=amount(kind)})}
function finish(){if(!moved)return;moved=false;
 /* nhấc tay trước khi khung hình cuối kịp vẽ: chỉnh đúng mức rồi mới gộp */
 if(over)over.el.style.opacity=amount(over.t===two.str?'str':'grain');flush();apply(false)}
const luts=new Map(),wait=ms=>new Promise(ok=>setTimeout(ok,ms));
const lutKey=()=>JSON.stringify(Object.entries(P).filter(([n,v])=>v&&n!=='fgr'&&!FXK.includes(n)));
let run=0,half=null;
/* giống hệt lutNow nhưng chia nhỏ, nhường máy giữa chừng; trả về undefined nếu đã bị huỷ */
async function buildLut(stale){const base=refLut?.multi?null:refLut,s=P.str/100,out=new Float32Array(N*N*N*3);let k=0,t=performance.now();
 for(let b=0;b<N;b++)for(let g=0;g<N;g++){for(let r=0;r<N;r++){const c=[r/(N-1),g/(N-1),b/(N-1)];if(base)for(let i=0;i<3;i++)c[i]+=s*(base[k+i]/255-c[i]);
   const o=grade(...c);for(let i=0;i<3;i++)out[k++]=o[i]*255}
  if(performance.now()-t>12){await wait(0);if(stale())return;t=performance.now()}}
 return out}
function preview(lut){if(half?.of!==src){const a=cv(src.width,src.height),c=cv(src.width>>1,src.height>>1),x=c.getContext('2d',{willReadFrequently:true});a.getContext('2d').putImageData(src,0,0);x.drawImage(a,0,0,c.width,c.height);half={of:src,c,x,im:x.getImageData(0,0,c.width,c.height)}}
 const l=L;L=lut;try{half.x.putImageData(process(half.im),0,0)}finally{L=l}$('v').getContext('2d').drawImage(half.c,0,0,src.width,src.height)}
async function apply(quick=true){const my=++run;flush();moved=false;L=null;if(!src||vid||!P.film)return queue();
 const key=lutKey(),ref0=refLut,img0=src,stale=()=>my!==run||src!==img0||refLut!==ref0||lutKey()!==key||!!L;
 /* cho nút sáng lên trước rồi mới tính */
 await new Promise(ok=>requestAnimationFrame(()=>setTimeout(ok)));if(stale())return;
 const hit=luts.get(key),have=hit&&hit.ref===ref0?hit.lut:null;
 if(quick)preview(have||window.lutFast());
 await wait(220);if(stale())return;
 const lut=have||await buildLut(stale);if(!lut||stale())return;
 luts.delete(key);luts.set(key,{ref:ref0,lut});if(luts.size>24)luts.delete(luts.keys().next().value);
 L=lut;queue()}
window.useFilm=id=>{P.film=id;delete P.fweak;delete P.fgr;L=null;show('film');queue()};
const thumb=()=>{if(!src)return;const a=cv(src.width,src.height),s=Math.min(src.width,src.height),n=Math.min(s,Math.round(64*Math.min(3,devicePixelRatio||1))),c=cv(n,n),x=c.getContext('2d',{willReadFrequently:true});a.getContext('2d').putImageData(src,0,0);x.imageSmoothingQuality='high';x.drawImage(a,(src.width-s)/2,(src.height-s)/2,s,s,0,0,n,n);return x.getImageData(0,0,n,n)};
const show0=show;show=t=>{show0(t);panel.hidden=t!=='film';if(t==='film')picker(panel,edit,thumb)};
window.filmGrain=filmGrain;
/* đổi ảnh: bảng chọn được vẽ trước khi ảnh mới nạp xong, nên vẽ lại ô xem trước sau khi nạp */
const setup0=setup;setup=()=>{setup0();if(tab==='film'&&!panel.hidden)picker(panel,edit,thumb)};

/* Camera trực tiếp */
const cam=document.createElement('div');cam.id='cam';cam.hidden=true;
cam.innerHTML='<div class="bar"><button data-a="close">Đóng</button><button data-a="adj" aria-pressed="false">Tuỳ chỉnh</button><button data-a="flip">Đổi camera</button></div><div class="view"></div><div class="pick"></div><div class="adj" hidden></div><div class="bar live"><button class="shot" aria-label="Chụp"></button></div><div class="bar done" hidden><button data-a="again">Chụp lại</button><button data-a="save">Lưu ảnh</button><button data-a="edit">Chỉnh tiếp</button></div>';
document.body.append(cam);
const q=s=>cam.querySelector(s),view=q('.view');
let stream,v,pre,full_,lut=null,loop=0,face='environment',blob,turn=0;
/* thông số tuỳ chỉnh của camera: [khoá, tên, mức thấp nhất] */
const CAM=[['exp','Phơi sáng',-100],['con','Tương phản',-100],['hi','Vùng sáng',-100],['sh','Vùng tối',-100],['sat','Bão hoà',-100],['temp','Nhiệt độ màu',-100],['tint','Ám sắc',-100],['vig','Tối viền',0],['shp','Làm nét',0],['gr','Hạt nhiễu',0]];
let adj={};try{adj=JSON.parse(localStorage.getItem('wc-cam'))||{}}catch(e){}
/* camera có bộ thông số riêng, không lẫn với ảnh đang chỉnh */
function withCam(film,fn){const keep=P,ref0=refLut,q={};for(const k in keep)if(typeof keep[k]==='number')q[k]=0;
 Object.assign(q,{str:100,size:25,pow:50,bsize:25,bpow:100},adj);if(film&&MAP[live.id]){q.film=live.id;q.fweak=100-live.str;if(live.grain!=null)q.fgr=live.grain}
 P=q;refLut=null;try{return fn()}finally{P=keep;refLut=ref0}}
/* dựng bảng 17 mức rồi nội suy lên 33: kéo thanh không khựng */
function camLut(){return withCam(true,()=>{if(neutral())return null;const M=17,a=new Float32Array(M*M*M*3);let k=0;
 for(let b=0;b<M;b++)for(let g=0;g<M;g++)for(let r=0;r<M;r++){const o=grade(r/16,g/16,b/16);for(let i=0;i<3;i++)a[k++]=o[i]*255}
 const out=new Float32Array(N*N*N*3);k=0;
 for(let b=0;b<N;b++)for(let g=0;g<N;g++)for(let r=0;r<N;r++){const b0=b>>1,b1=(b+1)>>1,g0=g>>1,g1=(g+1)>>1,r0=r>>1,r1=(r+1)>>1;
  for(let c=0;c<3;c++)out[k++]=(a[((b0*M+g0)*M+r0)*3+c]+a[((b0*M+g0)*M+r1)*3+c]+a[((b0*M+g1)*M+r0)*3+c]+a[((b0*M+g1)*M+r1)*3+c]+a[((b1*M+g0)*M+r0)*3+c]+a[((b1*M+g0)*M+r1)*3+c]+a[((b1*M+g1)*M+r0)*3+c]+a[((b1*M+g1)*M+r1)*3+c])/8}
 return out})}
let lutWait=0;
const live={id:'',str:100,grain:null,setGrain(v){this.grain=v},pick(){this.grain=null},set(){if(!lutWait)lutWait=requestAnimationFrame(()=>{lutWait=0;lut=camLut()})}};
const free=r=>r&&r.c.getContext('webgl2').getExtension('WEBGL_lose_context')?.loseContext();
function stop(){turn++;cancelAnimationFrame(loop);stream?.getTracks().forEach(t=>t.stop());stream=null;free(pre);free(full_);pre=full_=null}
const adjBox=q('.adj'),adjBtn=q('[data-a=adj]');let tuning=false;
const mode=done=>{q('.live').hidden=done;q('.done').hidden=!done;q('.pick').hidden=done||tuning;adjBox.hidden=done||!tuning;adjBtn.hidden=done;adjBtn.setAttribute('aria-pressed',tuning)};
function drawAdj(){adjBox.innerHTML=CAM.map(([k,n,min])=>`<label>${n}<output>${adj[k]||0}</output><input type="range" data-adj="${k}" min="${min}" max="100" value="${adj[k]||0}"></label>`).join('')+'<button data-a="zero">Đặt lại thông số</button>'}
adjBox.oninput=e=>{const k=e.target.dataset.adj;if(!k)return;adj[k]=+e.target.value;e.target.previousSibling.value=adj[k];try{localStorage.setItem('wc-cam',JSON.stringify(adj))}catch(x){}live.set()};
drawAdj();
async function start(){stop();const my=turn;mode(false);view.textContent='Đang mở camera…';
 try{const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:face,width:{ideal:2560},height:{ideal:1920}}});
  if(my!==turn)return s.getTracks().forEach(t=>t.stop());stream=s;v=document.createElement('video');v.muted=true;v.playsInline=true;v.srcObject=s;await v.play();if(my!==turn)return;
  const k=Math.min(1,1280/Math.max(v.videoWidth,v.videoHeight));pre=renderer(Math.round(v.videoWidth*k),Math.round(v.videoHeight*k));
  pre.c.style.transform=face==='user'?'scaleX(-1)':'';view.replaceChildren(pre.c);
  const tick=()=>{if(my!==turn)return;if(v.readyState>1)withCam(true,()=>pre.draw(v,lut,false));loop=requestAnimationFrame(tick)};tick()}
 catch(e){view.textContent='Không mở được camera. Hãy cấp quyền camera cho trang (cần địa chỉ https).'}}
q('.shot').onclick=()=>{if(!pre)return;const W=v.videoWidth,H=v.videoHeight;full_=full_||renderer(W,H);lut=camLut();withCam(false,()=>{const n=P.gr;P.gr=0;full_.draw(v,lut,false);P.gr=n});
 const c=cv(W,H),x=c.getContext('2d',{willReadFrequently:true});if(face==='user'){x.translate(W,0);x.scale(-1,1)}x.drawImage(full_.c,0,0);
 const g=MAP[live.id]&&(live.grain??MAP[live.id].gr);if(g||adj.gr){const im=x.getImageData(0,0,W,H);if(adj.gr)grain(im.data,W,H,adj.gr,0);if(g)grain(im.data,W,H,g,GS);x.putImageData(im,0,0)}
 c.toBlob(b=>{if(!b)return;blob=b;stop();const i=new Image();i.src=URL.createObjectURL(b);i.onload=()=>URL.revokeObjectURL(i.src);view.replaceChildren(i);mode(true)},'image/jpeg',.95)};
const close=()=>{stop();cam.hidden=true};
cam.onclick=async e=>{const a=e.target.dataset.a;if(a==='close')close();if(a==='flip'){face=face==='user'?'environment':'user';start()}if(a==='again')start();
 if(a==='adj'){tuning=!tuning;mode(false)}if(a==='zero'){adj={};try{localStorage.removeItem('wc-cam')}catch(x){}drawAdj();live.set()}
 if(a==='save')save('wecolors-'+Date.now()+'.jpg',blob);
 if(a==='edit'){const bm=await createImageBitmap(blob);close();base=bm;go('edit');$('v').hidden=$('work').hidden=false;fresh();$('n_fix').click()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!cam.hidden&&stream)close()});
const open=document.createElement('button');open.id='camb';open.textContent='Chụp ảnh';
open.onclick=()=>{cam.hidden=false;picker(q('.pick'),live);live.set();start()};$('fs').parentElement.after(open);
})();
