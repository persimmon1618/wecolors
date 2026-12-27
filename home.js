/* Trang chủ */
(()=>{
const I={copy:'M12 3a9 9 0 1 0 0 18c2 0 2-1.5 1.5-2.5s0-2.5 1.5-2.5h3a3 3 0 0 0 3-3c0-5.5-4-10-9-10zM7.5 11h.01M10 7.5h.01M15 7.5h.01',fix:'M4 20l11-11M14 4v3M12.5 5.5h3M19 9v4M17 11h4M7 4v4M5 6h4',
fil:'M9 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM15 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 10a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',crop:'M7 2v15h15M2 7h15v15',frame:'M3 4h18v16H3zM12 4v16M12 12h9',vid:'M3 8h18v12H3zM3 8l1-4h16l1 4M9 4l2 4M14 4l2 4M10 11l5 3-5 3z',
beauty:'M12 3a8 9 0 1 0 0 18 8 9 0 0 0 0-18zM9 10h.01M15 10h.01M9 15q3 2 6 0',heal:'M4 16l10-10 6 6-8 8H8zM9 11l6 6M12 20h8',bg:'M12 7a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM6 21c1-4 3-5 6-5s5 1 6 5M3 7V3h4M17 3h4v4',text:'M5 7V4h14v3M12 4v16M8 20h8',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M5 5l2 2M2 12h3M19 5l-2 2M4 21h16',
make:'M9 21h6v-8H9zM10 13V6l4-3v10',shape:'M7 3c0 9 1 14 5 18 4-4 5-9 5-18M2 12h4M22 12h-4',aura:'M12 7a4 4 0 0 1 4 4v3H8v-3a4 4 0 0 1 4-4zM6 20c1-3 3-4 6-4s5 1 6 4M12 2v2M4 6l2 1M20 6l-2 1',dbl:'M9 3a6 6 0 1 0 0 12A6 6 0 0 0 9 3zM15 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12z',sharp:'M12 3l9 17H3zM12 9v11',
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
#home .wave{display:block;width:100%;height:30px;color:#f2c14e;margin-bottom:-4px}
#home .hm button{white-space:normal;line-height:1.25;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:linear-gradient(160deg,#37270a,#160f04);border:1px solid #f2c14e55;color:#f6ead0;padding:8px 2px;font-weight:600}
#home .hm button svg{width:28px;height:28px;color:#ffe29a}
.h2{display:grid;grid-template-columns:1.35fr 1fr;gap:10px}
#home .h2 button{min-height:132px;border-radius:24px;font-size:18px}
#home .h2 .main{align-items:flex-start;padding:14px 18px;background:linear-gradient(135deg,#ffe29a,#e0a526);color:#1a1202;border-radius:44px 24px 24px 24px}
#home .main svg{color:#1a1202!important}.sw{display:flex}.sw i{width:22px;height:22px;border-radius:50%;border:2px solid #fff6dc;margin-right:-6px}
.h4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:10px}#home .h4 button{min-height:88px;border-radius:20px;font-size:12px}
.h5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin-top:12px}#home .h5 button{background:none;border:0;font-size:11.5px;font-weight:400;min-height:66px}
#tetsec{display:none}body.tetbg #tetsec{display:block}
#tetsec h2{font-size:17px;margin:18px 4px 8px}
#tetc{border:1px solid #f2c14e66;border-radius:26px;padding:18px 20px;background:linear-gradient(90deg,#0b0803 30%,#0b080300),url(bg.jpg) center 62%/cover}
#tetc b{display:block;font:italic 700 26px "Playfair Display",Georgia,serif;color:#ffe29a}#tetc p{margin:4px 0 10px;font-size:13px}
#home #try{padding:8px 22px}
#hby{display:block;text-align:right;margin:10px 4px 0;font-size:11px;color:#8d7d57}
body[data-v=edit] #n_lib,body[data-v=edit] #n_acc,body:not([data-v=edit]) :is(#n_fix,#n_save,#n_edit){display:none!important}</style>`);
document.querySelector('nav').insertAdjacentHTML('beforebegin',`<section id="home" class="page" hidden><div class="hh"><header><span class="brand"><img src="icon-v2.png" alt=""><span>We<b>Colors</b></span></span><button id="hacc" aria-label="Tài khoản">${ic('acc')}</button></header></div>
<div class="hm"><svg class="wave" viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8C60 8 80 27 140 24S230 2 290 6s70 18 110 8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
<div class="h2"><button data-a="copy" class="main">${ic('copy')}<span>Copy màu</span><span class="sw" id="sw" aria-label="Bảng màu mẫu gần nhất"></span></button>${B('fix','Chỉnh sửa')}</div>
<div class="h4">${B('fil','Bộ lọc')+B('crop','Cắt tự do')+B('frame','Khung ghép')+B('vid','Chỉnh video')}</div>
<div class="h5">${[['beauty','Làm đẹp'],['heal','Xoá vật'],['bg','Tách nền'],['text','Chữ'],['sun','Thêm nắng'],['make','Trang điểm'],['shape','Chỉnh dáng'],['aura','Toả sáng'],['dbl','Phơi sáng'],['sharp','Làm nét']].map(a=>B(...a)).join('')}</div>
<div id="tetsec"><h2>Đón Tết 2027</h2><div id="tetc"><b>Bộ lọc Tết mới</b><p>Màu ấm, da sáng cho ảnh du xuân</p><button data-a="fil" class="go" id="try">Thử ngay</button></div></div><small id="hby">by persimmon1618</small></div></section>`);
const home=$('home');
document.querySelector('nav').insertAdjacentHTML('afterbegin',`<button id="n_home">${ic('home')}<span>Trang chủ</span></button>`);
views.home='home';let next=null;
const g0=go;go=v=>{next=null;document.body.dataset.v=v;g0(v)};
$('n_home').onclick=()=>go('home');$('hacc').onclick=()=>go('acc');
const tap=s=>document.querySelector(s)?.click();
function run(a){if(a==='copy'){tap('#n_edit');show('ref')}else{tap('#n_fix');
 if(a==='fil')tap('header .xb');else if(a==='crop'){show('geo');setTimeout(()=>tap('#fcrop'),60)}else if(a!=='fix')tap(`#strip [data-t=${a}]`)}}
home.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
 if(a==='vid')return $('fvid').click();
 if(src&&!(vid&&a!=='copy'&&a!=='fil')){go('edit');return run(a)}next=a;$('fs').click()});
for(const id of['fs','fvid']){const f=$(id).onchange;$(id).onchange=async e=>{if(!e.target.files[0])return;const a=next,old=base;go('edit');await f(e);if(a&&base!==old)run(a)}}
/* 5 màu của ảnh mẫu gần nhất */
const sw=a=>$('sw').innerHTML=a.map(c=>`<i style="background:${/^#[0-9A-F]{6}$/i.test(c)?c:'#000'}"></i>`).join('');
let pal;try{pal=JSON.parse(localStorage.getItem('wc_pal'))}catch(e){}
sw(Array.isArray(pal)?pal:['#3a2806','#8a6212','#c99a2e','#f2c14e','#ffe9a8']);
const fr=$('fr').onchange;$('fr').onchange=async e=>{await fr(e);if(!ref)return;const p=palette(sample(px(ref,200).data)).map(x=>x[0]),five=[0,1,2,3,4].map(i=>p[Math.round(i*(p.length-1)/4)]);sw(five);try{localStorage.setItem('wc_pal',JSON.stringify(five))}catch(x){}};
go('home');
})();
