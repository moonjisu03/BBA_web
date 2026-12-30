// 움직임: 첫 화면 / 메뉴 / 가로로 넘어가는 혜택 / 끌어서 보는 후기
history.scrollRestoration='manual';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const track=$('.track'),bar=$('.bar');
const step=d=>track.scrollBy({left:d*(track.firstElementChild.offsetWidth+20),behavior:'smooth'});
$('.prev').onclick=()=>step(-1);$('.next').onclick=()=>step(1);
let drag=null;
track.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){drag={x:e.clientX,l:track.scrollLeft};track.setPointerCapture(e.pointerId);track.style.cursor='grabbing'}});
track.addEventListener('pointermove',e=>{if(drag)track.scrollLeft=drag.l-(e.clientX-drag.x)});
['pointerup','pointercancel'].forEach(t=>track.addEventListener(t,()=>{drag=null;track.style.cursor=''}));
// 제목이 마지막 보고서와 같이 올라가도록 보고서 높이를 알려 줌
const fit=()=>$('.rep-s').style.setProperty('--p',$('.rep+.rep').offsetHeight+'px');
fit();new ResizeObserver(fit).observe($('.rep+.rep'));
let last=0;
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-last)<4)return;bar.classList.toggle('hide',y>last&&y>120);bar.classList.toggle('solid',y>innerHeight*.75);last=y},{passive:true});

if(window.gsap&&window.ScrollTrigger){
gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
const cards=$$('.plan li'),mark=i=>cards.forEach((c,n)=>c.classList.toggle('on',n===i));
mm.add('(prefers-reduced-motion:no-preference)',()=>{
  let lenis,tick;
  if(window.Lenis){lenis=new Lenis();lenis.on('scroll',ScrollTrigger.update);tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0)}
  gsap.timeline({defaults:{ease:'power3.out'}})
    .from('.hero .img',{scale:1.22,duration:2.6,ease:'power2.out'},0)
    .from('.hero h1 i',{yPercent:110,duration:1.3,stagger:.12},.35)
    .from('.hero .copy p',{y:36,autoAlpha:0,duration:1.2},.75)
    .from('.join',{y:70,autoAlpha:0,duration:1.2},.95);
  gsap.timeline({repeat:-1,repeatDelay:2.5,delay:2}).fromTo('.light',{xPercent:20,opacity:0},{xPercent:190,duration:5,ease:'sine.inOut'}).to('.light',{keyframes:{opacity:[0,1,1,0]},duration:5,ease:'none'},0);
  const cover={trigger:'.page',start:'top bottom',end:'top top',scrub:true};
  gsap.to('.hero .bg',{scale:1.14,ease:'none',scrollTrigger:cover});
  gsap.to('.hero .shade',{opacity:.6,ease:'none',scrollTrigger:cover});
  gsap.to('.hero .copy',{yPercent:-45,ease:'none',scrollTrigger:cover});
  gsap.from('.how li',{y:90,autoAlpha:0,duration:1.2,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:'.how ol',start:'top 82%'}});
  $$('.rep').forEach(r=>gsap.fromTo(r.querySelector('img'),{scale:1.2},{scale:1,ease:'none',scrollTrigger:{trigger:r,start:'top bottom',end:'top 30%',scrub:true}}));
  gsap.fromTo('.ins .ph',{scale:1.3},{scale:1,ease:'none',scrollTrigger:{trigger:'.ins',start:'top bottom',end:'top top',scrub:true}});
  gsap.from('.track article',{x:160,duration:1.3,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.track',start:'top 85%'}});
  return()=>{if(lenis){lenis.destroy();gsap.ticker.remove(tick)}};
});
mm.add('(min-width:769px) and (prefers-reduced-motion:no-preference)',()=>{
  if(innerHeight>760)gsap.to('.how>*',{opacity:0,ease:'none',scrollTrigger:{trigger:'.rep-s',start:'top 95%',end:'top 60%',scrub:true}});
  if(innerHeight>760)gsap.to('.rep:first-child>*',{opacity:0,ease:'none',scrollTrigger:{trigger:'.rep+.rep',start:()=>'top '+(236+$('.rep').offsetHeight*.8)+'px',end:'top 300px',scrub:true,invalidateOnRefresh:true}});
  const row=$('.plan .r'),dist=()=>Math.max(0,row.scrollWidth-document.documentElement.clientWidth);
  gsap.to(row,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.plan',start:'top top',end:()=>'+='+Math.max(dist()*1.4,innerHeight),pin:true,scrub:.6,invalidateOnRefresh:true,onUpdate:s=>mark(Math.min(3,Math.floor(s.progress*4)))}});
  const x=gsap.quickTo('.hero .img','x',{duration:1,ease:'power3'}),y=gsap.quickTo('.hero .img','y',{duration:1,ease:'power3'});
  const mv=e=>{x((e.clientX/innerWidth-.5)*-24);y((e.clientY/innerHeight-.5)*-16)};
  $('.hero').addEventListener('pointermove',mv);mark(0);
  return()=>$('.hero').removeEventListener('pointermove',mv);
});
mm.add('(max-width:768px)',()=>{cards.forEach((c,i)=>ScrollTrigger.create({trigger:c,start:'top 55%',end:'bottom 55%',onToggle:s=>s.isActive&&mark(i)}));mark(0)});
addEventListener('load',()=>ScrollTrigger.refresh());
}
// 로그인한 상태면 메뉴의 로그인을 로그아웃으로
try{if(sessionStorage.getItem('bba-login')==='1'){const a=$('.bar .util a[href="login.html"]');if(a){a.textContent='로그아웃';a.href='#';a.onclick=e=>{e.preventDefault();sessionStorage.removeItem('bba-login');location.reload()}}}}catch(e){}
