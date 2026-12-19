(()=>{'use strict';
const root=document.documentElement,body=document.body;
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');body.appendChild(progress);
let scrollTick=false;
const updateScroll=()=>{const max=root.scrollHeight-innerHeight;const p=max>0?scrollY/max:0;progress.style.transform='scaleX('+p+')';root.style.setProperty('--page-scroll',p.toFixed(4));scrollTick=false};
const onScroll=()=>{if(!scrollTick){requestAnimationFrame(updateScroll);scrollTick=true}};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',updateScroll,{passive:true});updateScroll();
const revealGroups=['.section-heading','.trust-strip','.host-card','.metric','.feature-band article','.steps-grid article','.app-panel','.owner-note','.faq-list details','.safety-links a'];
revealGroups.forEach((selector)=>document.querySelectorAll(selector).forEach((el,i)=>{if(!el.hasAttribute('data-reveal'))el.setAttribute('data-reveal',i%3===1?'scale':'up');el.style.setProperty('--reveal-delay',(i%4)*100+'ms')}));
document.querySelectorAll('.hero-copy .eyebrow,.hero-copy h1,.hero-copy .hero-lead,.hero-copy .hero-actions,.hero-copy .hero-notes').forEach((el,i)=>{el.setAttribute('data-reveal','up');el.style.setProperty('--reveal-delay',i*125+'ms')});
if(reduce){document.querySelectorAll('[data-reveal]').forEach(el=>el.classList.add('is-visible'));return}
if('IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -35px 0px'});
 document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
}else document.querySelectorAll('[data-reveal]').forEach(el=>el.classList.add('is-visible'));
// Subtle pointer-driven 3D card tilt on devices that actually have a fine pointer.
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 document.querySelectorAll('.host-card,.feature-band article,.steps-grid article,.metric,.faq-list details').forEach(card=>{
  card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--pointer-x',(x*100)+'%');card.style.setProperty('--pointer-y',(y*100)+'%');card.style.transform='perspective(900px) rotateX('+((.5-y)*7)+'deg) rotateY('+((x-.5)*8)+'deg) translateY(-5px)'},{passive:true});
  card.addEventListener('pointerleave',()=>{card.style.transform='';card.style.removeProperty('--pointer-x');card.style.removeProperty('--pointer-y')});
 });
}
// Scroll depth: hero artwork gently shifts against the page for a real parallax layer.
const art=document.querySelector('.hero-art');
if(art){let queued=false;const move=()=>{const r=art.getBoundingClientRect(),center=r.top+r.height/2-innerHeight/2;art.style.setProperty('--depth-shift',Math.max(-26,Math.min(26,-center*.035))+'px');art.style.translate='0 var(--depth-shift)';queued=false};addEventListener('scroll',()=>{if(!queued){requestAnimationFrame(move);queued=true}},{passive:true});move()}
})();