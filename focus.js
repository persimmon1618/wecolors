/* Chế độ chỉnh toàn màn hình: ảnh lớn, mỗi lần một thanh trượt, công cụ nằm đáy */
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
#zback,#zsave,#pc{display:none}
body.vid #strip :is([data-t=geo],[data-t=beauty],[data-t=shape]){display:none!important}
body.zf header,body.zf nav{display:none!important}
body.zf .top{z-index:auto!important}
body.zf .top>.row:not(#vbar){gap:8px!important;margin:6px 8px}
body.zf .top>.row:not(#vbar)>*{min-height:44px;min-width:44px;padding:6px 8px;font-size:14px}
body.zf .top>.row>.file:not(#pickl){display:none!important}
.top>.row>#pickl,.top>.row>#zback,.top>.row>#zsave{display:none}body.zf .top>.row>#pickl{display:flex}
#vq{position:sticky;top:0;z-index:6;order:-2;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;background:#100c06;padding:4px 0}
body #work>#vq#vq#vq#vq{display:grid!important}
#vq>div{display:flex;gap:8px}#vq>div:last-child{justify-content:flex-end}
#vq>div button{min-width:64px;min-height:40px;padding:0 14px;border-radius:20px;display:flex;align-items:center;justify-content:center;gap:6px;font-size:13px;background:#171006;border:1px solid #f2c14e55;color:#f6ead0;touch-action:manipulation}
#vq>div button[hidden],body:not(.zf) #zopt{display:none}
#vq svg{width:18px;height:18px}
body #vq #fold{order:0;position:static;width:56px;height:40px;background:none;font-size:0}
body:not(.vid) #vres,body.vid :is(#fmt,#tolib){display:none}
#zst main+.r{flex:none;overflow-y:auto;align-content:flex-start}
#zst .top2{min-height:52px;box-sizing:border-box;align-items:center;padding:4px 8px}
#zfont{position:absolute;inset:auto 0 0 0;max-height:60%;overflow-y:auto;z-index:8;background:#120d06;border-radius:22px 22px 0 0;border-top:1px solid #f2c14e55;padding:10px 12px calc(12px + env(safe-area-inset-bottom));display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start}
#zfont[hidden]{display:none}
#zst #zfont button{min-height:48px;font-size:19px;border-radius:14px;white-space:nowrap;overflow:hidden}
#zst #ztf{display:none}
#ref label:has(>.cp),#ref label:has(>#keep){display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px;border:1px solid #f2c14e44;border-radius:18px}
#ref input[type=checkbox]{width:18px;height:18px;margin:0}
#vbar{gap:10px!important;margin:6px 10px!important;padding:4px 6px;background:#171006;border-radius:28px}
#vbar[hidden]{display:none!important}
#vbar button{flex:none;width:44px;height:44px;padding:0!important;display:flex;align-items:center;justify-content:center;border-radius:50%;color:#f2c14e!important}
#vbar button svg{width:22px;height:22px}
#vbar small{flex:none;background:none!important;border:0!important;color:#c9b481;font-size:12px;font-variant-numeric:tabular-nums}
#vbar input{accent-color:#f2c14e;min-width:0}
#vq>div button:not(.on):not([aria-pressed=true]){background:#171006!important;color:#f6ead0!important}
#vq>div button[aria-pressed=true],#vq>div button.on{background:linear-gradient(135deg,#ffe29a,#e0a526)!important;color:#1a1202!important}
body.zf #cu{width:auto!important;height:min(200px,calc(38dvh - 155px));aspect-ratio:1}
#zst .top2>*,#zst .top2 button{min-height:44px;min-width:44px;display:flex;align-items:center;justify-content:center}
#zst #zcm.on{background:linear-gradient(135deg,#ffe29a,#e0a526)!important;color:#1a1202!important}
#zst input[type=color]{width:52px;height:40px;min-height:40px;padding:5px;flex:none;border-radius:12px}
#zst input[type=color]::-webkit-color-swatch-wrapper{padding:0}
#zst input[type=color]::-webkit-color-swatch{border:0;border-radius:8px}
.xb{min-height:40px;min-width:48px;font-size:13px!important}
body.zf .top{padding-top:env(safe-area-inset-top)!important}
body.zf .top>.row:not(#vbar){margin:4px 6px;gap:5px}
body.zf .top>.row>#zback,body.zf .top>.row>#zsave{display:flex}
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
$('zback').onclick=()=>go('home');
$('zback').insertAdjacentHTML('afterend','<label class="btn file" id="pickl">Đổi ảnh<input type="file" id="fpick" accept="image/*,video/*"></label>');
/* một nút đổi cho cả ảnh và video: chuyển tệp vào đúng bộ xử lý */
$('fpick').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const isVid=f.type.startsWith('video/')||/\.(mov|mp4|m4v|webm)$/i.test(f.name);$(isVid?'fvid':'fs').onchange({target:{files:[f],value:''}})};
$('work').insertAdjacentHTML('afterbegin','<div id="vq"><div></div><div></div></div>');
const vq=$('vq'),sv='viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
$('pickl').after($('orig'));$('orig').innerHTML=`<svg ${sv}><path d="M4 5h16v14H4zM12 3v18"/></svg><span>Gốc</span>`;
vq.insertBefore($('fold'),vq.lastChild);vq.lastChild.append($('rt'));
vq.lastChild.insertAdjacentHTML('beforeend',`<button id="zopt" aria-label="Tuỳ chọn xuất"><svg ${sv}><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/></svg></button>`);
$('zopt').onclick=()=>$('n_save').click();
try{$('vres').value=localStorage.getItem('wc_vres')||'1920'}catch(e){}$('vres').onchange=e=>{try{localStorage.setItem('wc_vres',e.target.value)}catch(x){}};$('zsave').onclick=()=>$('save').click();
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
const tf=$('ztf');tf.insertAdjacentHTML('afterend','<button id="zfb" aria-haspopup="true"></button>');
$('zst').insertAdjacentHTML('beforeend','<div id="zfont" hidden></div>');
const fb=$('zfb'),fl=$('zfont'),fam=f=>`"${f}",sans-serif`,shown=()=>{fb.textContent=tf.value+' ▾';fb.style.fontFamily=fam(tf.value)};
for(const o of tf.options){const b=document.createElement('button');b.textContent=o.value;b.style.fontFamily=fam(o.value);
 b.onclick=()=>{tf.value=o.value;for(const e of['input','change'])tf.dispatchEvent(new Event(e,{bubbles:true}));shown();fl.hidden=true};fl.append(b)}
fb.onclick=()=>{fl.hidden=!fl.hidden;[...fl.children].forEach(b=>b.classList.toggle('on',b.textContent===tf.value))};
$('zst').addEventListener('click',e=>{if(!e.target.closest('#zfont,#zfb'))fl.hidden=true});shown();
/* gộp: nút Gốc ở thanh trên, thanh công cụ sát đáy, chữ dễ đọc */
document.head.insertAdjacentHTML('beforeend',`<style>
body:not(.zf) #orig{display:none!important}
html body.zf .top>.row:not(#vbar){gap:5px!important}
html body.zf .top>.row:not(#vbar)>*{min-width:40px;min-height:46px;padding:4px 5px}
html body.zf .top>.row>#orig{display:flex;flex:0 0 46px;flex-direction:column;align-items:center;justify-content:center;gap:1px;margin:0 3px;font-size:12px;border:1.5px solid #f2c14e!important;color:#ffe29a!important;border-radius:16px;touch-action:none}
html body.zf #orig svg{width:18px;height:18px}
html body.zf #vq{padding:2px 0}html body.zf #vq>div button{min-height:34px}html body.zf #vq #fold{height:30px}
html body.zf #strip{padding-bottom:max(6px,calc(env(safe-area-inset-bottom) - 14px))}
html body.zf #strip button{font-size:12.5px;padding:7px 5px}
html body.zf #hsl>*{font-size:15.5px;padding:8px 15px;min-height:40px}
html body.zf #pc button{font-size:15.5px;padding:8px 14px;min-height:38px}
html body.zf #sl label{font-size:16px}
html body.zf :is(#geo,#tools,#btools,#curve,#book,#an) :is(button,select,label){font-size:15px}
html body.zf #ref :is(button,select,label,.btn),html body.zf[data-m=copy] #sl label{font-size:14.5px}
html body.zf #film .fg button{font-size:14.5px;padding:8px 14px}html body.zf #film .ft button{font-size:12.5px}html body.zf #film .fo{font-size:15px}
#zst .r :is(button,select,label){font-size:15px}
</style>`);
new ResizeObserver(()=>{if(src)view()}).observe($('box'));
/* 2. Xưởng dùng chung giao diện và đủ thanh công cụ như màn chính */
const st=$('zst'),bar=document.createElement('div');bar.id='zstrip';st.append(bar);
const studioKey=b=>b.dataset.t&&st.querySelector(`[data-k=${b.dataset.t}]`);
function mirror(){const on=st.querySelector('[data-k].on')?.dataset.k;
 bar.innerHTML=[...$('strip').children].map(b=>`<button data-t="${b.dataset.t||''}" aria-pressed="${b.dataset.t===on}">${b.innerHTML}</button>`).join('');
 place(bar,true)}
bar.onclick=e=>{const t=e.target.closest('button');if(!t)return;const i=[...bar.children].indexOf(t),k=studioKey(t);
 if(k){k.click();return mirror()}
 /* công cụ màn chính: áp dụng phần đang sửa rồi mới chuyển */
 pending=i;$('zsok').click()};
/* một vị trí cuộn chung cho cả hai thanh */
let pending=-1,at=0;
function place(el,show){el.scrollLeft=at;const a=show&&el.querySelector('[aria-pressed=true]');if(!a)return;
 const r=el.getBoundingClientRect(),b=a.getBoundingClientRect();if(b.left<r.left||b.right>r.right)el.scrollLeft+=b.left<r.left?b.left-r.left-4:b.right-r.right+4;at=el.scrollLeft}
document.addEventListener('scroll',e=>{const t=e.target;if((t.id==='strip'||t.id==='zstrip')&&t.clientWidth)at=t.scrollLeft},true);
new MutationObserver(()=>{$('strip').scrollLeft=at}).observe($('strip'),{childList:true});
new MutationObserver(()=>{if(st.style.display!=='none')return;const i=pending;pending=-1;if(i>=0)$('strip').children[i]?.click();$('strip').scrollLeft=at}).observe(st,{attributes:true,attributeFilter:['style']});
/* đổi công cụ thì nội dung khung bắt đầu từ đầu */
for(const el of[$('strip'),bar])el.addEventListener('click',()=>{work.scrollTop=0;st.querySelector('main+.r').scrollTop=0});
new MutationObserver(()=>{if(st.style.display==='flex')mirror()}).observe(st,{attributes:true,attributeFilter:['style']});
st.querySelector('.tabs').addEventListener('click',mirror);
for(const b of st.querySelectorAll('[data-k]'))new MutationObserver(()=>{if(b.classList.contains('on'))mirror()}).observe(b,{attributes:true,attributeFilter:['class']});
})();
/* khung công cụ cao cố định, hai màn dùng chung một kiểu thanh */
document.head.insertAdjacentHTML('beforeend',`<style>
:root{--zh:42dvh;--zpb:max(6px,calc(env(safe-area-inset-bottom) - 14px));--zbar:calc(64px + var(--zpb))}
html body.zf:not(.mini) #work{flex:0 0 var(--zh)!important;height:var(--zh)!important;min-height:var(--zh)!important;max-height:var(--zh)!important;scrollbar-width:none}
html body.zf #strip,html body #zst #zstrip{box-sizing:border-box;flex:none;height:var(--zbar);min-height:var(--zbar);gap:4px;padding:4px 10px var(--zpb);background:#100c06;align-items:stretch}
html body.zf #strip{margin:auto -10px 0}
html body.zf #strip button,html body #zst #zstrip button{box-sizing:border-box;flex:0 0 84px;width:84px;min-width:84px;height:54px;min-height:54px;margin:0;padding:0 2px;border:0;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:12px;line-height:1.2;white-space:nowrap;overflow:hidden}
html body.zf #strip svg,html body #zst #zstrip svg{width:24px;height:24px}
html body #zst{padding-bottom:0}
html body.zf .top>.row:not(#vbar){box-sizing:border-box;height:54px;margin-top:0;margin-bottom:0;padding:4px 0;align-items:stretch}
html body #zst .top2{box-sizing:border-box;flex:none;height:54px;min-height:54px;padding:4px 8px;flex-wrap:nowrap}
html body #zst main+.r{box-sizing:border-box;height:calc(var(--zh) - var(--zbar));min-height:calc(var(--zh) - var(--zbar));max-height:calc(var(--zh) - var(--zbar));align-content:flex-start;scrollbar-width:none}
html body.zf #film .fg{padding:4px 8px}html body.zf #film .fo{padding:0 12px;min-height:30px;font-size:13.5px}html body.zf #film .fo>span{width:70px;white-space:nowrap}html body.zf #film .fo input{height:28px;margin:0}
/* xem ảnh gốc bằng cách giữ tay trên ảnh, bỏ nút ở thanh trên */
html body #orig{display:none!important}
/* nới vùng ảnh: khung công cụ và các thanh gọn lại, chiều cao vẫn cố định ở mọi công cụ */
:root{--zh:clamp(292px,36dvh,345px);--zbar:calc(56px + var(--zpb))}
html body.zf #strip button,html body #zst #zstrip button{height:48px;min-height:48px;gap:2px}
html body.zf #strip svg,html body #zst #zstrip svg{width:21px;height:21px}
html body.zf .top>.row:not(#vbar){height:46px;padding:2px 0}html body #zst .top2{height:46px;min-height:46px;padding:2px 8px}
html body.zf #vq{padding:0}html body.zf #vq>div button{min-height:30px;height:30px}html body.zf #vq #fold{height:28px}
html body.zf #film .fg{padding:2px 8px}html body.zf #film .ft{padding:2px 8px}html body.zf #film .ft canvas{width:58px;height:58px}html body.zf #film .ft button{gap:2px;padding:3px}html body.zf #film .fo{min-height:28px}
</style>`);
