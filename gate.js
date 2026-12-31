/* Khoá app bằng mã dùng 1 lần: mở một lần, máy đó dùng mãi */
(()=>{
const C=window.CONFIG||{},LOCKED='Máy này chưa mở khoá';
const S=(k,v)=>{try{if(v===null)localStorage.removeItem(k);else if(v!==undefined)localStorage.setItem(k,v);return localStorage.getItem(k)}catch(e){return null}};
const dev=()=>S('wc_dev')||S('wc_dev',crypto.randomUUID());
const rpc=async(fn,body)=>{const r=await fetch(`${C.SUPABASE_URL}/rest/v1/rpc/${fn}`,{method:'POST',headers:{apikey:C.SUPABASE_KEY,'Content-Type':'application/json'},body:JSON.stringify(body)});
 if(!r.ok)throw Error((await r.json().catch(()=>({}))).message||'Lỗi máy chủ '+r.status)};
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
let box;
function lock(){if(box)return;
 document.body.insertAdjacentHTML('beforeend',`<dialog id="gate"><style>#gate{box-sizing:border-box;width:100%;height:100%;max-width:100%;max-height:100%;margin:0;border:0;padding:24px;background:#080603;color:#f6ead0;text-align:center}#gate[open]{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:12px}#gate input,#gate button{box-sizing:border-box;width:min(100%,320px);min-height:48px;border-radius:24px;border:1px solid #f2c14e88;font-size:17px;text-align:center}#gate input{background:#171006;color:#f6ead0;text-transform:uppercase}#gate button{background:#f2c14e;color:#1a1202;font-weight:700}#gate p{margin:0;max-width:320px;font-size:13px;line-height:1.5}</style>
<h2>WeColors</h2><p>Nhập mã mời để dùng app. Mỗi mã chỉ dùng được cho 1 máy.</p><input id="gc" placeholder="Mã mở khoá" aria-label="Mã mở khoá" autocapitalize="characters" autocomplete="off" spellcheck="false"><button id="go">Mở khoá</button><p id="gm" role="status"></p>${app?'':`<p>Nên ${ios?'bấm Chia sẻ → Thêm vào MH chính':'bấm ⋮ → Thêm vào màn hình chính'}, mở app từ biểu tượng đó rồi mới nhập mã. Không mở trong Zalo hay Messenger.</p>`}</dialog>`);
 box=document.getElementById('gate');const q=s=>box.querySelector(s),msg=t=>q('#gm').textContent=t;
 box.addEventListener('cancel',e=>e.preventDefault());box.addEventListener('close',()=>box&&box.showModal());
 const go=async()=>{const code=q('#gc').value.trim().toUpperCase(),id=dev(),b=q('#go');if(!code||b.disabled)return;
  if(!id)return msg('Trình duyệt đang chặn bộ nhớ. Hãy tắt chế độ ẩn danh.');
  b.disabled=true;msg('Đang kiểm tra…');
  try{await rpc('redeem_code',{p_code:code,p_device:id});S('wc_ok','1');const d=box;box=null;d.close();d.remove()}
  catch(e){msg(e instanceof TypeError?'Không có mạng, hãy thử lại.':e.message);b.disabled=false}};
 q('#go').onclick=go;q('#gc').onkeydown=e=>{if(e.key==='Enter')go()};box.showModal()}
if(!S('wc_ok'))lock();
/* có mạng thì hỏi lại máy chủ để thu hồi được máy đã bị gỡ; lỗi mạng thì vẫn cho dùng */
else rpc('list_filters',{p_device:dev()}).catch(e=>{if(e.message===LOCKED){S('wc_ok',null);lock()}});
})();
