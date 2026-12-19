// "As It Is Written": leads each New Testament quotation to its Old Testament verse, and back again.
import{app}from'./app.js';import{quotes,KINDS}from'../content/quotes.js';
let L,at,src,marks,back;const esc=s=>app.esc(s),C=()=>app.C;
function prep(){if(L)return;at=new Map;src=new Map;marks=new Map;back=new Map;const put=(m,k,v)=>m.has(k)?m.get(k).push(v):m.set(k,[v]);
 L=quotes.map(q=>({...q,a:app.R(q.nt)[0],o:app.R(q.ot)}));
 for(const q of L){for(let i=q.a.from;i<=q.a.to;i++)put(at,i,q);put(marks,q.a.to,q);for(const r of q.o){for(let i=r.from;i<=r.to;i++)if(!(src.get(i)||[]).includes(q))put(src,i,q);if('qf'.includes(q.k))put(back,r.to,q)}}}
const go=(r,t)=>`<a href="${app.rl(r)}">${esc(t||r.label)}</a>`;
// small links set after the verse in the reader
export function after(i){prep();let h='';
 for(const q of marks.get(i)||[])h+=`<span class="ct" role="note"><span class="vh">${KINDS[q.k][0]}: </span>${q.k==='u'?'compare ':'pr'.includes(q.k)?'see ':''}${q.o.slice(0,3).map(r=>go(r)).join(', ')}${q.o.length>3?` <a href="#sources-${q.i}">+${q.o.length-3} more</a>`:''}</span> `;
 const b=[...new Set(back.get(i)||[])];if(b.length)h+=`<span class="ct" role="note">quoted in ${b.slice(0,2).map(q=>go(q.a)).join(', ')}${b.length>2?` <a href="${app.rl(app.mk(i))}" data-a="citeall" data-v="${i}">+${b.length-2} more</a>`:''}</span> `;return h}
const card=(q,list,n)=>`<div class="cn"><p class="eb" style="margin-bottom:8px">${esc(KINDS[q.k][0])}</p>${list.map(r=>app.psg(r,n)).join('')}${q.n?`<p class="cm">${esc(q.n)}</p>`:''}</div>`;
// top of the verse panel
export function panel(id){prep();const a=at.get(id)||[],s=src.get(id)||[];return(a.length?`<p class="eb" style="margin:8px 0">Where it is written</p>${a.map(q=>card(q,q.o,4)).join('')}`:'')+(s.length?`<p class="eb" style="margin:16px 0 8px">Taken up in the New Testament</p>${s.map(q=>`<div class="cn"><a class="r" href="${app.rl(q.a)}">${esc(q.a.label)}</a> <span class="t">${esc(KINDS[q.k][0].toLowerCase())} this</span><p class="cm" style="display:block!important">${esc(app.clip(app.WEB.text(q.a.from),150))}</p></div>`).join('')}`:'')}
const pair=q=>`<div class="pair" id="q${q.i}"><div><div class="eb">${esc(KINDS[q.k][0])}</div>${app.psg(q.a,8)}</div><div><div class="eb">Where it is written</div>${q.o.map(r=>app.psg(r,6)).join('')}</div>${q.n?`<div class="mid"><p class="cm">${esc(q.n)}</p></div>`:''}</div>`;
export function view(arg){prep();const B=C().BOOKS,bk=B.findIndex(b=>b.code.toLowerCase()===arg),n=+arg;
 if(n&&L[n-1]){const q=L[n-1];return`<div class="wrap">${app.head(q.a.label,'','As It Is Written')}${pair(q)}<p style="margin-top:24px"><a class="btn" href="#sources-${B[q.a.b].code.toLowerCase()}">All of ${esc(B[q.a.b].name)}</a></p></div>`}
 if(bk>=0){const l=L.filter(q=>q.a.b===bk);return`<div class="wrap">${app.head('As it is written in '+B[bk].name,'Each passage beside the place it comes from.','As It Is Written')}<div class="row" style="margin-bottom:24px"><a class="btn" href="#sources">All books</a></div>${l.map(pair).join('')}</div>`}
 const bs=[...new Set(L.map(q=>q.a.b))].sort((a,b)=>a-b),ct=k=>L.filter(q=>q.k===k).length;
 return`<div class="wrap">${app.head('As It Is Written','Where the New Testament speaks from the Law, the Prophets and the Psalms, and where to read it.')}<div>${app.R('Luke 24:44; Acts 17:11').map(r=>app.psg(r)).join('')}</div>
 <section class="s"><h2>Choose a book</h2>${app.idx(bs.map(b=>['sources-'+B[b].code.toLowerCase(),B[b].name,L.filter(q=>q.a.b===b).length+' passages','scroll']))}</section>
 <section class="s"><h2>In the Bible itself</h2><p>Open any chapter. Where a writer speaks from the Scriptures, the verse he used is linked right after it. Tap the link to go there. In the Old Testament, the links lead you forward to where it is quoted.</p></section>
 <section class="s"><h2>What the labels mean</h2>${Object.entries(KINDS).map(([k,v])=>`<div class="cn"><strong>${esc(v[0])}</strong> <span class="t">${ct(k)} passages</span><p>${esc(v[1])}</p></div>`).join('')}<p class="cm">The wording is not always the same in both places. The apostles often follow the old Greek translation of the Hebrew Scriptures, and sometimes they give the sense rather than every word. Read both and compare.</p></section></div>`}
