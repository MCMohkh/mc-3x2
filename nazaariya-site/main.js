document.getElementById('year').textContent=new Date().getFullYear();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
// nav toggle
const nt=document.getElementById('nav-toggle'),nl=document.getElementById('nav-links');
nt.addEventListener('click',()=>nl.classList.toggle('open'));
// wordmark letters
const wm=document.getElementById('wordmark');
if(wm){const t=wm.textContent;wm.textContent='';[...t].forEach((c,i)=>{const s=document.createElement('span');s.className='lt';s.textContent=c;s.style.animationDelay=(.05+i*.05)+'s';wm.appendChild(s);});}
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}}),{threshold:.15,rootMargin:'0px 0px -60px 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// parallax
const px=document.querySelectorAll('[data-speed]');let tick=false;
if(!reduce)addEventListener('scroll',()=>{if(!tick){requestAnimationFrame(()=>{px.forEach(el=>el.style.setProperty('--py',(scrollY*(parseFloat(el.dataset.speed)||.1)*.12)+'px'));tick=false;});tick=true;}},{passive:true});
// marquee direction
const mt=document.getElementById('marquee-track');let ly=scrollY;
if(mt&&!reduce)addEventListener('scroll',()=>{mt.classList.toggle('reverse',scrollY<ly);ly=scrollY;},{passive:true});
// cursor drift
if(!reduce&&fine){const d=document.querySelectorAll('.hero-iris-bg,.hero-corner-mark');addEventListener('mousemove',e=>{const mx=(e.clientX/innerWidth-.5)*2,my=(e.clientY/innerHeight-.5)*2;d.forEach(el=>{const s=parseFloat(el.dataset.drift||14);el.style.setProperty('--mx',mx*s+'px');el.style.setProperty('--my',my*s+'px');});},{passive:true});}
// brand filter
document.querySelectorAll('#chips .chip').forEach(c=>c.addEventListener('click',()=>{
  document.querySelectorAll('#chips .chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');
  document.querySelectorAll('#brand-grid .bcard').forEach(b=>b.classList.toggle('hide',c.dataset.f!=='all'&&b.dataset.sector!==c.dataset.f));
}));
// contact form
const form=document.getElementById('contact-form');
if(form){
  const oc=document.getElementById('other-check'),oi=document.getElementById('other-input');
  oc.addEventListener('change',()=>oi.classList.toggle('show',oc.checked));
  const st=document.getElementById('form-status');
  form.addEventListener('submit',e=>{e.preventDefault();const p={};for(const [k,v] of new FormData(form).entries())p[k]=p[k]?p[k]+', '+v:v;
    fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:Object.keys(p).map(k=>encodeURIComponent(k)+'='+encodeURIComponent(p[k])).join('&')})
    .then(()=>{form.classList.add('hide-on-success');st.classList.add('show');})
    .catch(()=>{st.textContent='Something went wrong. Please try again shortly.';st.classList.add('show');});});
}
