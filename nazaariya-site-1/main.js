document.getElementById('year').textContent=new Date().getFullYear();
const nt=document.getElementById('nav-toggle'),nl=document.getElementById('nav-links');
nt.addEventListener('click',()=>nl.classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// logo fallback: show brand name as a wordmark if an image fails to load
document.querySelectorAll('.card .logo img').forEach(img=>img.addEventListener('error',()=>img.closest('.logo').remove()));
document.querySelectorAll('.strip img[data-name]').forEach(img=>img.addEventListener('error',()=>{const s=document.createElement('span');s.className='wm';s.textContent=img.dataset.name;img.replaceWith(s);}));
document.querySelectorAll('#chips .chip').forEach(c=>c.addEventListener('click',()=>{
 document.querySelectorAll('#chips .chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');
 document.querySelectorAll('#cards .card').forEach(b=>b.classList.toggle('hide',c.dataset.f!=='all'&&b.dataset.sector!==c.dataset.f));}));
const form=document.getElementById('contact-form');
if(form){const oc=document.getElementById('other-check'),oi=document.getElementById('other-input');
 oc.addEventListener('change',()=>oi.classList.toggle('show',oc.checked));
 const st=document.getElementById('form-status');
 form.addEventListener('submit',e=>{e.preventDefault();const p={};for(const [k,v] of new FormData(form).entries())p[k]=p[k]?p[k]+', '+v:v;
  fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:Object.keys(p).map(k=>encodeURIComponent(k)+'='+encodeURIComponent(p[k])).join('&')})
  .then(()=>{form.classList.add('hide-on-success');st.classList.add('show');})
  .catch(()=>{st.textContent='Something went wrong. Please try again shortly.';st.classList.add('show');});});}
