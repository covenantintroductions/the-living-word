// The website's account sync. Every saved item is its own row, so two devices can change different things without overwriting each other.
// The device copy always comes first. d.jsync remembers, for each item, what was last agreed with the account: [hash, time].
import{app}from'./app.js';import{merge}from'./store.js';
const LISTS=['prayer','chains','folders','qs','gath','cols','disc','sav'],PLAIN=['marks','lib'],MAPS=['notes','hl','prog','at','chap'];
const D=()=>app.st.d,hash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=(a*33^c)>>>0;b=(b*31^c)>>>0}return a.toString(36)+b.toString(36)};
const canon=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a<b?-1:1)):x),H=v=>hash(canon(v));
let me=null,mode='check',timer=0,busy=false,again=false,quiet=false,big=0;
// The library as a flat list of items
function flat(d){const m=new Map();for(const k of LISTS)for(const x of d[k]||[])if(x&&!x.local){if(!x.id)x.id='k'+H(x);const{hold,...y}=x;m.set(k+'/'+x.id,y)}for(const k of PLAIN)for(const x of d[k]||[])m.set(k+'/'+x,1);for(const p of d.paths||[])m.set('paths/'+H(p),p);
 for(const k of MAPS)for(const[i,x]of Object.entries(d[k]||{}))if(!i.startsWith('draft:'))m.set(k+'/'+i,x);const{last,lastv}=d.set;if(last&&!d.set.nohist)m.set('set/place',{last,lastv});return m}
const cut=key=>{const i=key.indexOf('/');return[key.slice(0,i),key.slice(i+1)]};
function put(d,key,v){const[k,id]=cut(key);if(k==='set'){if(v&&!d.set.nohist)Object.assign(d.set,v);return}if(MAPS.includes(k)){if(v==null)delete d[k][id];else d[k][id]=v;return}if(PLAIN.includes(k)){const i=d[k].indexOf(id);if(v==null){if(i>=0)d[k].splice(i,1)}else if(i<0)d[k].push(id);return}
 if(k==='paths'){const i=d.paths.findIndex(p=>H(p)===id);if(v==null){if(i>=0)d.paths.splice(i,1)}else if(i<0)d.paths.push(v);return}
 const i=d[k].findIndex(x=>x.id===id);if(v==null){if(i>=0)d[k].splice(i,1)}else if(i>=0)d[k][i]=v;else d[k].push(v)}
