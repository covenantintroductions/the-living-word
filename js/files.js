// Real files: reading PDFs, saving, ZIP archives, print-ready PDFs and QR codes. Nothing here is simulated.
export const use=async(n,ms=10000)=>{try{return await Promise.race([window.claude?.use?.(n)??null,new Promise(r=>setTimeout(()=>r(null),ms))])}catch{return null}};
export const blob=id=>'/_blob/'+id;
export async function getFile(id){const r=await fetch(blob(id));if(!r.ok)throw new Error('missing');return r.blob()}
// Resolves 'saved', 'declined', or a sentence to show.
export async function saveFile(filename,data){if(!window.claude){const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.download=filename;a.click();return'saved'}
 const d=await use('downloads');if(!d)return'Files cannot be saved in this view. Sign in to Claude and open this page in a browser.';
 try{await d.save({filename,data});return'saved'}catch(e){return{declined:'declined',rate_limited:'A save is already waiting. Answer it, then try again.',host_unavailable:'This app cannot save files. Open the page in a browser or on a computer.',too_large:'This file is too large to save here.'}[e?.code]||'The file could not be saved. Please try again.'}}
let PJ;export const pdfjs=()=>PJ||=(async()=>{await import('../vendor/pdf.worker.min.js').then(w=>globalThis.pdfjsWorker=w);return import('../vendor/pdf.min.js')})().catch(e=>{PJ=null;throw e});
export async function openPdf(data){const P=await pdfjs();const b=data instanceof Blob?new Uint8Array(await data.arrayBuffer()):data;return P.getDocument({data:b,isEvalSupported:false,useSystemFonts:true,verbosity:0}).promise}
export async function drawPage(doc,n,width,canvas=document.createElement('canvas')){const p=await doc.getPage(n),v=p.getViewport({scale:1}),vp=p.getViewport({scale:width/v.width});canvas.width=Math.round(vp.width);canvas.height=Math.round(vp.height);const x=canvas.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,canvas.width,canvas.height);await p.render({canvasContext:x,viewport:vp,background:'#fff'}).promise;p.cleanup();return canvas}
export const toBlob=(c,t='image/jpeg',q=.86)=>new Promise((r,j)=>c.toBlob(b=>b?r(b):j(new Error('canvas')),t,q));
// ---------- ZIP (stored, no compression: the files inside are already compressed) ----------
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^c>>>1:c>>>1;t[n]=c>>>0}return t})();
export const crc32=u=>{let c=~0;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^c>>>8;return~c>>>0};
export function zip(files,when=new Date()){const E=new TextEncoder(),out=[],dir=[];let off=0;const tm=when.getHours()<<11|when.getMinutes()<<5|when.getSeconds()>>1,dt=when.getFullYear()-1980<<9|when.getMonth()+1<<5|when.getDate();
 const H=(sig,len,f)=>{const b=new DataView(new ArrayBuffer(len));b.setUint32(0,sig,true);f(b);return new Uint8Array(b.buffer)};
 for(const{name,data}of files){const n=E.encode(name),c=crc32(data),s=data.length;const h=H(0x04034b50,30,b=>{b.setUint16(4,20,true);b.setUint16(6,0x800,true);b.setUint16(10,tm,true);b.setUint16(12,dt,true);b.setUint32(14,c,true);b.setUint32(18,s,true);b.setUint32(22,s,true);b.setUint16(26,n.length,true)});
  dir.push(H(0x02014b50,46,b=>{b.setUint16(4,20,true);b.setUint16(6,20,true);b.setUint16(8,0x800,true);b.setUint16(12,tm,true);b.setUint16(14,dt,true);b.setUint32(16,c,true);b.setUint32(20,s,true);b.setUint32(24,s,true);b.setUint16(28,n.length,true);b.setUint32(42,off,true)}),n);out.push(h,n,data);off+=30+n.length+s}
 const ds=dir.reduce((a,x)=>a+x.length,0);return new Blob([...out,...dir,H(0x06054b50,22,b=>{b.setUint16(8,files.length,true);b.setUint16(10,files.length,true);b.setUint32(12,ds,true);b.setUint32(16,off,true)})],{type:'application/zip'})}
