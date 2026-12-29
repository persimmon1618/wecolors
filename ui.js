/* Giao diện: khung cố định, 5 tab lớn, icon vẽ bằng SVG */
(()=>{
const I={film:'M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4',copy:'M12 3a9 9 0 1 0 0 18c2 0 2-1.500 1.500-2.500s0-2.500 1.500-2.500h3a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 11h.01M10 7.500h.01M15 7.500h.01',
fix:'M4 20l11-11M14 4v3M12.5 5.500h3M19 9v4M17 11h4M7 4v4M5 6h4',down:'M12 3v12M7 10l5 5 5-5M4 20h16',lib:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',acc:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4.500 4-6 8-6s7 1.500 8 6',
ref:'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.500 9h.01',book:'M6 3h13v18H6a2 2 0 0 1 0-4h13M9 7h6M9 11h4',an:'M4 20V11M10 20V4M16 20v-7M22 20H2',
light:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19',color:'M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 10v7',hsl:'M9 15a6 6 0 1 1 6-6M15 21a6 6 0 1 1 0-12 6 6 0 0 1 0 12z',
curve:'M4 4v16h16M4 20C13 19 10 7 20 5',fx:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z',geo:'M7 2v15h15M2 7h15v15',beauty:'M12 3a8 9 0 1 0 0 18 8 9 0 0 0 0-18zM9 10h.01M15 10h.01M9 15q3 2 6 0',shape:'M7 3c0 9 1 14 5 18 4-4 5-9 5-18M2 12h4M22 12h-4',
back:'M3 5h18v14H3zM3 15l5-4 5 5 3-3 5 4',hide:'M4 4h5v5H4zM15 4h5v5h-5zM9 9h6v6H9zM4 15h5v5H4zM15 15h5v5h-5z',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M5 5l2 2M2 12h3M19 5l-2 2M4 21h16',aura:'M12 7a4 4 0 0 1 4 4v3H8v-3a4 4 0 0 1 4-4zM6 20c1-3 3-4 6-4s5 1 6 4M12 2v2M4 6l2 1M20 6l-2 1',frame:'M3 4h18v16H3zM12 4v16M12 12h9',heal:'M4 16l10-10 6 6-8 8H8zM9 11l6 6M12 20h8',bg:'M12 7a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM6 21c1-4 3-5 6-5s5 1 6 5M3 7V3h4M17 3h4v4',dbl:'M9 3a6 6 0 1 0 0 12A6 6 0 0 0 9 3zM15 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12z',
text:'M5 7V4h14v3M12 4v16M8 20h8',sharp:'M12 3l9 17H3zM12 9v11',face:'M6 4c-1 9 1 13 6 17 5-4 7-8 6-17M9 9h.01M15 9h.01M10 15h4',make:'M9 21h6v-8H9zM10 13V6l4-3v10'};
const ico=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${I[k]}"/></svg>`;
document.head.insertAdjacentHTML('beforeend',`<style>
*{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}input,textarea{-webkit-user-select:text;user-select:text}
html,body{height:100%;overflow:hidden;overscroll-behavior:none}body{position:fixed;left:0;right:0;margin:0 auto;height:100dvh;display:flex;flex-direction:column;padding:0;touch-action:manipulation}
#edit,.page{flex:1;min-height:0}#edit{display:flex;flex-direction:column}.page{overflow-y:auto;padding-top:calc(8px + env(safe-area-inset-top))}
.top{position:static;flex:1;min-height:0;display:flex;flex-direction:column}header{margin:4px 12px;padding:5px 16px;font-size:16px}.top .row{flex-wrap:nowrap;flex:none}
#box{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;touch-action:none}#box #v{max-height:100%;max-width:100%;min-height:0;margin:0}
#drop{flex:1;height:auto;min-height:0}#work{flex:0 0 40dvh;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-top:0}
#handle,#grp,#tabs,#studio{display:none!important}
#strip{position:sticky;top:0;z-index:4;background:#100c06;display:flex;gap:4px;overflow-x:auto;padding:10px 0 6px}
#strip button,nav button,#zst [data-k]{display:flex;flex-direction:column;align-items:center;gap:3px;border:0;font-size:11px;line-height:1.2;white-space:nowrap;border-radius:14px}
#strip button{flex:0 0 auto;min-width:66px;padding:7px 6px}#strip button[aria-pressed=true]{background:#f2c14e;color:#1a1202}
svg{width:23px;height:23px;flex:none}nav{position:static;gap:2px;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}nav button{padding:6px 2px;flex:1}#msg{bottom:calc(80px + env(safe-area-inset-bottom))}
body[data-m=save] #work>:not(#savebox):not(#fold){display:none!important}body:not([data-m=save]) #savebox{display:none}
body{background:#080603;color:#f6ead0;color-scheme:dark}
header{background:#120d06;color:#f6ead0;border:1px solid #f2c14e44}.brand{display:flex;align-items:center;gap:8px}.brand img{width:28px;height:28px;border-radius:8px}.brand b{font-weight:400;color:#f2c14e}
.btn,button,select,input:not([type=range]):not([type=checkbox]){border-color:#f2c14e55}
nav{background:#100c06;color:#c9b481;border-top:1px solid #f2c14e33}.sheet{background:#100c06}#strip{color:#c9b481}
nav button[aria-pressed=true],#strip button[aria-pressed=true],#work button[aria-pressed=true]:not(.x),#zst [data-k].on{background:linear-gradient(135deg,#ffe29a,#e0a526)!important;color:#1a1202!important}
.go{background:linear-gradient(135deg,#ffe29a,#e0a526)!important}#grid figure{background:#18110a}input[type=checkbox]{accent-color:#f2c14e}
body{top:0;bottom:0;height:auto;touch-action:pan-x pan-y}input,select,textarea{font-size:16px!important}
nav{flex:none;padding:10px 4px calc(12px + env(safe-area-inset-bottom))}nav button{min-height:70px;justify-content:center;gap:6px;font-size:13px}nav svg{width:30px;height:30px}
#strip button{min-width:76px;font-size:12.5px;padding:9px 8px}#strip svg{width:27px;height:27px}#msg{bottom:calc(100px + env(safe-area-inset-bottom))}
.top>.row:not(#vbar){flex-wrap:nowrap;justify-content:center;gap:6px;margin:4px 8px}
.top>.row:not(#vbar)>*{flex:1 1 auto;display:flex;align-items:center;justify-content:center;min-height:36px;font-size:13.5px;padding:6px 7px;white-space:nowrap}
header{margin:2px 12px;padding:3px 14px}.brand img{width:26px;height:26px}
#work{flex-basis:36dvh}
#fold{position:sticky;top:0;z-index:5;flex:none;width:100%;height:30px;display:flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:0;padding:0;background:#100c06;color:#c9b481;font-size:12px;touch-action:none}
#fold svg{width:18px;height:18px}#strip{top:30px;padding-top:2px}
body.mini #work{flex:0 0 auto;padding-bottom:6px}body.mini #work>:not(#fold):not(#strip){display:none!important}
#edit:has(>#drop:not([hidden])){background:#000 url(bg.jpg) center bottom/cover no-repeat}
#edit:has(>#drop:not([hidden]))>.top{flex:none;background:transparent!important}
#edit>#drop:not([hidden]){margin:0;border-radius:0;background:none;box-shadow:none;border:0;text-shadow:0 1px 14px #000c;padding:0 30px 22px;align-items:center;text-align:center}
#drop>span{font:italic 500 15.5px/1.25 "Cormorant Garamond",Georgia,serif;letter-spacing:-.01em;color:#fbedc6;text-wrap:balance}
#drop>small{margin-top:5px;font-size:12px;font-weight:300;letter-spacing:.04em;color:#c9b481}.top{background:#080603!important}.top .row>*{background:#171006!important;color:#f6ead0;border-color:#f2c14e55!important}.top .row>[aria-pressed=true]{background:linear-gradient(135deg,#ffe29a,#e0a526)!important;color:#1a1202!important}</style>`);
const nav=document.querySelector('nav'),btn=(k,t)=>`${ico(k)}<span>${t}</span>`;
$('work').insertAdjacentHTML('afterbegin','<div id="strip"></div>');
const box=document.createElement('div');box.id='savebox';box.append($('save').parentElement);$('work').append(box);
nav.insertAdjacentHTML('afterbegin','<button id="n_fix"></button><button id="n_save"></button>');
nav.prepend($('n_edit'),$('n_fix'),$('n_save'));
for(const[id,k,t]of[['n_edit','copy','Copy màu'],['n_fix','fix','Xưởng sửa'],['n_save','down','Lưu ảnh'],['n_lib','lib','Thư viện'],['n_acc','acc','Tài khoản']])$(id).innerHTML=btn(k,t);
const COPY=[['ref','Ảnh mẫu'],['book','Công thức'],['an','Phân tích']],
FIX=[['geo','Cắt xoay'],['film','Giả lập'],['light','Ánh sáng'],['color','Màu'],['hsl','HSL'],['curve','Đường cong'],['fx','Hiệu ứng'],['sharp','Làm nét'],['heal','Xoá vật'],['bg','Tách nền'],['back','Nền mới'],['hide','Che mờ'],['beauty','Da & mụn'],['shape','Chỉnh dáng'],['face','Nắn mặt'],['make','Trang điểm'],['frame','Khung ghép'],['sun','Thêm nắng'],['aura','Toả sáng'],['text','Chữ'],['dbl','Phơi sáng kép']],
STUDIO=['frame','sun','aura','sharp','heal','bg','back','hide','face','make','text','dbl'];
let m='copy';const isCopy=t=>COPY.some(c=>c[0]===t);
function paint(){document.body.dataset.m=m;const s=$('strip'),at=s.scrollLeft;s.innerHTML=(m==='fix'?FIX:COPY).map(([k,t])=>`<button data-t="${k}" aria-pressed="${k===tab}">${btn(k,t)}</button>`).join('');s.scrollLeft=at;
 if(!$('edit').hidden)for(const[id,v]of[['n_edit','copy'],['n_fix','fix'],['n_save','save']])$(id).setAttribute('aria-pressed',v===m)}
$('strip').onclick=e=>{const k=e.target.closest('button')?.dataset.t;if(!k)return;if(STUDIO.includes(k)){$('studio').click();document.querySelector(`#zst [data-k=${k}]`).click()}else show(k)};
const _show=show;show=t=>{_show(t);if(m!=='save')m=isCopy(t)?'copy':'fix';paint()};
const _go=go;go=v=>{_go(v);for(const id of['n_fix','n_save'])$(id).setAttribute('aria-pressed',false);if(v==='edit')paint()};
const pick=v=>{m=v;go('edit');if($('work').hidden){if(v!=='copy')say('Hãy chọn ảnh trước.')}else if(v==='copy'&&!isCopy(tab))show('ref');else if(v==='fix'&&isCopy(tab))show('light');$('work').scrollTop=0;paint()};
$('n_edit').onclick=()=>pick('copy');$('n_fix').onclick=()=>pick('fix');$('n_save').onclick=()=>pick('save');
document.querySelectorAll('#zst [data-k]').forEach(b=>b.innerHTML=btn(b.dataset.k,b.textContent));
/* giữ ảnh để xem ảnh gốc */
let timer,held=false,at;const end=()=>{clearTimeout(timer);if(held){held=false;peek(false);if(src)queue()}};
$('v').addEventListener('pointerdown',e=>{clearTimeout(timer);if(pts.size!==1||tab==='shape')return end();at=[e.clientX,e.clientY];timer=setTimeout(()=>{held=true;tp=null;if(peek(true))return;vid?vdraw(true):src&&$('v').getContext('2d').putImageData(src,0,0)},450)});
$('v').addEventListener('pointermove',e=>{if(at&&Math.hypot(e.clientX-at[0],e.clientY-at[1])>10)clearTimeout(timer)});
for(const t of['pointerup','pointercancel'])$('v').addEventListener(t,end);
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()});
document.addEventListener('gesturestart',e=>e.preventDefault());
document.querySelector('meta[name=viewport]')?.setAttribute('content','width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover');
$('work').insertAdjacentHTML('afterbegin','<button id="fold"></button>');
const fold=$('fold');let y0=null;
function setMini(on){const v=$('v'),w=v.offsetWidth;document.body.classList.toggle('mini',on);$('work').scrollTop=0;
 fold.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${on?'M6 15l6-6 6 6':'M6 9l6 6 6-6'}"/></svg><span>${on?'Mở công cụ':'Thu gọn để xem ảnh to'}</span>`;
 if(w){const k=v.offsetWidth/w;TX*=k;TY*=k;view()}}
