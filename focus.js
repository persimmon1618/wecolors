/* Chế độ chỉnh toàn màn hình: ảnh lớn, mỗi lần một thanh trượt, công cụ nằm đáy */
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
#zback,#zsave,#pc{display:none}
body.zf header,body.zf nav,body.zf .top>.row>.file{display:none!important}
body.zf .top{padding-top:env(safe-area-inset-top)!important}
body.zf .top>.row:not(#vbar){margin:4px 6px;gap:5px}
body.zf #zback,body.zf #zsave{display:flex}
body.zf #zsave{background:linear-gradient(135deg,#ffe29a,#e0a526)!important;color:#1a1202!important;font-weight:600}
body.zf #box{margin:0}body.zf #v{border-radius:6px}
body.zf #work{display:flex;flex-direction:column;flex:0 0 auto;max-height:38dvh;margin:0;padding:0 10px env(safe-area-inset-bottom);border-radius:18px 18px 0 0}
body.zf #work>*{flex:none}
body.zf #hsl{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;scrollbar-width:none;margin:0 0 6px}
body.zf #hsl>*{flex:none;padding:5px 12px;font-size:12px}
body.zf #fold{order:-1;height:22px;font-size:0}
body.zf #strip{order:9;top:auto;bottom:0;padding:4px 0 6px;margin-top:auto}
body.zf #strip button{min-width:64px;font-size:11px;padding:6px 4px;gap:2px}
body.zf #strip svg{width:22px;height:22px}
body.zf #pc{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
body.zf #pc[hidden]{display:none}
body.zf #pc button{flex:none;border:0;padding:5px 10px;font-size:12px}
body.zf #pc button.edited{color:#f2c14e}
body.zf #pc button.cur{background:#f2c14e2b;box-shadow:inset 0 0 0 1px #f2c14e}
body.zf #sl label:not(.cur){display:none!important}
body.zf #sl label{margin-top:4px;padding:6px 12px}
body.zf #msg{top:calc(52px + env(safe-area-inset-top));bottom:auto}
</style>`);
const row=document.querySelector('.top>.row'),work=$('work'),sl=$('sl'),body=document.body;
row.insertAdjacentHTML('afterbegin','<button id="zback" aria-label="Về trang chủ">‹</button>');
row.insertAdjacentHTML('beforeend','<button id="zsave">Lưu</button>');
$('zback').onclick=()=>go('home');$('zsave').onclick=()=>$('n_save').click();
sl.insertAdjacentHTML('beforebegin','<div id="pc"></div>');
const pc=$('pc'),last={};
const labels=()=>[...sl.children];
function pick(i){last[tab]=i;labels().forEach((l,n)=>l.classList.toggle('cur',n===i));
 [...pc.children].forEach((b,n)=>b.classList.toggle('cur',n===i));
 const b=pc.children[i];if(b)pc.scrollLeft=b.offsetLeft-pc.offsetLeft-pc.clientWidth/2+b.offsetWidth/2}
function values(){labels().forEach((l,i)=>{const b=pc.children[i];if(!b)return;const n=l.firstChild.textContent.trim(),v=l.querySelector('output')?.textContent||'',
 r=l.querySelector('input'),changed=r&&+r.value!==0;b.textContent=changed?`${n} ${v}`:n;b.classList.toggle('edited',!!changed)})}
function build(){const all=labels();pc.innerHTML=all.map(()=>'<button></button>').join('');pc.hidden=all.length<2;values();
 if(all.length)pick(Math.min(last[tab]||0,all.length-1))}
pc.onclick=e=>{const i=[...pc.children].indexOf(e.target);if(i>=0)pick(i)};
sl.addEventListener('input',values);
new MutationObserver(build).observe(sl,{childList:true});
function sync(){const on=body.dataset.v==='edit'&&body.dataset.m!=='save'&&!work.hidden;
 if(on===body.classList.contains('zf'))return;const v=$('v'),w=v.offsetWidth;body.classList.toggle('zf',on);
 if(w&&v.offsetWidth){const k=v.offsetWidth/w;TX*=k;TY*=k;view()}
 if(on)build()}
new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['data-v','data-m']});
new MutationObserver(sync).observe(work,{attributes:true,attributeFilter:['hidden']});
build();sync();
})();