// ---------- PDF made of page pictures, for printing ----------
export const PAPER={Letter:[612,792],A4:[595.28,841.89]};
export function imagePdf(pages,[W,H],m=28){const E=new TextEncoder(),parts=[],at=[];let len=0;const put=x=>{const u=typeof x==='string'?E.encode(x):x;parts.push(u);len+=u.length},obj=(n,f)=>{at[n]=len;put(n+' 0 obj\n');f();put('\nendobj\n')};put('%PDF-1.4\n');
 const N=pages.length;obj(1,()=>put('<</Type/Catalog/Pages 2 0 R>>'));obj(2,()=>put(`<</Type/Pages/Count ${N}/Kids[${pages.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`));
 pages.forEach((p,i)=>{const a=3+i*3,turn=p.w>p.h,w0=turn?H:W,h0=turn?W:H,k=Math.min((w0-2*m)/p.w,(h0-2*m)/p.h),w=p.w*k,h=p.h*k,s=`q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${((w0-w)/2).toFixed(2)} ${((h0-h)/2).toFixed(2)} cm /I Do Q`;
  obj(a,()=>put(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w0} ${h0}]/Resources<</XObject<</I ${a+2} 0 R>>>>/Contents ${a+1} 0 R>>`));obj(a+1,()=>put(`<</Length ${s.length}>>stream\n${s}\nendstream`));
  obj(a+2,()=>{put(`<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.jpg.length}>>stream\n`);put(p.jpg);put('\nendstream')})});
 const x=len,T=3+N*3;put(`xref\n0 ${T}\n0000000000 65535 f \n`);for(let i=1;i<T;i++)put(String(at[i]).padStart(10,'0')+' 00000 n \n');put(`trailer<</Size ${T}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})}
// Black and white, with pale backgrounds turned white and dark pages reversed, so a printer uses little ink.
export function thin(c){const x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height),p=d.data;let sum=0,n=0;for(let i=0;i<p.length;i+=160){sum+=p[i]*.3+p[i+1]*.59+p[i+2]*.11;n++}const inv=sum/n<115;for(let i=0;i<p.length;i+=4){let v=p[i]*.3+p[i+1]*.59+p[i+2]*.11;if(inv)v=255-v;v=v>(inv?190:222)?255:v*1.05;p[i]=p[i+1]=p[i+2]=v}x.putImageData(d,0,0);return c}
export async function printPdf(doc,paper,bw,tail,step){const out=[];const add=async c=>out.push({w:c.width,h:c.height,jpg:new Uint8Array(await(await toBlob(c,'image/jpeg',.82)).arrayBuffer())});const c=document.createElement('canvas');for(let i=1;i<=doc.numPages;i++){step?.(i,doc.numPages);await drawPage(doc,i,1240,c);if(bw)thin(c);await add(c)}if(tail)await add(tail);return imagePdf(out,PAPER[paper])}
// ---------- QR ----------
export async function qr(text,size=720){const q=(await import('../vendor/qrcode.js')).default(0,'M');q.addData(text);q.make();const n=q.getModuleCount(),k=Math.floor(size/(n+8)),s=k*(n+8),c=document.createElement('canvas');c.width=c.height=s;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,s,s);x.fillStyle='#000';for(let r=0;r<n;r++)for(let l=0;l<n;l++)if(q.isDark(r,l))x.fillRect((l+4)*k,(r+4)*k,k,k);return c}
export const size=n=>n>1048576?(n/1048576).toFixed(1)+' MB':n>1024?Math.round(n/1024)+' KB':n+' bytes';
// What this storage accepts. Word, EPUB and ZIP are refused by the storage itself.
export const TYPES={pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',svg:'image/svg+xml',txt:'text/plain',md:'text/markdown',csv:'text/csv'};
export const ext=n=>(/\.([a-z0-9]+)$/i.exec(n||'')||[])[1]?.toLowerCase()||'';
export const fname=(t,e)=>(String(t).replace(/[^\p{L}\p{N} ._-]+/gu,'').replace(/\s+/g,' ').trim().slice(0,90)||'Resource')+'.'+e;
