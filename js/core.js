// Pure logic: books, reference parsing, verse access, search, witness grouping. No DOM, so tests can import it.
const B=`GEN|Genesis|Gen|50
EXO|Exodus|Ex Exod Exo|40
LEV|Leviticus|Lev|27
NUM|Numbers|Num|36
DEU|Deuteronomy|Deut Deu Dt|34
JOS|Joshua|Josh Jos|24
JDG|Judges|Judg Jdg|21
RUT|Ruth|Rut|4
1SA|1 Samuel|1Sam 1Sa|31
2SA|2 Samuel|2Sam 2Sa|24
1KI|1 Kings|1Kgs 1Ki 1Kin|22
2KI|2 Kings|2Kgs 2Ki 2Kin|25
1CH|1 Chronicles|1Chr 1Chron 1Ch|29
2CH|2 Chronicles|2Chr 2Chron 2Ch|36
EZR|Ezra|Ezr|10
NEH|Nehemiah|Neh|13
EST|Esther|Esth Est|10
JOB|Job|Jb|42
PSA|Psalms|Ps Psalm Psa Pss|150
PRO|Proverbs|Prov Pro Pr|31
ECC|Ecclesiastes|Eccl Ecc|12
SNG|Song of Solomon|Song SongofSongs Sng SOS|8
ISA|Isaiah|Isa Is|66
JER|Jeremiah|Jer|52
LAM|Lamentations|Lam|5
EZK|Ezekiel|Ezek Eze Ezk|48
DAN|Daniel|Dan|12
HOS|Hosea|Hos|14
JOL|Joel|Jol|3
AMO|Amos|Am|9
OBA|Obadiah|Obad Oba|1
JON|Jonah|Jon|4
MIC|Micah|Mic|7
NAM|Nahum|Nah Nam|3
HAB|Habakkuk|Hab|3
ZEP|Zephaniah|Zeph Zep|3
HAG|Haggai|Hag|2
ZEC|Zechariah|Zech Zec|14
MAL|Malachi|Mal|4
MAT|Matthew|Matt Mat Mt|28
MRK|Mark|Mrk Mk|16
LUK|Luke|Luk Lk|24
JHN|John|Jhn Jn|21
ACT|Acts|Act|28
ROM|Romans|Rom|16
1CO|1 Corinthians|1Cor 1Co|16
2CO|2 Corinthians|2Cor 2Co|13
GAL|Galatians|Gal|6
EPH|Ephesians|Eph|6
PHP|Philippians|Phil Php|4
COL|Colossians|Col|4
1TH|1 Thessalonians|1Thess 1Th|5
2TH|2 Thessalonians|2Thess 2Th|3
1TI|1 Timothy|1Tim 1Ti|6
2TI|2 Timothy|2Tim 2Ti|4
TIT|Titus|Tit|3
PHM|Philemon|Phm Phlm|1
HEB|Hebrews|Heb|13
JAS|James|Jas Jam|5
1PE|1 Peter|1Pet 1Pe|5
2PE|2 Peter|2Pet 2Pe|3
1JN|1 John|1Jn 1Jhn|5
2JN|2 John|2Jn 2Jhn|1
3JN|3 John|3Jn 3Jhn|1
JUD|Jude|Jud|1
REV|Revelation|Rev Revelations Rv|22`;
export const BOOKS=B.split('\n').map((l,i)=>{const[code,name,ab,ch]=l.split('|');return{i,code,name,ch:+ch,nt:i>=39}});
const ALIAS=new Map();
B.split('\n').forEach((l,i)=>{const[code,name,ab]=l.split('|');for(const a of[code,name,...ab.split(' ')])ALIAS.set(a.toLowerCase().replace(/[\s.]/g,''),i)});
export const EVIDENCE=['','Explicit Scripture','Explicit Biblical Fulfillment','Direct Quotation or Allusion','Strong Biblical Parallel','Thematic Connection','Proposed Typology','Open Investigation'];
export const EVHELP=['','The passage directly states the relationship.','A biblical writer identifies the earlier passage or event as fulfilled.','A later passage quotes or clearly recalls an earlier one.','Several matching details establish a substantial connection.','The passages share a theme or image.','A possible symbolic relationship that Scripture never states.','The evidence does not settle the question.'];
export const COLLECTIONS=[
{k:'law',t:'The Law',s:'Genesis through Deuteronomy',a:0,b:4},
{k:'prophets',t:'The Prophets and Writings',s:'Joshua through Malachi',a:5,b:38},
{k:'word',t:'The Word Made Flesh',s:'The teachings and life of Jesus',a:39,b:42},
{k:'apostles',t:'The Apostolic Witness',s:'Acts through Jude',a:43,b:64},
{k:'revelation',t:'The Revelation of Jesus Christ',s:'Revelation',a:65,b:65}];
export const collectionOf=b=>COLLECTIONS.findIndex(c=>b>=c.a&&b<=c.b);
export class Bible{
 // rows: [[code, chapter, [verses]]] in canonical order
 constructor(rows,name){this.name=name;this.v=[];this.start=new Map();this.len=new Map();this.at=[];const bi=new Map(BOOKS.map(b=>[b.code,b.i]));
  for(const[code,c,vs]of rows){const b=bi.get(code);this.start.set(b*1000+c,this.v.length);this.len.set(b*1000+c,vs.length);vs.forEach((t,i)=>{this.v.push(t);this.at.push([b,c,i+1])})}}
 id(b,c,v){const n=this.len.get(b*1000+c);return n&&v>=1&&v<=n?this.start.get(b*1000+c)+v-1:-1}
 raw(id){return this.v[id]||''}
 text(id){return plain(this.raw(id))}
}
export const plain=t=>t.replace(/[¶{}]/g,'').replace(/\//g,' ').replace(/\s+/g,' ').trim();
// Parses 'Gen 2:16-17; 3:1, 4; Ex 14; Ezek 2:9-3:3'. Returns {refs, errors}. Pass a Bible to check that verses exist.
export function parseRefs(str,bible){
 const refs=[],errors=[];let b=-1,c=0;
 for(let part of String(str).replace(/[–—]/g,'-').split(/[;\n]/)){
  let first=true;
  for(let p of part.split(',')){p=p.trim();if(!p)continue;
   const m=p.match(/^((?:[1-3]|I{1,3}(?=\s))?\s*[A-Za-z][A-Za-z\s.]*?)?\s*(\d+)?(?:\s*[:.]\s*(\d+))?(?:\s*-\s*(\d+)(?:\s*[:.]\s*(\d+))?)?$/);
   if(!m||(!m[1]&&!m[2])){errors.push(p);continue}
   if(m[1]){let k=m[1].toLowerCase().replace(/[\s.]/g,'').replace(/^iii(?=[a-z])/,'3').replace(/^ii(?=[a-z])/,'2').replace(/^i(?=(sam|kin|chr|cor|the|tim|pet|joh))/,'1');const i=ALIAS.get(k);if(i===undefined){errors.push(p);continue}b=i;c=0;first=true}
   if(b<0){errors.push(p);continue}
   let[,,x,v,y,z]=m;x=+x||0;v=+v||0;y=+y||0;z=+z||0;let r;
   const one=BOOKS[b].ch===1;
   if(!x)r={b,c:1,v:1,c2:one?1:1,v2:0,ch:1};
   else if(v){c=x;r=z?{b,c:x,v,c2:y,v2:z}:{b,c:x,v,c2:x,v2:y||v}}
   else if(one&&!(x===1&&!y)){c=1;r={b,c:1,v:x,c2:1,v2:y||x}}
   else if(!first&&c){r={b,c,v:x,c2:c,v2:y||x}}
   else{c=x;r={b,c:x,v:1,c2:y||x,v2:0,ch:1}}
   first=false;
   if(bible){if(!r.v2)r.v2=bible.len.get(b*1000+r.c2)||0;r.from=bible.id(b,r.c,r.v);r.to=bible.id(b,r.c2,r.v2);if(r.from<0||r.to<0||r.to<r.from){errors.push(p);continue}}
   r.label=fmt(r);refs.push(r)}}
 return{refs,errors}}
export function fmt(r){const n=BOOKS[r.b].name==='Psalms'?'Psalm':BOOKS[r.b].name,one=BOOKS[r.b].ch===1;
 if(r.ch)return one?n:n+' '+r.c+(r.c2!==r.c?'–'+r.c2:'');
 return n+' '+(one?'':r.c+':')+r.v+(r.c2!==r.c?'–'+r.c2+':'+r.v2:r.v2!==r.v?'–'+r.v2:'')}
export const labelOf=(bible,id)=>{const[b,c,v]=bible.at[id];return fmt({b,c,v,c2:c,v2:v})};
export const slugRef=r=>BOOKS[r.b].code.toLowerCase()+'-'+r.c+'-'+r.v+(r.to>r.from?'-'+(r.to-r.from+1):'');
// ---------- search ----------
const STOP=new Set('a an the and or of to in is are was were be been do does did what why where when who whom how which that this these those it its he his him she her they their them we our you your i my me with for from by on at as not no say said mean means meaning about can could should would will shall may there have has had if so than then into upon any all only never bible scripture according tell jesus god christ lord new old testament people person really actually'.split(' '));
export const tokens=s=>norm(s).split(/[^a-z0-9֐-׿Ͱ-Ͽ]+/).filter(Boolean);
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05c7ʼʻ’']/g,'').replace(/ς/g,'σ');
export const content=s=>{const t=tokens(s),c=t.filter(x=>!STOP.has(x));return c.length?c:t};
// Finds the pages that answer what someone typed. items: {h,t,phr:[...],more:'words'}
export class Teach{
 constructor(items,known){this.known=known;const df=new Map();this.it=items.map(x=>{const p=x.phr.map(y=>tokens(y).join(' '));const k=new Set([...x.phr,x.t,x.more||''].flatMap(y=>content(y)).filter(w=>!STOP.has(w)).map(stem));k.forEach(w=>df.set(w,(df.get(w)||0)+1));return{x,p,k}});this.df=df;this.vocab=new Set(items.flatMap(x=>[...x.phr,x.t].flatMap(tokens)))}
 fix(q){return tokens(q).map(w=>{if(w.length<5||STOP.has(w)||this.vocab.has(w)||this.known?.(w))return w;let b=w,s=w.length>7?2.1:1.1;for(const k of this.vocab){if(Math.abs(k.length-w.length)>2||k.length<4)continue;const d=lev(w,k)+(k[0]===w[0]?0:.5);if(d<s){s=d;b=k}}return b}).join(' ')}
 find(q,live){const raw=tokens(q).join(' ');if(raw.length<2)return[];const run=n=>{const st=[...new Set(content(n).filter(w=>!STOP.has(w)).map(stem))],idf=w=>Math.log(1+this.it.length/(this.df.get(w)||.6)),tot=st.reduce((a,w)=>a+idf(w),0);
  return this.it.map(({x,p,k})=>{let s=0;for(const y of p){if(y===n)s=Math.max(s,20);else if((' '+n+' ').includes(' '+y+' ')){const c=y.split(' ').length;s=Math.max(s,(c>1?7:4)+c)}else if(n.length>2&&(y.startsWith(n)||n.length>3&&y.includes(' '+n)))s=Math.max(s,live||n.length>4?6:4)}
   const ks=[...k],hit=st.filter(w=>k.has(w)||(w.length>4&&ks.some(z=>z.startsWith(w))));const ov=tot?hit.reduce((a,w)=>a+idf(w),0)/tot:0;if(ov>=.5)s+=4*ov;return{x,n:s}}).filter(r=>r.n>=2).sort((a,b)=>b.n-a.n)};
  let r=run(raw);if(!r.length||r[0].n<7){const f=this.fix(q);if(f!==raw){const r2=run(f);if(r2.length&&(!r.length||r2[0].n>r[0].n))r=r2}}
  return r.filter(x=>x.n>=r[0].n*.3).slice(0,live?6:8)}
}
export const stem=w=>w.length>4?w.replace(/(ational|ingly|edly|ness|ment|ings|ing|ies|ied|eth|ers|er|ed|es|s|e|y)$/,''):w.replace(/s$/,'');
export function lev(a,b,max=2){if(Math.abs(a.length-b.length)>max)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];let m=i;for(let j=1;j<=b.length;j++){q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])q[j]=Math.min(q[j],(p.pp?.[j-2]??9)+1);m=Math.min(m,q[j])}if(m>max)return 9;q.pp=p;p=q}return p[b.length]}
export class Search{
 constructor(bible,data){this.b=bible;this.d=data;this.low=null;this.vocab=null}
 prep(){if(this.low)return;this.low=this.b.v.map(t=>' '+norm(plain(t)).replace(/[^a-z0-9 ]+/g,' ').replace(/ +/g,' ')+' ');
  const f=new Map();for(const l of this.low)for(const w of l.split(' '))if(w)f.set(w,(f.get(w)||0)+1);this.vocab=f;
  this.topic=new Map();for(const s of this.d.studies)for(const w of tokens(s.t+' '+s.s+' '+s.syn))this.topic.set(w,1)}
 // corrects words that appear nowhere in Scripture or in the topic index
 fix(q){this.prep();const ch=[];const out=tokens(q).map(w=>{if(w.length<4||STOP.has(w)||this.vocab.has(w)||this.topic.has(w)||/\d/.test(w)||/[^a-z]/.test(w))return w;let best=null,s=3;for(const m of[this.topic,this.vocab])for(const[k,n]of m){if(k.length<4)continue;const d=lev(w,k)-(m===this.topic?.6:Math.min(n,500)/2000)-(k[0]===w[0]?.3:0);if(d<s&&d<=(w.length>6?2:1.2)){s=d;best=k}}if(best){ch.push([w,best]);return best}return w});return{q:ch.length?out.join(' '):q,changes:ch}}
 // verse hits: every content word must appear (by stem). Falls back to the most words matched.
 verses(q,{phrase=false,limit=1e9}={}){this.prep();
  if(phrase){const p=' '+norm(q).replace(/[^a-z0-9 ]+/g,' ').replace(/ +/g,' ').trim()+' ';const h=[];this.low.forEach((l,i)=>{if(l.includes(p))h.push(i)});return{ids:h.slice(0,limit),mode:'phrase'}}
  const ws=[...new Set(content(q))].map(w=>' '+stem(w));if(!ws.length)return{ids:[],mode:'all'};
  let h=[];this.low.forEach((l,i)=>{if(ws.every(w=>hit(l,w)))h.push(i)});if(h.length||ws.length===1)return{ids:h,mode:'all'};
  let best=0;const sc=[];this.low.forEach((l,i)=>{let n=0;for(const w of ws)if(hit(l,w))n++;if(n){sc.push([i,n]);best=Math.max(best,n)}});
  return best>1?{ids:sc.filter(x=>x[1]===best).map(x=>x[0]),mode:'some'}:{ids:[],mode:'none'}}
 studies(q){const ws=content(q),st=ws.map(stem);if(!ws.length)return[];const full=norm(q).trim();
  return this.d.studies.map(s=>{const t=tokens(s.t).map(stem),y=tokens(s.syn+' '+s.s).map(stem);let n=0;st.forEach(w=>{if(t.includes(w))n+=3;else if(y.includes(w))n+=1.6;});if(norm(s.t)===full||norm(s.t).replace(/^the /,'')===full)n+=6;if(norm(s.syn).split(' ')[0]===full||stem(norm(s.syn).split(' ')[0])===st[0]&&st.length===1)n+=2;return{s,n:n/Math.sqrt(st.length)}}).filter(x=>x.n>1.1).sort((a,b)=>b.n-a.n)}
 themes(q){const st=content(q).map(stem);return this.d.themes.map(t=>{const k=tokens(t.t).map(stem);const m=st.filter(w=>k.includes(w)).length;return{t,n:m/Math.max(st.length,1)+m/Math.max(k.length,1)}}).filter(x=>x.n>=.8).sort((a,b)=>b.n-a.n)}
 question(q,list,key='q',min=.5){const a=new Set(content(q).map(stem));if(!a.size)return null;let best=null,s=0;for(const x of list){const ext=key==='q'&&x.syn?content(x.syn).map(stem):[];const b=new Set(content(x[key]).map(stem));const inter=[...a].filter(w=>b.has(w)).length,soft=[...a].filter(w=>!b.has(w)&&ext.includes(w)).length;let n=(inter+soft*.6)/(a.size+b.size-inter-soft*.5);if(soft&&inter+soft===a.size&&a.size>1)n=Math.max(n,.5+inter*.01);if(n>s){s=n;best=x}}return s>=min?{x:best,n:s}:null}
}
const hit=(l,w)=>{let i=l.indexOf(w);while(i>=0){const r=l.slice(i+w.length,l.indexOf(' ',i+1));if(/^(|s|es|e|ed|d|ing|ings|er|ers|eth|y|ies|ied|ness|ment|ments|ation|ful|fully|ous|ly|ied|iness|en)$/.test(r))return true;i=l.indexOf(w,i+1)}return false};
// ---------- The Witness of Scripture ----------
export function dedupe(refs){const r=[...refs].sort((a,b)=>a.from-b.from||b.to-a.to),o=[];for(const x of r){const p=o[o.length-1];if(p&&x.to<=p.to)continue;o.push(x)}return o}
export function witness(refs){const g=COLLECTIONS.map(()=>[]);for(const r of dedupe(refs))g[collectionOf(r.b)].push(r);return g}
export const studyRefs=(s,bible)=>s.sec.flatMap(x=>parseRefs(x[2],bible).refs);
// ---------- cross references ----------
export const d36=s=>parseInt(s,36);
export const xrefs=(row)=>row?row.split(' ').map(p=>{const[a,e]=p.split('-');return{from:d36(a),to:d36(a)+(e?d36(e):0)}}):[];
export const occurrences=s=>{let p=0;return s?s.split(' ').map(x=>{const[a,n]=x.split('*');p+=d36(a);return{id:p,n:+n||1}}):[]};
