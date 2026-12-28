/* Chế độ chỉnh toàn màn hình: ảnh lớn, mỗi lần một thanh trượt, công cụ nằm đáy */
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
#zback,#zsave,#pc{display:none}
body.vid #strip :is([data-t=geo],[data-t=beauty],[data-t=shape]){display:none!important}
body.zf header,body.zf nav{display:none!important}
body.zf .top>.row:not(#vbar){gap:4px!important}
body.zf .top>.row:not(#vbar)>*{padding:6px 4px;font-size:12.5px;min-width:0}
body.zf .top>.row:not(#vbar)>.file{font-size:0}
body.zf .top>.row>.file:has(#fs)::before{content:'Ảnh';font-size:12.5px}
body.zf .top>.row>.file:has(#fvid)::before{content:'Video';font-size:12.5px}
body.zf .top{padding-top:env(safe-area-inset-top)!important}
body.zf .top>.row:not(#vbar){margin:4px 6px;gap:5px}
body.zf #zback,body.zf #zsave{display:flex}
body.zf #zsave{background:linear-gradient(135deg,#ffe29a,#e0a526)!important;color:#1a1202!important;font-weight:600}
body.zf #box{margin:0}body.zf #v{border-radius:0}
body.zf #work{display:flex;flex-direction:column;flex:0 0 auto;max-height:38dvh;margin:0;padding:0 10px;border-radius:18px 18px 0 0}
body.zf #work>*{flex:none}
body.zf #hsl{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;scrollbar-width:none;margin:0 0 6px}
body.zf #hsl>*{flex:none;padding:5px 12px;font-size:12px}
body.zf #fold{order:-1;height:22px;font-size:0}
body.zf #strip{order:9;top:auto;bottom:0;padding:4px 0 calc(6px + env(safe-area-inset-bottom));margin-top:auto}
body.zf #strip button{flex:1 0 auto;min-width:64px;font-size:11px;padding:6px 4px;gap:2px}
body.zf #strip svg{width:22px;height:22px}
body.zf #pc{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}
body.zf #pc[hidden]{display:none}
body.zf #pc button{flex:none;border:0;padding:5px 10px;font-size:12px}
body.zf #pc button.edited{color:#f2c14e}
body.zf #pc button.cur{background:#f2c14e2b;box-shadow:inset 0 0 0 1px #f2c14e}
body.zf #sl label:not(.cur){display:none!important}
body.zf #sl label{margin-top:4px;padding:6px 12px}
body.zf #msg{top:calc(52px + env(safe-area-inset-top));bottom:auto}
body.zf #ref{order:2}body.zf #ref .row{margin:2px 0;gap:6px 10px;font-size:13px}body.zf #ref input[type=range]{height:26px}
body.zf[data-m=copy] #work{max-height:42dvh}
body.zf[data-m=copy] #sl label,body.zf #ref label:has(>input[type=range]:not([hidden])):not([hidden]){display:flex!important;align-items:center;gap:8px;margin:0;padding:0 4px;font-size:13px;white-space:nowrap}
body.zf[data-m=copy] #sl label output{order:3;min-width:28px;text-align:right}
body.zf[data-m=copy] #sl input[type=range],body.zf #ref input[type=range]{flex:1;width:auto;min-width:0}
body.zf #ref>.row:first-child>label:has(input[type=range]){flex:1 1 100%}
body.zf #ref button,body.zf #ref select,body.zf #ref .btn{padding:5px 10px}
#zst .o{flex:1 1 100%}
#zst{background:#080603;color:#f6ead0;padding-left:0;padding-right:0;color-scheme:dark}
#zst .r{padding:4px 8px}
#zst button,#zst select,#zst input[type=text],#zst label{background:#171006;color:#f6ead0;border-color:#f2c14e55}
#zst .on{background:linear-gradient(135deg,#ffe29a,#e0a526)!important;color:#1a1202!important}
#zst .top2{gap:5px}#zst .top2>*{flex:1 1 auto;text-align:center}
#zst input[type=range]{accent-color:#f2c14e}
#zst .o>span:has(input[type=range]){display:flex;flex:1 1 100%;align-items:center;gap:10px;white-space:nowrap}
#zst .o>span input[type=range]{flex:1;width:auto}
#zst .tabs{display:none}
#zstrip{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;background:#100c06;color:#c9b481;padding:6px 10px}
#zstrip button{flex:1 0 auto;min-width:64px;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;padding:6px 4px;border:0;border-radius:14px;background:none;color:inherit;white-space:nowrap}
#zstrip svg{width:22px;height:22px}
#zst #zstrip button[aria-pressed=true]{background:linear-gradient(135deg,#ffe29a,#e0a526);color:#1a1202}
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
/* 2. Xưởng dùng chung giao diện và đủ thanh công cụ như màn chính */
const st=$('zst'),bar=document.createElement('div');bar.id='zstrip';st.append(bar);
const studioKey=b=>b.dataset.t&&st.querySelector(`[data-k=${b.dataset.t}]`);
function mirror(){const on=st.querySelector('[data-k].on')?.dataset.k;
 bar.innerHTML=[...$('strip').children].map(b=>`<button data-t="${b.dataset.t||''}" aria-pressed="${b.dataset.t===on}">${b.innerHTML}</button>`).join('');
 const a=bar.querySelector('[aria-pressed=true]');if(a)bar.scrollLeft=a.offsetLeft-bar.clientWidth/2+a.offsetWidth/2}
bar.onclick=e=>{const t=e.target.closest('button');if(!t)return;const i=[...bar.children].indexOf(t),k=studioKey(t);
 if(k){k.click();return mirror()}
 /* công cụ màn chính: áp dụng phần đang sửa rồi mới chuyển */
 $('zsok').click();const wait=()=>{if($('zw').style.display!=='none')return requestAnimationFrame(wait);
  if(st.style.display==='none')$('strip').children[i]?.click()};requestAnimationFrame(wait)};
new MutationObserver(()=>{if(st.style.display==='flex')mirror()}).observe(st,{attributes:true,attributeFilter:['style']});
st.querySelector('.tabs').addEventListener('click',mirror);
for(const b of st.querySelectorAll('[data-k]'))new MutationObserver(()=>{if(b.classList.contains('on'))mirror()}).observe(b,{attributes:true,attributeFilter:['class']});
})();
