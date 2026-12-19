// The admin pass in front of both desks. Only a salted, slow hash is stored, in the admin-only part of the app's storage.
// It is a second door: the first is the app's own sharing rules, which already refuse writes from anyone who is not an editor.
import{app}from'./app.js';import{use}from'./files.js';
const PATH='librev/admin/lock/pass',N=310000;let unlocked=false,want=null,tries=0;
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const hash=async(p,salt,n)=>hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:n},await crypto.subtle.importKey('raw',new TextEncoder().encode(p.normalize('NFKC')),'PBKDF2',false,['deriveBits']),256));
const doc=async()=>{const db=await use('db');if(!db)throw Error('no storage');return db.doc(PATH)};
const inp=(id,t,ac)=>`<label>${t}<input id="${id}" type="password" autocomplete="${ac}" autocapitalize="off" autocorrect="off" spellcheck="false" required minlength="8"></label>`;
const form=(a,t,f,b)=>`<form data-a="${a}" style="display:grid;gap:14px;max-width:24rem;padding:8px 0 26px"><h2>${t}</h2>${f}<p class="err" id="gerr" role="alert"></p><div><button class="btn pri">${b}</button></div></form>`;
// Calls then() once the pass has been given in this visit. box is where the question is shown.
export async function gate(box,then){if(unlocked){then();bar(box);return}want={box,then};let s;try{s=await(await doc()).get()}catch{box.innerHTML='<p class="none">The admin pass could not be checked just now. Close this page and open it again.</p>';return}
 if(!box.isConnected)return;box.innerHTML=s.exists?form('gatein','Admin pass',inp('gp','Enter the pass to open the desk','current-password'),'Open'):form('gateset','Choose an admin pass',inp('gn','New pass, 8 characters or more','new-password'),'Save and open');box.querySelector('input').focus({preventScroll:true})}
function bar(box){if(box.nextElementSibling?.classList.contains('gbar'))return;box.insertAdjacentHTML('afterend',`<section class="s gbar"><h2>Admin pass</h2><div id="gch"><div class="row"><button class="btn" data-a="gatelock">Lock the desks</button><button class="btn" data-a="gatechange">Change the pass</button></div></div></section>`)}
const say=t=>{const e=document.getElementById('gerr');if(e)e.textContent=t},val=i=>document.getElementById(i).value;
const enter=()=>{unlocked=true;tries=0;const w=want;want=null;if(w?.box.isConnected){w.then();bar(w.box)}};
const put=async p=>{const salt=hex(crypto.getRandomValues(new Uint8Array(16)));await(await doc()).set({salt,n:N,h:await hash(p,salt,N)})};
const right=async p=>{const s=await(await doc()).get();if(!s.exists)return false;const d=s.data();return await hash(p,d.salt,d.n)===d.h};
const busy=async(f,run)=>{const b=f.querySelector('.pri');if(b.disabled)return;b.disabled=true;say('');try{await run()}catch{say('That could not be reached just now. Try again.')}b.disabled=false};
export const forms={gatein:f=>busy(f,async()=>{if(await right(val('gp')))return enter();await new Promise(r=>setTimeout(r,Math.min(30000,500*2**tries++)));say('That is not the admin pass.');const i=document.getElementById('gp');if(i){i.value='';i.focus()}}),
 gateset:f=>busy(f,async()=>{await put(val('gn'));enter()}),
 gatenew:f=>busy(f,async()=>{if(!await right(val('go'))){say('The current pass is not right.');return}await put(val('gn'));app.toast('Admin pass changed');app.route(true)})};
export const acts={gatelock:()=>{unlocked=false;app.route(true);app.toast('Locked')},gatechange:()=>{document.getElementById('gch').innerHTML=form('gatenew','Change the pass',inp('go','Current pass','current-password')+inp('gn','New pass, 8 characters or more','new-password'),'Change')}};
