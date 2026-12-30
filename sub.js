// 서브페이지 공용: 메뉴·상단 이미지·푸터를 넣고, 탭/접힘/알림창과 움직임을 붙임
history.scrollRestoration='manual';
const B=document.body,D=B.dataset,Q=(s,r=document)=>r.querySelector(s),QA=(s,r=document)=>[...r.querySelectorAll(s)];
const P=new URLSearchParams(location.search),ST=P.has('static'),H=()=>location.hash.slice(1);
if(ST)document.documentElement.classList.add('static',...(innerWidth<769?['mo']:[]));
const NAV=[['main.html','서비스안내'],['video.html','영상자료'],['join.html','서비스가입'],['request.html','접수 의뢰'],['box.html','보고서 수신함'],['coupon.html','쿠폰 수신함']],UT=[['faq.html','FAQ'],['login.html','로그인'],['cancel.html','서비스해지'],['refund.html','서비스환불'],['#','제휴쿠폰 전용']];
// 로그인 상태(프로토타입용): 창을 닫으면 풀림. box.html, coupon.html 의 문지기는 그 파일 머리에 있음
const LG={get on(){try{return sessionStorage.getItem('bba-login')==='1'}catch(e){return false}},set(v){try{v?sessionStorage.setItem('bba-login','1'):sessionStorage.removeItem('bba-login')}catch(e){}}};
if(LG.on||P.has('in'))UT[1]=['#logout','로그아웃'];
const here=location.pathname.split('/').pop(),L=a=>a.map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join('');
const tabs=D.tabs?D.tabs.split(',').map(t=>t.split(':')):[];
B.insertAdjacentHTML('afterbegin',`<header class="bar"><a href="main.html" aria-label="홈으로 이동"><img class="logo" alt="블랙박스분석" src="img/logo.png"></a><nav>${L(NAV)}</nav><div class="util">${L(UT)}</div><button class="burger" aria-label="메뉴" style="border:0;background:none;color:inherit"><i></i><i></i><i></i></button></header>
<div class="sh${tabs.length?' tabbed':''}${D.full?' nf':''}" style="--b:url(img/${D.img}.jpg)"><div class="im"></div><div class="dim"></div><div class="tx"><h1><i>${D.title}</i></h1><p>${D.sub}</p></div>${tabs.length?`<div class="tabs" role="tablist">${tabs.map(([k,t])=>`<button role="tab" id="t-${k}" aria-controls="${k}">${t}</button>`).join('')}</div>`:''}</div>`);
const main=Q('.sub');
if(main)main.insertAdjacentHTML('beforeend',`<footer class="foot"><nav><a href="main.html">서비스 안내</a><a href="faq.html">FAQ</a><a href="#">개인정보처리방침</a><a href="#">이용약관</a></nav><p>블랙박스 사고분석 웹 리뉴얼 시안 (포트폴리오용)<br>실제 서비스 화면이 아니며, 입력한 내용은 전송되거나 저장되지 않습니다.<br>실제 서비스: www.black-box.co.kr</p></footer>`);
B.insertAdjacentHTML('beforeend',`<div class="menu" hidden role="dialog" aria-label="메뉴"><div class="t"><a href="main.html"><img alt="블랙박스분석" src="img/logo.png"></a><button aria-label="메뉴 닫기"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4l16 16M20 4L4 20"/></svg></button></div><nav>${L(NAV)}</nav><p>교통사고에 대한 사고 재현, 사고 분석, 교통사고 시뮬레이션 제작, 사고결과 보고서 서비스를 제공하며, 분석 이후 다양한 상황에 맞춰 고객맞춤식 해결 프로세스를 제공합니다.</p><div class="u">${L(UT)}</div></div>`);
const CH='<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
QA('.q').forEach(q=>q.insertAdjacentHTML('beforeend',CH));
const motion=!ST&&window.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches;

// 탭
const show=(k,first)=>{tabs.forEach(([t])=>{const on=t===k,b=Q('#t-'+t);b.setAttribute('aria-selected',on);Q('#'+t).hidden=!on});
  if(motion&&!first){gsap.from('#'+k,{y:50,autoAlpha:0,duration:.8,ease:'power3.out',clearProps:'transform,opacity,visibility'});ScrollTrigger.refresh()}};
if(tabs.length){const ok=k=>tabs.some(t=>t[0]===k);show(ok(H())?H():D.first||tabs[0][0],true);
  tabs.forEach(([t])=>Q('#t-'+t).onclick=()=>{history.replaceState(0,'','#'+t);show(t)});addEventListener('hashchange',()=>ok(H())&&show(H()))}
// 접힘
const set=(li,open)=>{const a=Q('.a',li),q=Q('.q',li);q.setAttribute('aria-expanded',open);
  if(!motion)return li.classList.toggle('open',open);
  if(open){li.classList.add('open');gsap.fromTo(a,{height:0},{height:'auto',duration:.6,ease:'power3.out',clearProps:'height',onComplete:()=>ScrollTrigger.refresh()});const s=QA('.steps li',li);if(s.length)gsap.from(s.map(x=>Q('i',x)),{scale:.6,autoAlpha:0,duration:.6,stagger:.12,ease:'back.out(1.6)'})}
  else gsap.to(a,{height:0,duration:.45,ease:'power3.inOut',onComplete:()=>{li.classList.remove('open');gsap.set(a,{clearProps:'height'})}})};
