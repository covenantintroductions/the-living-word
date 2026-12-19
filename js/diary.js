// Saves the diary to the signed-in person's own private space, as well as to this device.
// Path data/users/<their id>/journal/entries/<entry>: the app's storage lets nobody else open it, editors and the owner included.
// The device copy always comes first. If there is no sign-in, or no right to save, the diary simply stays on the device.
import{app}from'./app.js';import{use}from'./files.js';
let col=null,me=null,mode='check',busy=false,again=false,timer=0;
const D=()=>app.st.d,stamp=p=>p.up||p.at||0,ours=p=>!p.local&&!p.hold&&/^[\w.-]{1,150}$/.test(p.id);
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
export const held=()=>mode==='ok'||mode==='wait'?D().prayer.filter(p=>p.hold&&!p.local).length:0;
const waiting=()=>D().prayer.some(p=>ours(p)&&D().jsync[p.id]!==stamp(p))||Object.keys(D().jgone).length>0;
export const status=()=>mode==='ok'?(waiting()?'Saving to your account…':'Saved privately to your account and on this device.'):mode==='wait'?'Saved on this device. Your account could not be reached, so it will be sent when the connection returns.':mode==='other'?'Saved on this device only. The diary here belongs to a different account, so the two are kept apart.':mode==='check'?'Saved on this device. Checking for your account…':'Saved on this device only, because you are not signed in or cannot save here. Keep a backup.';
const tell=m=>{if(m)mode=m;const e=document.getElementById('dst');if(e)e.textContent=status();const h=document.getElementById('dhold');if(h)h.innerHTML=holdBox()};
export const holdBox=()=>{const n=held();return n?`<p>${n===1?'One earlier entry is':n+' earlier entries are'} only on this device.</p><button class="btn" data-a="jheld">Save ${n===1?'it':'them'} to my account too</button>`:''};
function take(docs){const d=D();let ch=false;for(const s of docs){const r=s.data(),id=s.id,i=d.prayer.findIndex(p=>p.id===id),p=d.prayer[i];if(!r||typeof r.up!=='number')continue;
  if(r.gone){if(p&&ours(p)&&stamp(p)<=r.up){d.prayer.splice(i,1);ch=true}if(!p||stamp(p)<=r.up)delete d.jsync[id];delete d.jgone[id];continue}
  if(d.jgone[id]||typeof r.t!=='string'||p?.local)continue;
  if(!p){d.prayer.push({id,t:r.t,at:r.at||r.up,up:r.up});d.jsync[id]=r.up;ch=true;continue}
  delete p.hold;const mine=stamp(p),known=d.jsync[id];if(mine===r.up){d.jsync[id]=r.up;continue}
  if(known===r.up)continue;
  if(known!==mine&&p.t!==r.t){const old=mine<r.up?{t:p.t,up:mine}:{t:r.t,up:r.up},nid=id+'-'+hash(old.t);if(!d.prayer.some(x=>x.id===nid))d.prayer.push({id:nid,t:old.t+'\n\n(An earlier copy of this entry, kept so nothing is lost.)',at:p.at,up:old.up})}
  if(mine<r.up){p.t=r.t;p.up=r.up}d.jsync[id]=r.up;ch=true}
 if(ch)d.prayer.sort((a,b)=>b.at-a.at);app.st.save();if(ch)app.diaryPaint?.();push()}
async function push(){if(!col||mode==='other'||mode==='device')return;if(busy){again=true;return}busy=true;clearTimeout(timer);const d=D();try{
  for(const[id,at]of Object.entries(d.jgone)){await col.doc(id).set({gone:true,up:at});if(d.jgone[id]===at){delete d.jgone[id];delete d.jsync[id]}app.st.save()}
  for(const p of[...d.prayer])if(ours(p)&&d.jsync[p.id]!==stamp(p)){const up=stamp(p);tell();await col.doc(p.id).set({t:p.t,at:p.at,up});d.jsync[p.id]=up;app.st.save()}
  tell('ok')}catch(e){if(/invalid_argument|not_granted|capability|revoked/.test(e?.code||''))tell('device');else{tell('wait');timer=setTimeout(push,30000)}}
 busy=false;if(again){again=false;push()}}
export const kick=()=>{tell();push()};
// Called when an entry is deleted, or changed to stay on this device only.
export const forget=id=>{const d=D();if(id in d.jsync){d.jgone[id]=Date.now();delete d.jsync[id]}kick()};
export const release=()=>{for(const p of D().prayer)delete p.hold;app.st.save();kick()};
// "Delete my data": empties the account copy first. Throws if it cannot be reached.
export async function erase(){if(!col||mode==='device'||mode==='other')return false;const l=(await col.get()).docs;const at=Date.now();for(const s of l)if(!s.data().gone)await col.doc(s.id).set({gone:true,up:at});return l.length>0}
export const restart=()=>{if(me){D().set.jwho=me;app.st.save();tell()}};
export async function start(){const[u,db]=await Promise.all([use('user',60000),use('db',60000)]);try{me=u&&db?await u.id():null}catch{me=null}if(!me){tell('device');return}
 const d=D();if(d.set.jwho&&d.set.jwho!==me){tell('other');return}
 if(!d.set.jwho){for(const p of d.prayer)if(!p.local)p.hold=true;d.set.jwho=me;app.st.save()}
 col=db.doc(`data/users/${me}/journal`).collection('entries');tell('wait');
 col.onSnapshot(s=>{if(s.metadata?.fromCache)return;if(mode!=='device')tell('ok');take(s.docs.filter(x=>x.exists!==false))},()=>tell('wait'));
 addEventListener('online',()=>push());document.addEventListener('visibilitychange',()=>{if(!document.hidden)push()})}
