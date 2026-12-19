// The website's connection to its own database. It offers the app the same few services that Claude does, so the rest of the app is unchanged.
(()=>{const URL_='https://jmtbojlxvmkoemfbzmef.supabase.co',KEY='sb_publishable_ImlfHJHIMkestpdQ1E0xrQ_-EJxnwgJ'; // the key is public by design; the database rules do the protecting
const sb=window.__sb||supabase.createClient(URL_,KEY,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
const ready=Promise.race([sb.auth.getSession().then(r=>r.data?.session||null),new Promise(r=>setTimeout(()=>r(null),12000))]).catch(()=>null);
const fail=e=>{throw{code:/^(42501|23514|PGRST30|22)/.test(e.code||'')?'invalid_argument':'unavailable',message:e.message}};
const snap=r=>({id:r?.id,exists:!!r,data:()=>r?.data,metadata:{fromCache:false}});
const split=p=>{const i=p.lastIndexOf('/');return[p.slice(0,i),p.slice(i+1)]};
const doc=p=>{const[coll,id]=split(p);return{id,get:async()=>{const{data,error}=await sb.from('docs').select('id,data').eq('coll',coll).eq('id',id).maybeSingle();if(error)fail(error);return snap(data)},
 set:async d=>{const{error}=coll==='libcount'?await sb.rpc('count_download',{resource:id}):await sb.from('docs').upsert({coll,id,data:d,updated_at:new Date().toISOString()},{onConflict:'coll,id'});if(error)fail(error)},
 delete:async()=>{const{error}=await sb.from('docs').delete().eq('coll',coll).eq('id',id);if(error)fail(error)}}};
const collection=(coll,w)=>({where:(k,o,v)=>collection(coll,[k,v]),get:async()=>{const docs=[];for(;;){let q=sb.from('docs').select('id,data').eq('coll',coll);if(w)q=q.eq('data->>'+w[0],String(w[1]));const{data,error}=await q.order('id').range(docs.length,docs.length+499);if(error)fail(error);docs.push(...data.map(snap));if(data.length<500)break}return{docs,size:docs.length,empty:!docs.length}}});
let role;const myRole=()=>role||=(async()=>{if(!await ready)return null;const{data}=await sb.rpc('my_role');return data||null})().catch(()=>null);
const user={id:async()=>(await ready)?.user?.id||null,canEdit:async()=>['editor','admin','owner'].includes(await myRole()),isOwner:async()=>await myRole()==='owner',can:async()=>!!await myRole()};
const bucket=()=>sb.storage.from('files');
const assets={upload:async(f,{type}={})=>{const t=type||f.type||'application/octet-stream',id=crypto.randomUUID().replace(/-/g,'');const{error}=await bucket().upload(id,f,{contentType:t,cacheControl:'31536000'});if(error)throw{code:/mime|type/i.test(error.message)?'unsupported_type':/size|large|exceed/i.test(error.message)?'too_large':'unavailable',message:/mime|type/i.test(error.message)?'This kind of file cannot be stored here.':error.message};return{id,size:f.size,content_type:t,contentType:t}},list:async()=>{const{data}=await bucket().list('',{limit:1000});return{assets:data||[],usage:null}},delete:async id=>{await bucket().remove([id])}};
const downloads={save:async({filename,data})=>{const a=document.createElement('a'),u=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}};
window.TLW={sb,ready,url:URL_,key:KEY,home:location.origin+location.pathname,role:myRole};
window.claude={use:async n=>n==='db'?{doc,collection}:n==='user'?user:n==='downloads'?downloads:n==='assets'?(await user.canEdit()?assets:null):null};
})();
