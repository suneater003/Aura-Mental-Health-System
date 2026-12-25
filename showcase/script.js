const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
// Reveal sections as they come into view
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');seen.unobserve(e.target)}}),{threshold:.08});
$$('.rv').forEach(e=>seen.observe(e));
// Feature cards
$$('.card button').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.closest('.card').classList.toggle('open')));
// Architecture steps
$$('.arch button').forEach(b=>b.onclick=()=>{$$('.arch button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#archinfo').textContent=b.dataset.d});
$('.arch button')?.click();
// Gallery
$$('.gal button').forEach(b=>b.onclick=()=>{const i=$('img',b),d=$('dialog');$('img',d).src=i.src;$('img',d).alt=i.alt;d.showModal()});
// Light and dark
const tb=$('#theme');if(tb){let k=document.body.dataset.mode;tb.onclick=()=>{k=k==='dark'?'light':'dark';document.body.dataset.mode=k;tb.textContent=k==='dark'?'Light view':'Dark view'}}
// Choose one button from a group, then call fn(value)
function choose(sel,fn){const g=$(sel),bs=$$('button',g);bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));g.dataset.v=b.value;fn(b.value)});g.dataset.v=bs[0].value;bs[0].setAttribute('aria-pressed','true')}

const N=['Login checked','Crisis phrases checked','Helpline card','Groq','Gemini','Hugging Face','Reply saved'];
const C={ok:['on','on','','on','','','on','No crisis phrase matches, so the message goes to Groq. The message leaves the app at this point.'],match:['on','on','on','','','','','A fixed helpline card is shown. No AI model writes the answer.'],fail:['on','on','','off','on','','on','Groq fails or has no key, so Aura tries Gemini, and then Hugging Face if needed.'],down:['on','bad','','','','','','Known weakness: the crisis check runs inside the AI service. If that service is down, the person gets a general message, not the helpline card.']};
const go=v=>{$('#pt').innerHTML=N.map((n,i)=>'<li class="'+C[v][i]+'">'+n+'</li>').join('');$('#why').textContent=C[v][7]};choose('#sit',go);go('ok');
let bt;$('#bstart').onclick=()=>{clearInterval(bt);let i=0;const s=()=>{if(i===8){clearInterval(bt);$('#bw').textContent='Well done';return}$('#ball').classList.toggle('up',i%2===0);$('#bw').textContent=i%2?'Breathe out':'Breathe in';i++};s();bt=setInterval(s,4000)};
