// Personal data. Stays on this device, except the diary, which cloud.js also saves to the person's own account. Key 'tlw1' in localStorage (a quick copy) and IndexedDB 'tlw' (the main copy).
// Keep the shape stable: people's saved notes depend on it. Add fields, never rename them.
const ARR=['marks','cols','paths','hist','prayer','lib','chains','folders','qs','gath','sav','disc'],MAP=['notes','hl','prog','set','at','chap','jsync','jgone'];
export const blank=()=>({v:1,marks:[],notes:{},hl:{},cols:[],paths:[],hist:[],prayer:[],lib:[],chains:[],folders:[],qs:[],gath:[],sav:[],disc:[],prog:{},at:{},chap:{},jsync:{},jgone:{},set:{tr:'WEB',fs:19,lh:1.65,rw:40,mode:'auto',red:true,only:false}});
const idOf=x=>JSON.stringify(x?.id??x),hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
const when=x=>x?.up||x?.at||0,body=x=>{const{up,at,...r}=x;return JSON.stringify(r)};
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
// Joins two libraries. Nothing is lost: the newer copy of an item wins, and the older wording is kept beside it.
export function merge(a,b){const o=blank();for(const s of[a,b]){if(!obj(s))continue;
 for(const k of ARR)if(Array.isArray(s[k])){const at=new Map(o[k].map((x,i)=>[idOf(x),i]));for(const x of s[k]){if(x==null)continue;const i=at.get(idOf(x));if(i===undefined){at.set(idOf(x),o[k].push(x)-1);continue}
  const y=o[k][i];if(!obj(x)||body(x)===body(y))continue;
  if(k==='cols')o[k][i]={...y,v:[...new Set([...(y.v||[]),...(x.v||[])])]};else if(k==='folders')o[k][i]={...y,items:[...new Set([...(y.items||[]),...(x.items||[])])]};
  else if(k==='hist'||k==='paths'||k==='disc')o[k][i]=when(x)>when(y)?x:y;
  else{const[n,old]=when(x)>when(y)?[x,y]:[y,x];o[k][i]=n;const c={...old,id:old.id+'-'+hash(body(old)),...(old.t&&k!=='prayer'?{t:old.t+' (earlier copy)'}:{})};if(!at.has(idOf(c)))at.set(idOf(c),o[k].push(c)-1)}}}
 if(obj(s.notes))for(const[k,x]of Object.entries(s.notes)){const y=o.notes[k];if(!obj(x)||typeof x.t!=='string')continue;if(!y||y.t===x.t){o.notes[k]=x;continue}const[n,old]=(x.at||0)>(y.at||0)?[x,y]:[y,x];o.notes[k]=n.t.includes(old.t)?n:{...n,t:n.t+'\n\nEarlier note: '+old.t}}
 if(obj(s.chap))for(const[k,x]of Object.entries(s.chap))if(Array.isArray(x))o.chap[k]=[...new Set([...(o.chap[k]||[]),...x])].sort((p,q)=>p-q);
 for(const k of['hl','prog','set','jsync','jgone'])if(obj(s[k]))Object.assign(o[k],s[k]);
 if(obj(s.at))for(const[k,x]of Object.entries(s.at))if(!o.at[k]||(x.at||0)>(o.at[k].at||0))o.at[k]=x}
 o.hist=o.hist.sort((x,y)=>(y.at||0)-(x.at||0)).slice(0,40);return o}
const req=r=>new Promise((y,n)=>{r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)});
export class Store{
 constructor(ls,idb){this.ls=ls;this.idb=idb;this.ok=true;let d=null;try{d=JSON.parse(ls.getItem('tlw1'))}catch{this.ok=!!ls}this.t=d?.saved||0;this.had=!!d;this.d=merge(null,d)}
 put(d){const s=this.d.set;for(const k in s)delete s[k];Object.assign(s,d.set);for(const k of[...ARR,...MAP])if(k!=='set')this.d[k]=d[k]}
 // Opens IndexedDB and takes whichever copy was saved last. The other copy is only replaced after that.
 async open(){try{const r=this.idb.open('tlw',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');this.db=await Promise.race([req(r),new Promise((_,n)=>setTimeout(()=>n(Error('slow')),3000))]);
   const x=await req(this.db.transaction('kv').objectStore('kv').get('lib'));
   if(x&&(!this.had||(x.saved||0)>this.t)){this.put(merge(null,x));this.t=x.saved||0;this.had=true;try{this.ls.setItem('tlw1',JSON.stringify({...this.d,saved:this.t}))}catch{}}
   await this.flush();this.ok=true}catch{this.db=null}return!!this.db}
 async flush(){clearTimeout(this.w);this.w=0;if(!this.db)return false;try{const t=this.db.transaction('kv','readwrite');t.objectStore('kv').put({...structuredClone(this.d),saved:this.t},'lib');await new Promise((y,n)=>{t.oncomplete=y;t.onerror=t.onabort=()=>n(t.error)});return true}catch{return false}}
 save(){this.t=Date.now();let a=false;try{this.ls.setItem('tlw1',JSON.stringify({...this.d,saved:this.t}));a=true}catch{}if(this.db&&!this.w)this.w=setTimeout(()=>this.flush(),250);this.ok=a||!!this.db;this.onsave?.();return this.ok}
 async wipe(){const b=blank();b.set={...b.set,tr:this.d.set.tr,fs:this.d.set.fs,lh:this.d.set.lh,rw:this.d.set.rw,mode:this.d.set.mode,red:this.d.set.red};this.put(b);this.save();await this.flush()}
 mark(k){const i=this.d.marks.indexOf(k);i<0?this.d.marks.push(k):this.d.marks.splice(i,1);this.save();return i<0}
 note(k,t){if(t.trim())this.d.notes[k]={t,at:Date.now()};else delete this.d.notes[k];return this.save()}
 highlight(k,c){if(this.d.hl[k]===c)delete this.d.hl[k];else this.d.hl[k]=c;this.save()}
 visit(h,t){if(this.d.set.nohist)return;this.d.hist=[{id:h,t,at:Date.now()},...this.d.hist.filter(x=>x.id!==h)].slice(0,40);this.save()}
 export(){const{jsync,jgone,...d}=this.d,{jwho,jcur,...set}=d.set;return JSON.stringify({app:'The Living Word',...d,set},null,1)}
 import(txt){const x=JSON.parse(txt);if(!x||x.app!=='The Living Word')throw new Error('This is not a Living Word backup.');delete x.jsync;delete x.jgone;if(x.set){delete x.set.jwho;delete x.set.jcur}this.put(merge(this.d,x));return this.save()}
}