const part=(key,v)=>{const[k,id]=cut(key);return MAPS.includes(k)?{[k]:{[id]:v}}:{[k]:[PLAIN.includes(k)?id:v]}};
// Both sides changed: keep the newer, and keep the older wording beside it.
function both(d,key,a,b){const[k,id]=cut(key);if(k==='set'||PLAIN.includes(k)||k==='paths')return;const r=merge(part(key,a),part(key,b));if(MAPS.includes(k))d[k][id]=r[k][id];else for(const x of r[k])put(d,k+'/'+x.id,x)}
export const status=()=>({ok:pending()?'Saving to your account…':'Saved to your private account and on this device.'+(big?' One very long item is only on this device.':''),wait:'Saved on this device. Your account could not be reached, so it will be sent when the connection returns.',ask:'Saved on this device. Choose below whether to add it to your account.',other:'Saved on this device only. It holds a study from a different account.',check:'Saved on this device.',device:'Saved on this device only. Sign in to keep it in your account too.'})[mode];
const pending=()=>{const j=D().jsync,f=flat(D());for(const[k,v]of f)if(j[k]?.[0]!==H(v))return true;for(const k in j)if(!f.has(k))return true;return false};
export const holdBox=()=>mode==='ask'?'<p>This device already holds a study from before you signed in.</p><div class="row" style="margin-top:8px"><button class="btn pri" data-a="jheld">Add it to my account</button></div>':mode==='other'?'<p>To use your own study here, the one on this device has to be cleared first.</p><div class="row" style="margin-top:8px"><button class="btn" data-a="jswap">Clear it and open mine</button></div>':'';
const tell=m=>{if(m)mode=m;document.querySelectorAll('#dst,.jst').forEach(e=>e.textContent=status());document.querySelectorAll('#dhold,.jhold').forEach(e=>e.innerHTML=holdBox())};
const save=()=>{quiet=true;app.st.save();quiet=false};
function show(){const a=document.activeElement,h=location.hash;if(/^#(mine|my|chain|plan)/.test(h)&&!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))&&!document.querySelector('#dlg[open]')){const y=scrollY;app.route(true).then(()=>scrollTo(0,y))}else app.diaryPaint?.()}
const T=()=>window.TLW.sb.from('study_items');
async function pull(){const d=D();let cur=d.set.jcur||'1970-01-01T00:00:00Z',n=0,ch=false;for(;;){const from=new Date(new Date(cur).getTime()-(n?0:5000)).toISOString();const{data,error}=await T().select('kind,item_id,data,deleted,edited_at,synced_at').gte('synced_at',from).order('synced_at').order('kind').order('item_id').range(n,n+499);if(error)throw error;if(!data.length)break;
  const f=flat(d);for(const r of data){const key=r.kind+'/'+r.item_id,loc=f.get(key),s=d.jsync[key],lh=loc===undefined?null:H(loc),rv=r.deleted?null:r.data,rh=rv===null?null:H(rv),up=+r.edited_at;
   if(lh===rh){if(rh)d.jsync[key]=[rh,up];else delete d.jsync[key];continue}
   if(s&&up===s[1])continue;const changed=s?lh!==s[0]:lh!==null;
   if(!changed||lh===null){if(rv===null&&!s)continue;put(d,key,rv);if(rh)d.jsync[key]=[rh,up];else delete d.jsync[key];ch=true}
   else if(rv===null)d.jsync[key]=['',up];else{both(d,key,loc,rv);d.jsync[key]=[rh,up];ch=true}}
  n+=data.length;d.jgone.top=data.at(-1).synced_at;if(data.length<500)break}
 if(d.jgone.top){d.set.jcur=d.jgone.top;delete d.jgone.top}if(ch)d.prayer.sort((a,b)=>b.at-a.at);save();return ch}
async function push(){const d=D(),f=flat(d),rows=[];big=0;const add=(key,v)=>{const[kind,item_id]=cut(key),up=Math.max(Date.now(),(d.jsync[key]?.[1]||0)+1);if(item_id.length>300||canon(v).length>240000){big++;return}rows.push({key,h:v===null?null:H(v),r:{user_id:me,kind,item_id,data:v,deleted:v===null,edited_at:up}})};
 for(const[key,v]of f)if(d.jsync[key]?.[0]!==H(v))add(key,v);for(const key in d.jsync)if(!f.has(key))add(key,null);
 for(let i=0;i<rows.length;i+=200){const b=rows.slice(i,i+200),{error}=await T().upsert(b.map(x=>x.r),{onConflict:'user_id,kind,item_id'});if(error)throw error;for(const x of b)if(x.h)d.jsync[x.key]=[x.h,x.r.edited_at];else delete d.jsync[x.key];save()}}
export async function sync(){if(!me||!['ok','wait'].includes(mode))return;if(busy){again=true;return}busy=true;clearTimeout(timer);try{const c=await pull();tell();await push();tell('ok');if(c)show()}catch(e){console.warn('sync',e?.message||e);tell('wait');timer=setTimeout(sync,30000)}busy=false;if(again){again=false;later(300)}}
const later=t=>{clearTimeout(timer);timer=setTimeout(sync,t)};
export const kick=()=>{tell();if(me&&['ok','wait'].includes(mode))later(400)},forget=kick;
export const release=()=>{const d=D();for(const p of d.prayer)delete p.hold;d.set.jwho=me;delete d.set.jcur;d.jsync={};mode='wait';save();tell();sync()};
export async function erase(){if(!me||!['ok','wait'].includes(mode))return false;const{error}=await T().update({data:null,deleted:true,edited_at:Date.now()+1000}).eq('user_id',me);if(error)throw error;return true}
export const restart=()=>{if(me){D().set.jwho=me;save();mode='wait';sync()}};
export const now=()=>mode;
export async function start(){const s=await window.TLW.ready;me=s?.user?.id||null;if(!me){tell('device');return}const d=D();addEventListener('online',sync);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});setInterval(()=>{if(!document.hidden)sync()},60000);app.st.onsave=()=>{if(!quiet&&['ok','wait'].includes(mode))later(1500)};
 if(d.set.jwho&&d.set.jwho!==me){tell('other');return}if(!d.set.jwho){const f=flat(d);f.delete('set/place');if(f.size){tell('ask');return}d.set.jwho=me}
 mode='wait';tell();await sync()}
