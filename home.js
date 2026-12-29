/* Trang chủ */
(()=>{
const I={cam:'M4 8h4l2-3h4l2 3h4v11H4zM12 10a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z',film:'M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4',copy:'M12 3a9 9 0 1 0 0 18c2 0 2-1.5 1.5-2.5s0-2.5 1.5-2.5h3a3 3 0 0 0 3-3c0-5.5-4-10-9-10zM7.5 11h.01M10 7.5h.01M15 7.5h.01',fix:'M4 20l11-11M14 4v3M12.5 5.5h3M19 9v4M17 11h4M7 4v4M5 6h4',
fil:'M9 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM15 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 10a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',crop:'M7 2v15h15M2 7h15v15',frame:'M3 4h18v16H3zM12 4v16M12 12h9',vid:'M3 8h18v12H3zM3 8l1-4h16l1 4M9 4l2 4M14 4l2 4M10 11l5 3-5 3z',
beauty:'M12 3a8 9 0 1 0 0 18 8 9 0 0 0 0-18zM9 10h.01M15 10h.01M9 15q3 2 6 0',heal:'M4 16l10-10 6 6-8 8H8zM9 11l6 6M12 20h8',bg:'M12 7a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM6 21c1-4 3-5 6-5s5 1 6 5M3 7V3h4M17 3h4v4',text:'M5 7V4h14v3M12 4v16M8 20h8',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M5 5l2 2M2 12h3M19 5l-2 2M4 21h16',
make:'M9 21h6v-8H9zM10 13V6l4-3v10',shape:'M7 3c0 9 1 14 5 18 4-4 5-9 5-18M2 12h4M22 12h-4',aura:'M12 7a4 4 0 0 1 4 4v3H8v-3a4 4 0 0 1 4-4zM6 20c1-3 3-4 6-4s5 1 6 4M12 2v2M4 6l2 1M20 6l-2 1',dbl:'M9 3a6 6 0 1 0 0 12A6 6 0 0 0 9 3zM15 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12z',sharp:'M12 3l9 17H3zM12 9v11',
light:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2',color:'M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 10v7',hsl:'M9 15a6 6 0 1 1 6-6M15 21a6 6 0 1 1 0-12 6 6 0 0 1 0 12z',curve:'M4 4v16h16M4 20C13 19 10 7 20 5',fx:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z',face:'M6 4c-1 9 1 13 6 17 5-4 7-8 6-17M9 9h.01M15 9h.01M10 15h4',preset:'M6 3h12v18l-6-4-6 4z',
home:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',acc:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4.5 4-6 8-6s7 1.5 8 6'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const B=(k,t,c='')=>`<button data-a="${k}" class="${c}">${ic(k)}<span>${t}</span></button>`;
document.head.insertAdjacentHTML('beforeend',`<style>
#home.page{padding:0 0 26px;color:#f6ead0}
.hh{height:min(62vw,320px);position:relative;background:url(bg.jpg) center/cover}
body.tetbg .hh{background:url(bg-tet.jpg) center calc(-1*min(31vw,160px))/100% auto}
.hh::after{content:'';position:absolute;inset:45% 0 -1px;background:linear-gradient(#0000,#080603)}
.hh header{position:absolute;top:env(safe-area-inset-top);left:0;right:0;margin:8px 14px;padding:0;background:none;border:0;box-shadow:none}
.hh .brand,#hacc{background:#0c0803d0;border:1px solid #f2c14e55;border-radius:30px;padding:8px 16px}#hacc{padding:10px;color:#f2c14e;display:flex}
.hm{padding:0 14px;margin-top:-30px;position:relative}
#home .hm button{white-space:normal;line-height:1.25;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:linear-gradient(160deg,#37270a,#160f04);border:1px solid #f2c14e55;color:#f6ead0;padding:8px 2px;font-weight:600}
#home .hm button svg{width:28px;height:28px;color:#ffe29a}
.h3{display:grid;grid-template-columns:1.1fr 1fr;gap:10px}
#home .h3 button{min-height:80px;border-radius:24px;flex-direction:row;justify-content:flex-start;gap:12px;padding:0 18px;font-size:16px;text-align:left}
#home .h3 .main{grid-row:span 2;flex-direction:column;justify-content:center;text-align:center;font-size:19px;background:linear-gradient(135deg,#ffe29a,#e0a526);color:#1a1202}
#home .h3 .main svg{color:#1a1202;width:42px;height:42px}
.h5{display:grid;grid-template-rows:repeat(2,auto);grid-auto-flow:column;grid-auto-columns:17.6%;gap:4px;margin-top:12px;padding:8px 4px;overflow-x:auto;scrollbar-width:none;background:#120c05;border:1px solid #f2c14e26;border-radius:24px}#home .h5 button{background:none;border:0;font-size:11.5px;font-weight:400;min-height:66px}
#cine h2,#pop h2{font:400 20px VT323,monospace;letter-spacing:.04em;color:#ffe29a;margin:18px 4px 8px}
#home .reel button{font:400 15px/1.1 VT323,monospace;letter-spacing:.03em;position:relative}
.reel{display:flex;gap:8px;overflow-x:auto;padding:0 0 4px;scroll-snap-type:x mandatory}
#home .reel button{flex:0 0 122px;height:104px;scroll-snap-align:start;border-radius:12px;justify-content:center;padding:14px 8px;
background:repeating-linear-gradient(90deg,#f6ead0aa 0 7px,#0000 7px 15px) 4px 5px/calc(100% - 8px) 5px no-repeat,repeating-linear-gradient(90deg,#f6ead0aa 0 7px,#0000 7px 15px) 4px calc(100% - 5px)/calc(100% - 8px) 5px no-repeat,linear-gradient(160deg,#37270a,#120c03)}
#hby{display:block;text-align:right;margin:10px 4px 0;font-size:11px;color:#8d7d57}
body[data-v=edit] #n_lib,body[data-v=edit] #n_acc,body:not([data-v=edit]) :is(#n_fix,#n_save,#n_edit){display:none!important}</style>`);
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=VT323&display=swap">');
document.querySelector('nav').insertAdjacentHTML('beforebegin',`<section id="home" class="page" hidden><div class="hh"><header><span class="brand"><img src="icon-v2.png" alt=""><span>We<b>Colors</b></span></span><button id="hacc" aria-label="Tài khoản">${ic('acc')}</button></header></div>
<div class="hm"><div class="h3">${B('copy','Copy màu','main')+B('fix','Chỉnh sửa')+B('cam','Chụp ảnh')}</div>
<div class="h5">${[['film','Giả lập'],['fil','Bộ lọc'],['crop','Cắt tự do'],['frame','Khung ghép'],['vid','Chỉnh video'],['beauty','Làm đẹp'],['heal','Xoá vật'],['bg','Tách nền'],['text','Chữ'],['sun','Thêm nắng'],['make','Trang điểm'],['shape','Chỉnh dáng'],['aura','Toả sáng'],['dbl','Phơi sáng'],['sharp','Làm nét'],['light','Ánh sáng'],['color','Màu'],['hsl','HSL'],['curve','Đường cong'],['fx','Hiệu ứng'],['face','Nắn mặt'],['preset','Preset']].map(a=>B(...a)).join('')}</div>
<div id="cine"><h2>Bộ lọc Điện ảnh</h2><div class="reel">${['Cam Ánh đèn','Chân dung tối tương phản','Châu Âu bình minh cổ','Đỏ đen sương tối','Film cũ','Hongkong Xanh lá grain','Whiplash 2014'].map(n=>`<button data-a="f:${n}">${n}</button>`).join('')}</div></div><div id="pop"><h2>Giả lập màu phổ biến</h2><div class="reel">${['Fujifilm/Classic Neg','Fujifilm/Classic Chrome','Fujifilm/Nostalgic Neg','Cuộn phim/Portra 400','Cuộn phim/Gold 200','Cuộn phim/CineStill 800T','Cuộn phim/Pro 400H','Ricoh GR/Positive Film','Công thức Fuji/Kodachrome 64','Công thức Fuji/Trong trẻo'].map(id=>`<button class="must" data-a="s:${id}">${id.split('/')[1]}</button>`).join('')}</div></div><small id="hby">by persimmon1618</small></div></section>`);
const home=$('home');
document.querySelector('nav').insertAdjacentHTML('afterbegin',`<button id="n_home">${ic('home')}<span>Trang chủ</span></button>`);
views.home='home';let next=null;
const g0=go;go=v=>{next=null;document.body.dataset.v=v;g0(v)};
$('n_home').onclick=()=>go('home');$('hacc').onclick=()=>go('acc');
const tap=s=>document.querySelector(s)?.click();
/* bộ lọc Điện ảnh: miễn phí, không cần mã */
const got={};
async function film(n){if(!got[n]){if(!sb)return say('Cần có mạng để tải bộ lọc.');say('Đang tải bộ lọc…');const r=await sb.rpc('get_free_filter',{p_name:n});if(r.error||!r.data)return say('Không tải được bộ lọc, thử lại.');got[n]=r.data}snap();unpack(got[n]);show(tab);say('Đã áp bộ lọc '+n+'.')}
function run(a){if(a.startsWith('f:')){tap('#n_edit');show('ref');film(a.slice(2))}else if(a==='copy'){tap('#n_edit');show('ref')}else{tap('#n_fix');
 if(a.startsWith('s:'))window.useFilm(a.slice(2));else if(a==='preset')openPre();else if(a==='fil')tap('header .xb');else if(a==='crop'){show('geo');setTimeout(()=>tap('#fcrop'),60)}else if(a!=='fix')tap(`#strip [data-t=${a}]`)}}
home.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
 if(a==='vid')return $('fvid').click();if(a==='cam')return tap('#camb');
 if(src&&!(vid&&a!=='copy'&&a!=='fil'&&a!=='preset'&&!a.startsWith('f:')&&a!=='film'&&!a.startsWith('s:'))){go('edit');return run(a)}next=a;$('fs').click()});
for(const id of['fs','fvid']){const f=$(id).onchange;$(id).onchange=async e=>{if(!e.target.files[0])return;const a=next,old=base;go('edit');await f(e);if(a&&base!==old)run(a)}}
/* preset: lưu toàn bộ chỉnh sửa lặp lại được; không cần mã, không cần đăng nhập */
document.body.insertAdjacentHTML('beforeend',`<div id="wpre" hidden><div><b>Preset</b><p>Lưu màu, ánh sáng, hiệu ứng, da, thêm nắng, làm nét. Không gồm thao tác gắn với vị trí riêng của ảnh: xoá vật, chữ, nắn, trang điểm, tách nền, toả sáng, khung.</p><input id="wpn" placeholder="Tên preset"><button id="wps" class="go">Lưu từ ảnh đang chỉnh</button><div id="wpl"></div><button id="wpx_">Đóng</button></div></div>`);
document.head.insertAdjacentHTML('beforeend',`<style>#wpre{position:fixed;inset:0;z-index:20;background:#000b;display:flex;align-items:flex-end}#wpre[hidden]{display:none}#wpre>div{width:100%;max-height:80%;overflow:auto;background:#120d06;color:#f6ead0;border-radius:22px 22px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px}#wpre p{margin:0;font-size:12px;color:#c9b481}#wpl{display:flex;flex-direction:column;gap:6px}#wpl div{display:flex;gap:6px}#wpl button:first-child{flex:1}</style>`);
let sure;function presets(){const o=load(),names=Object.keys(o).filter(n=>n.startsWith('★ ')).sort();$('wpl').innerHTML='';for(const n of names){const row=document.createElement('div'),a=document.createElement('button'),d=document.createElement('button');a.textContent=n.slice(2);d.textContent='Xoá';
 a.onclick=()=>{if(!src)return say('Hãy chọn ảnh trước.');const r=load()[n];$('wpre').hidden=true;say('Đang áp preset…');setTimeout(()=>{try{snap();if(r.steps?.length&&!vid)replaySteps(r.steps);snap();unpack(r);say('Đã áp preset.')}catch(e){say('Lỗi áp preset: '+e.message)}},30)};
 d.onclick=async()=>{if(sure!==n){sure=n;d.textContent='Bấm lại để xoá';return}const x=load();delete x[n];await store(x);presets()};row.append(a,d);$('wpl').append(row)}}
async function openPre(){await ready;presets();$('wpre').hidden=false}
$('wpx_').onclick=()=>$('wpre').hidden=true;
$('wps').onclick=async()=>{const n=$('wpn').value.trim();if(!src)return say('Hãy chọn ảnh trước.');if(!n)return say('Nhập tên preset.');await ready;const o=load();o['★ '+n]={...pack(),steps:vid?[]:base.steps||[]};const ok=await store(o);$('wpn').value='';presets();say(ok?'Đã lưu preset.':'Chưa lưu được preset.')};
const addBtn=()=>{const s=$('strip');if(s&&!$('spre')){s.insertAdjacentHTML('beforeend',`<button id="spre">${ic('preset')}<span>Preset</span></button>`);$('spre').onclick=e=>{e.stopPropagation();openPre()}}};
new MutationObserver(addBtn).observe($('strip'),{childList:true});addBtn();
go('home');
})();
