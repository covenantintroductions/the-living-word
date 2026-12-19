// "Freely Given": everything is free, and giving is never asked for or expected. The button appears only when a real giving link has been set in the Publishing desk.
import{app}from'./app.js';import{L,libLoad}from'./lib.js';
const ok=u=>/^https:\/\/[^\s"<>]+$/.test(u||'');
export const giveLink=()=>ok(L.set?.give)?L.set.give:'';
const gift=()=>{const u=giveLink();return u?`<div class="lrn" style="margin:34px 0"><h2 style="margin:0 0 10px">If you feel led to give</h2><p class="lead">Only if you want to, and only what you want to. A gift helps this ministry continue. It does not change what you can read here, and nobody will ever ask you for one.</p><p style="margin-top:18px"><a class="btn pri" href="${app.esc(u)}" target="_blank" rel="noopener noreferrer">Give to the ministry</a></p><p class="sm mut" style="margin-top:12px">This opens ${app.esc(new URL(u).hostname.replace(/^www\./,''))} in a new page. We never see or keep your card details.</p></div>`:''};
export const view=()=>{const P=s=>app.R(s).map(r=>app.psg(r)).join('');return`<div class="wrap art">${app.head('Freely Given','Everything here is completely free.','The Kindred House')}<article>
<p>Every Bible, every study, every article and every guide is free. You do not need an account. You do not need to give anything. You never will.</p>
${P('Matt 10:8')}
<p>We received the words of Jesus without paying for them. So we pass them on the same way. Print the guides. Copy the studies. Share them with anyone who is hungry for the truth.</p>
${P('Isa 55:1')}
<div id="gift">${gift()}</div>
<h2>No one is asked, and no one owes</h2><p>If you cannot give, please do not feel one moment of shame. If you can and do not wish to, you are just as welcome. Come and read. That is why this is here.</p>
${P('2 Cor 9:7')}
<h2>From all of us</h2><p class="lrr" style="font:500 1.6rem/1.4 var(--serif)">We love every single one of you. Continue in love!</p>
${P('John 15:9; John 15:12')}
</article><section class="s"><div class="row"><a class="btn" href="#gather">Open the free library</a><a class="btn" href="#read">Read the Bible</a></div></section></div>`};
export const after=()=>libLoad().then(()=>{const b=document.getElementById('gift');if(b)b.innerHTML=gift()});
