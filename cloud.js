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
 if(ios&&navigator.canShare){const f=new File([b],n,{type:b.type});if(navigator.canShare({files:[f]}))try{await navigator.share({files:[f]});return say('Đã xong.')}catch(e){if(e.name==='AbortError')return;
  /* xử lý lâu thì iPhone đòi một lần chạm mới: hiện nút lưu */return askSave(f)}}
 return _save(n,b)};
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function askSave(f){$('svs')?.remove();document.body.insertAdjacentHTML('beforeend',`<div id="svs" style="position:fixed;inset:0;z-index:1100;background:#000c;display:flex;align-items:flex-end"><div style="width:100%;background:#120d06;border-radius:22px 22px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px;color:#f6ead0;text-align:center"><b>${f.type.startsWith('video')?'Video':'Ảnh'} đã sẵn sàng · ${(f.size/1048576).toFixed(1)} MB</b><button id="svgo" class="go" style="min-height:52px">Lưu vào máy</button><small>Chọn “${f.type.startsWith('video')?'Lưu video':'Lưu hình ảnh'}” để vào mục Ảnh</small><button id="svx" style="min-height:44px">Đóng</button></div></div>`);
 $('svx').onclick=()=>$('svs').remove();$('svgo').onclick=()=>navigator.share({files:[f]}).then(()=>$('svs')?.remove()).catch(e=>{if(e.name!=='AbortError'){_save(f.name,f);$('svs')?.remove()}})}
$('tolib').onclick=()=>{toLib=true;$('save').onclick()};$('save').addEventListener('click',()=>toLib=false);
/* công thức đồng bộ: mỗi công thức một dòng, xoá được ghi nhận (data=null) */
const _store=store,J=(k,v)=>{try{if(v!==undefined)localStorage.setItem(k,JSON.stringify(v));return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const owner=()=>{try{return localStorage.getItem('mm_owner')}catch(e){return null}};
let pend=J('wc_pend')||{},ver=J('wc_ver')||{},syncQ=Promise.resolve();
const keep=()=>{J('wc_pend',pend);J('wc_ver',ver)},tb=()=>sb.from('recipe_items');
const many=async(a,fn)=>{for(let i=0;i<a.length;i+=8)await fn(a.slice(i,i+8))};
async function pushPend(){const uid=user.id;await many(Object.keys(pend),async part=>{const mark=part.map(n=>pend[n]),mem_=load();
 const r=ok(await tb().upsert(part.map(n=>({user_id:uid,name:n,data:mem_[n]??null}))).select('name,updated_at'));
 for(const x of r)ver[x.name]=x.updated_at;part.forEach((n,i)=>{if(pend[n]===mark[i])delete pend[n]});keep()})}
async function sync(){if(!user)return;await pushPend();
 const rows=ok(await tb().select('name,updated_at,gone')),seen={},need=[],del=[],got=[],have=load();
 for(const r of rows){seen[r.name]=1;if(pend[r.name])continue;if(r.gone){del.push(r.name);ver[r.name]=r.updated_at}else if(!have[r.name]||ver[r.name]!==r.updated_at)need.push(r.name)}
 await many(need,async part=>got.push(...ok(await tb().select('name,data,updated_at').in('name',part))));
 /* gộp vào bản MỚI NHẤT trên máy, để không đè công thức vừa lưu trong lúc đang tải */
 const m=load();for(const n of del)if(!pend[n])delete m[n];for(const x of got)if(!pend[x.name]&&x.data){m[x.name]=x.data;ver[x.name]=x.updated_at}
 await _store(m);for(const n in m)if(!seen[n])pend[n]=Date.now();keep();await pushPend();list()}
const queueSync=done=>syncQ=syncQ.then(sync).then(()=>{pushOk=!Object.keys(pend).length;if(done)say(done)}).catch(e=>{pushOk=false;say('Đã lưu trên máy, CHƯA đồng bộ lên tài khoản.')});
/* đã đăng nhập: lưu được lên tài khoản cũng tính là thành công */
store=async o=>{const before=load();if(owner()){for(const n of new Set([...Object.keys(before),...Object.keys(o)]))if(before[n]!==o[n])pend[n]=Date.now()+Math.random();keep()}
 const r=await _store(o);if(user){const p=queueSync('Đã đồng bộ công thức.');if(!r){await p;return pushOk}}return r};
addEventListener('online',()=>user&&queueSync());
$('accview').insertAdjacentHTML('beforeend','<p>WeColors · Bản 17</p>');
async function session(s){await ready;const u=s&&s.user||null;if((u&&u.id)===(user&&user.id))return;const was=user;user=u;
 $('signin').hidden=!!u;$('signed').hidden=!u;$('who').textContent=u?u.email.split('@')[0]:'';$('accnote').textContent=u?'Đang đăng nhập: '+u.email:'';
 if(!u){if(was&&!Object.keys(pend).length){await _store({});ver={};keep()}return list()}
 try{const o=owner();if(o&&o!==u.id){await _store({});pend={};ver={};keep()}try{localStorage.setItem('mm_owner',u.id)}catch(e){}await queueSync('Đã đăng nhập.')}catch(e){say('Lỗi đồng bộ: '+e.message)}}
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
