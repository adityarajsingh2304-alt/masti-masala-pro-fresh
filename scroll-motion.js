(()=>{'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');document.body.appendChild(progress);
const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform='scaleX('+(max>0?window.scrollY/max:0)+')'};
updateProgress();window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress,{passive:true});
if(reduce){document.querySelectorAll('section,.trust-strip,.metric,.host-card,.feature-band article,.steps-grid article,.app-panel,.faq-list details').forEach(el=>el.classList.add('is-visible'));return;}
const groups=['.section-heading','.trust-strip','.host-card','.metric','.feature-band article','.steps-grid article','.app-panel','.owner-note','.faq-list details','.safety-links a'];
groups.forEach(selector=>document.querySelectorAll(selector).forEach((el,i)=>{if(!el.hasAttribute('data-reveal'))el.setAttribute('data-reveal',selector==='.section-heading'?'up':'up');el.style.setProperty('--reveal-delay',Math.min(i%4,3)*90+'ms')}));
document.querySelectorAll('.hero-copy .eyebrow,.hero-copy h1,.hero-copy .hero-lead,.hero-copy .hero-actions,.hero-copy .hero-notes').forEach((el,i)=>{el.setAttribute('data-reveal','up');el.style.setProperty('--reveal-delay',i*110+'ms')});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -45px 0px'});
document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
const art=document.querySelector('.hero-art');let ticking=false;
const parallax=()=>{if(!art)return;const rect=art.getBoundingClientRect();const shift=Math.max(-22,Math.min(22,(rect.top-innerHeight*.25)*-.035));art.style.setProperty('--scroll-shift',shift+'px');ticking=false};
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(parallax);ticking=true}},{passive:true});parallax();
})();