const cfg=window.CONFIG||{},sb=cfg.SUPABASE_URL&&window.supabase?supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_KEY):null;
let user=null,toLib=false,pushOk=true,sureKey=null;
const ok=r=>{if(r.error)throw r.error;return r.data};
const thumb=async b=>{const m=await createImageBitmap(b),k=Math.min(1,400/Math.max(m.width,m.height)),c=cv(m.width*k|0||1,m.height*k|0||1);c.getContext('2d').drawImage(m,0,0,c.width,c.height);m.close();return new Promise(r=>c.toBlob(r,'image/jpeg',.8))};
/* thư viện trên máy */
const idb=(mode,fn)=>new Promise((res,rej)=>{const o=indexedDB.open('muonmau',1);o.onupgradeneeded=()=>o.result.createObjectStore('lib',{autoIncrement:true,keyPath:'key'});o.onerror=()=>rej(o.error);
 o.onsuccess=()=>{const t=o.result.transaction('lib',mode),q=fn(t.objectStore('lib'));t.oncomplete=()=>{o.result.close();res(q.result)};t.onabort=()=>rej(t.error)}});
const local={add:async(name,blob)=>{const t=await thumb(blob);await idb('readwrite',s=>s.add({name,blob,t}))},
 list:async()=>(await idb('readonly',s=>s.getAll())).reverse().map(r=>({key:r.key,name:r.name,url:URL.createObjectURL(r.t)})),
 get:async k=>(await idb('readonly',s=>s.get(k))).blob,remove:k=>idb('readwrite',s=>s.delete(k))};
/* thư viện đám mây: ảnh gốc + ảnh thu nhỏ để đỡ tốn băng thông */
const bk=()=>sb.storage.from('library'),path=(n,t)=>`${user.id}/${t?'thumb/':''}${n}`;
const cloud={add:async(name,blob)=>{const n=Date.now()+'-'+name;ok(await bk().upload(path(n),blob,{contentType:blob.type}));ok(await bk().upload(path(n,1),await thumb(blob),{contentType:'image/jpeg'}))},
 list:async()=>{const f=ok(await bk().list(user.id,{limit:100,sortBy:{column:'name',order:'desc'}})).filter(x=>x.id);if(!f.length)return[];const u=ok(await bk().createSignedUrls(f.map(x=>path(x.name,1)),3600));return f.map((x,i)=>({key:x.name,name:x.name,url:u[i].signedUrl}))},
 get:async k=>ok(await bk().download(path(k))),remove:async k=>ok(await bk().remove([path(k),path(k,1)]))};
const lib=()=>user?cloud:local;
async function showLib(){$('libnote').textContent='Đang tải…';$('grid').innerHTML='';try{const items=await lib().list();$('libnote').textContent=(user?'Lưu trên tài khoản. ':'Lưu trên máy này (chưa đăng nhập). ')+(items.length?'':'Chưa có ảnh nào.');
 for(const it of items){const f=document.createElement('figure'),i=new Image();i.src=it.url;i.alt=it.name;f.append(i);
  for(const[n,fn]of[['Tải về',async()=>save(it.name,await lib().get(it.key))],['Xoá',async()=>{if(sureKey!==it.key){sureKey=it.key;return say('Bấm Xoá lần nữa để xác nhận.')}await lib().remove(it.key);say('Đã xoá.');showLib()}]]){const b=document.createElement('button');b.textContent=n;b.onclick=()=>fn().catch(e=>say('Lỗi: '+e.message));f.append(b)}
  $('grid').append(f)}}catch(e){$('libnote').textContent='Không tải được thư viện: '+e.message}}
const _save=save;save=async(n,b)=>{if(toLib&&/\.(jpg|png)$/.test(n)){toLib=false;try{await lib().add(n,b);say('Đã cất vào thư viện.')}catch(e){say('Chưa cất được: '+e.message)}return}
 if(navigator.maxTouchPoints&&navigator.canShare){const f=new File([b],n,{type:b.type});if(navigator.canShare({files:[f]}))try{await navigator.share({files:[f]});return say('Đã lưu/chia sẻ.')}catch(e){if(e.name==='AbortError')return}}
 return _save(n,b)};