fold.onpointerdown=e=>{y0=e.clientY;fold.setPointerCapture(e.pointerId)};
fold.onpointerup=e=>{if(y0===null)return;const d=e.clientY-y0;y0=null;setMini(Math.abs(d)<12?!document.body.classList.contains('mini'):d>0)};
$('strip').addEventListener('click',e=>{if(e.target.closest('button'))setMini(false)});
for(const id of['n_edit','n_fix','n_save'])$(id).addEventListener('click',()=>setMini(false));
/* nút Lưu công thức: hiện vòng xoay trong lúc lưu */
document.head.insertAdjacentHTML('beforeend',`<style>#rs.busy{position:relative;color:transparent!important;opacity:1}#rs.busy::after{content:'';position:absolute;inset:0;margin:auto;width:18px;height:18px;box-sizing:border-box;border:3px solid #1a120240;border-top-color:#1a1202;border-radius:50%;animation:spin .7s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}</style>`);
const rs=$('rs'),saveRecipe=rs.onclick;
rs.onclick=async()=>{if(rs.disabled)return;if(!$('rn').value.trim())return saveRecipe();
 rs.classList.add('busy');rs.disabled=true;rs.setAttribute('aria-label','Đang lưu công thức');
 await new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));
 try{await saveRecipe()}catch(e){say('Lỗi lưu: '+e.message)}finally{rs.classList.remove('busy');rs.disabled=false;rs.removeAttribute('aria-label')}};
setMini(false);
tab='ref';paint();
})();