QA('.acc>li').forEach(li=>{Q('.q',li).setAttribute('aria-expanded',li.classList.contains('open'));Q('.q',li).onclick=()=>set(li,!li.classList.contains('open'))});
// 상태 바꾸기: data-go="이름" 을 누르면 data-when 에 그 이름이 있는 묶음만 보임
const state=s=>QA('[data-when]').forEach(e=>e.hidden=!e.dataset.when.split(' ').includes(s));
if(Q('[data-when]')){const names=new Set(QA('[data-when]').flatMap(e=>e.dataset.when.split(' ')));state(names.has(H())?H():'default')}
const pop=(id,on)=>{const p=document.getElementById(id);p.hidden=!on;if(on&&!ST){p._from=document.activeElement;Q('button,a',p).focus();if(motion)gsap.from(p.firstElementChild,{y:40,autoAlpha:0,duration:.5,ease:'power3.out'})}else if(p._from)p._from.focus()};
if(H()&&document.getElementById(H())?.classList.contains('pop'))pop(H(),true);
document.addEventListener('click',e=>{const t=e.target.closest('[data-go],[data-pop],[data-close],a');if(!t)return;
  if(t.dataset.go){state(t.dataset.go);if(motion)gsap.from(QA('[data-when]:not([hidden])'),{y:40,autoAlpha:0,duration:.7,ease:'power3.out',clearProps:'transform,opacity,visibility'})}
  else if(t.dataset.pop)pop(t.dataset.pop,true);else if('close' in t.dataset)pop(t.closest('.pop').id,false);
  if(t.matches('a[href="#"]'))e.preventDefault()});
addEventListener('keydown',e=>{if(e.key==='Escape'){QA('.pop:not([hidden])').forEach(p=>pop(p.id,false));Q('.menu').hidden=true}});
// 세부 탭: 붙어 있는 동안 아래 선을 보이고, 붙은 채로 고르면 목록 처음으로 돌아감
const cats=QA('.cat'),stick=()=>cats.forEach(c=>{if(c.offsetParent)c.classList.toggle('stuck',scrollY>0&&c.getBoundingClientRect().top<=parseFloat(getComputedStyle(c).top)+1&&c.nextElementSibling.getBoundingClientRect().top<c.getBoundingClientRect().bottom+15)});
if(cats.length&&!ST){addEventListener('scroll',stick,{passive:true});addEventListener('resize',stick)}
const toList=c=>{if(c.classList.contains('stuck'))scrollTo(0,c.nextElementSibling.getBoundingClientRect().top+scrollY-c.offsetHeight-Q('.bar').offsetHeight-16)};
QA('.cat button').forEach(b=>b.onclick=()=>{const c=b.textContent,p=b.closest('[role=tabpanel]');QA('.cat button',p).forEach(x=>x.setAttribute('aria-pressed',x===b));QA('[data-c]',p).forEach(v=>v.hidden=c!=='전체'&&v.dataset.c!==c);toList(b.closest('.cat'));if(motion){gsap.from(QA('[data-c]:not([hidden])',p),{y:40,autoAlpha:0,duration:.6,stagger:.05,ease:'power3.out',clearProps:'transform,opacity,visibility'});ScrollTrigger.refresh()}});
QA('.terms').forEach(t=>{const a=Q('.all-ck',t),c=QA('li input',t);a.onchange=()=>c.forEach(x=>x.checked=a.checked);c.forEach(x=>x.onchange=()=>a.checked=c.every(y=>y.checked))});
QA('.chip button').forEach(b=>b.onclick=()=>b.parentNode.remove());
const menu=Q('.menu');Q('.burger').onclick=()=>{menu.hidden=false;Q('button',menu).focus();if(motion)gsap.from(QA('nav a',menu),{y:36,autoAlpha:0,duration:.6,stagger:.05,ease:'power3.out'})};Q('button',menu).onclick=()=>{menu.hidden=true;Q('.burger').focus()};
if(H()==='menu')menu.hidden=false;
document.addEventListener('submit',e=>e.preventDefault());
QA('a[href="#logout"]').forEach(x=>x.onclick=e=>{e.preventDefault();LG.set(false);location.href='main.html'});
if(here==='login.html'){const next=/^(box|coupon)\.html$/.test(P.get('next'))?P.get('next'):'main.html',fm=Q('.form');
  Q('.pill.full',fm).onclick=()=>{LG.set(true);location.href=next}}
// 메뉴: 내리면 숨고 올리면 흰 바탕
const bar=Q('.bar'),sh=Q('.sh');let last=0;
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-last)<4)return;bar.classList.toggle('hide',y>last&&y>120);bar.classList.toggle('solid',y>sh.offsetHeight-140);last=y},{passive:true});
// 움직임
if(motion){gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){const l=new Lenis();l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  gsap.timeline({defaults:{ease:'power3.out'}}).from('.sh .im',{scale:1.2,duration:2.2,ease:'power2.out'},0).from('.sh h1 i',{yPercent:110,duration:1.1},.2).from('.sh p',{y:28,autoAlpha:0,duration:1},.5).from('.tabs',{y:40,autoAlpha:0,duration:1},.65);
  if(main){const c={trigger:main,start:'top bottom',end:'top top',scrub:true};gsap.to('.sh .dim',{opacity:.6,ease:'none',scrollTrigger:{trigger:main,start:'top 75%',end:'top top',scrub:true}});gsap.to('.sh .tx',{yPercent:-60,ease:'none',scrollTrigger:{trigger:main,start:'top 75%',end:'top top',scrub:true}});
    QA('.vids>li,.sims>li,.cmp tbody tr,.pl>div,.cp').forEach((e,i)=>gsap.from(e,{y:60,autoAlpha:0,duration:.9,ease:'power3.out',clearProps:'transform,opacity,visibility',scrollTrigger:{trigger:e,start:'top 92%'}}))}
  addEventListener('load',()=>ScrollTrigger.refresh())}