$('tolib').onclick=()=>{toLib=true;$('save').onclick()};$('save').addEventListener('click',()=>toLib=false);
/* công thức đồng bộ */
const _store=store,push=o=>sb.from('recipes').upsert({user_id:user.id,data:o,updated_at:new Date().toISOString()}).then(r=>{pushOk=!r.error;if(r.error)say('Chưa đồng bộ được công thức: '+r.error.message)});
/* đã đăng nhập: lưu được lên tài khoản cũng tính là thành công */
let syncQ=Promise.resolve();
store=async o=>{const r=await _store(o);if(user){pushOk=false;syncQ=syncQ.then(()=>push(o)).then(()=>say(pushOk?'Đã đồng bộ công thức.':'Đã lưu trên máy, CHƯA đồng bộ lên tài khoản.')).catch(()=>say('Đã lưu trên máy, CHƯA đồng bộ lên tài khoản.'));if(!r){await syncQ;return pushOk}}return r};
$('accview').insertAdjacentHTML('beforeend','<p>WeColors · Bản 10</p>');
async function session(s){await ready;const u=s&&s.user||null;if((u&&u.id)===(user&&user.id))return;const was=user;user=u;
 $('signin').hidden=!!u;$('signed').hidden=!u;$('who').textContent=u?u.email.split('@')[0]:'';$('accnote').textContent=u?'Đang đăng nhập: '+u.email:'';
 if(!u){if(was&&pushOk)_store({});return list()}
 try{const r=ok(await sb.from('recipes').select('data').maybeSingle()),o=(()=>{try{return localStorage.getItem('mm_owner')}catch(e){return null}})();await store({...(o&&o!==u.id?{}:load()),...(r&&r.data)});try{localStorage.setItem('mm_owner',u.id)}catch(e){}list();say('Đã đăng nhập.')}catch(e){say('Lỗi đồng bộ: '+e.message)}}
const views={edit:'edit',lib:'libview',acc:'accview'};
function go(v){for(const k in views){$(views[k]).hidden=k!==v;$('n_'+k).setAttribute('aria-pressed',k===v)}say('');if(v==='lib')showLib();scrollTo(0,0)}
for(const k in views)$('n_'+k).onclick=()=>go(k);
const auth=(id,fn,done)=>$(id).onclick=async()=>{try{ok(await fn());say(done)}catch(e){say('Lỗi: '+e.message)}};
const cred=()=>({email:$('em').value.trim(),password:$('pw').value}),back=()=>location.origin+location.pathname;
if(sb){auth('in',()=>sb.auth.signInWithPassword(cred()),'Đã đăng nhập.');auth('up',()=>sb.auth.signUp({...cred(),options:{emailRedirectTo:back()}}),'Đã gửi đăng ký. Nếu có yêu cầu xác nhận, hãy mở email.');
 auth('forgot',()=>sb.auth.resetPasswordForEmail($('em').value.trim(),{redirectTo:back()}),'Đã gửi email đặt lại mật khẩu.');auth('chg',()=>sb.auth.updateUser({password:$('np').value}),'Đã đổi mật khẩu.');auth('out',()=>sb.auth.signOut(),'Đã đăng xuất.');
 sb.auth.onAuthStateChange((ev,s)=>setTimeout(()=>{session(s);if(ev==='PASSWORD_RECOVERY'){go('acc');say('Nhập mật khẩu mới rồi bấm Đổi mật khẩu.')}}))}
else{$('signin').hidden=true;$('accnote').textContent='Chưa cấu hình tài khoản. Làm theo README để nối Supabase. Thư viện vẫn lưu được trên máy này.'}
new MutationObserver(()=>$('drop').hidden=!$('v').hidden).observe($('v'),{attributes:true});go('edit');
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
let hideT;new MutationObserver(()=>{clearTimeout(hideT);hideT=setTimeout(()=>$('msg').textContent='',4000)}).observe($('msg'),{childList:true,subtree:true,characterData:true});
