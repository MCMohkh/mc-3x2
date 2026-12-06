document.getElementById('year').textContent=new Date().getFullYear();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// progress bar
const pb=document.querySelector('.progress');
addEventListener('scroll',()=>{const h=document.documentElement;pb.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';},{passive:true});
// nav
const nt=document.getElementById('nav-toggle'),nl=document.getElementById('nav-links');
nt.addEventListener('click',()=>nl.classList.toggle('open'));
// reveal with stagger
document.querySelectorAll('.reveal').forEach(el=>{const sib=[...el.parentElement.children].filter(c=>c.classList.contains('reveal'));const i=sib.indexOf(el);el.style.transitionDelay=Math.min(i,8)*70+'ms';});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.reveal,.strip').forEach(el=>io.observe(el));
// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,end=+el.dataset.count,suf=el.dataset.suffix||'';
 if(reduce){el.textContent=end+suf;return;}const t0=performance.now(),d=1600;
 (function f(t){const p=Math.min((t-t0)/d,1),v=Math.round(end*(1-Math.pow(1-p,3)));el.textContent=v+suf;if(p<1)requestAnimationFrame(f);})(t0);}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>co.observe(el));
// logos: remove broken, and auto-pick a dark backdrop for light logos
function toneOf(box,dark){box.classList.toggle('dark',dark);}
document.querySelectorAll('.logo img,.chip-logo img').forEach(img=>{
 const box=img.parentElement;
 img.addEventListener('error',()=>{if(box.classList.contains('logo'))box.remove();else box.remove();});
 if(box.classList.contains('avatar'))return;
 const t=new Image();t.crossOrigin='anonymous';t.referrerPolicy='no-referrer';
 t.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.drawImage(t,0,0,48,48);const d=x.getImageData(0,0,48,48).data;let s=0,n=0;
  for(let i=0;i<d.length;i+=4){if(d[i+3]>60){s+=(0.299*d[i]+0.587*d[i+1]+0.114*d[i+2])/255;n++;}}
  if(n>20){const a=s/n;if(a>0.7)toneOf(box,true);else if(a<0.45)toneOf(box,false);}}catch(e){}};
 t.src=img.src;
});
// filter
document.querySelectorAll('#chips .chip').forEach(c=>c.addEventListener('click',()=>{
 document.querySelectorAll('#chips .chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');
 document.querySelectorAll('#cards .card').forEach(b=>b.classList.toggle('hide',c.dataset.f!=='all'&&b.dataset.sector!==c.dataset.f));}));
// form
const form=document.getElementById('contact-form');
if(form){const oc=document.getElementById('other-check'),oi=document.getElementById('other-input');
 oc.addEventListener('change',()=>oi.classList.toggle('show',oc.checked));
 const st=document.getElementById('form-status');
 form.addEventListener('submit',e=>{e.preventDefault();const p={};for(const [k,v] of new FormData(form).entries())p[k]=p[k]?p[k]+', '+v:v;
  fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:Object.keys(p).map(k=>encodeURIComponent(k)+'='+encodeURIComponent(p[k])).join('&')})
  .then(()=>{form.classList.add('hide-on-success');st.classList.add('show');})
  .catch(()=>{st.textContent='Something went wrong. Try again shortly.';st.classList.add('show');});});}
