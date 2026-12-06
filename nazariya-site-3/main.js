document.getElementById('year').textContent=new Date().getFullYear();
const nt=document.getElementById('nav-toggle'),nl=document.getElementById('nav-links');
nt.addEventListener('click',()=>{const o=nl.classList.toggle('open');nt.setAttribute('aria-expanded',o);});
// logo fallback: if an image fails to load, show the brand name as a bold wordmark on the same tile
document.querySelectorAll('.tile img').forEach(img=>img.addEventListener('error',()=>{
 const s=document.createElement('span');s.className='wm';s.textContent=img.dataset.name||img.alt;img.replaceWith(s);}));
// work filter
const chips=document.querySelectorAll('#chips .chip');
chips.forEach(c=>c.addEventListener('click',()=>{
 chips.forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed','false');});
 c.classList.add('on');c.setAttribute('aria-pressed','true');
 document.querySelectorAll('#cards .card').forEach(b=>{
  const all=c.dataset.f==='all';
  b.classList.toggle('hide',all?false:(b.dataset.sector!==c.dataset.f));});}));
// contact form (Netlify Forms)
const form=document.getElementById('contact-form');
if(form){const oc=document.getElementById('other-check'),oi=document.getElementById('other-input');
 oc.addEventListener('change',()=>oi.classList.toggle('show',oc.checked));
 const st=document.getElementById('form-status');
 form.addEventListener('submit',e=>{e.preventDefault();const p={};for(const [k,v] of new FormData(form).entries())p[k]=p[k]?p[k]+', '+v:v;
  fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:Object.keys(p).map(k=>encodeURIComponent(k)+'='+encodeURIComponent(p[k])).join('&')})
  .then(()=>{form.classList.add('hide-on-success');st.classList.add('show');})
  .catch(()=>{st.textContent='Something went wrong. Please try again shortly.';st.classList.add('show');});});}
