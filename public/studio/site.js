(()=>{
// Mobile menu
const header=document.querySelector(".site-header"),toggle=header&&header.querySelector(".menu-toggle");
if(toggle){
  toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(open));header.classList.toggle("menu-open",open);});
  header.querySelectorAll(".drop-toggle").forEach(b=>b.addEventListener("click",()=>{const open=b.getAttribute("aria-expanded")!=="true";header.querySelectorAll(".drop-toggle").forEach(o=>{o.setAttribute("aria-expanded","false");o.parentElement.classList.remove("drop-open");});b.setAttribute("aria-expanded",String(open));b.parentElement.classList.toggle("drop-open",open);}));
  document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;header.querySelectorAll(".drop-open").forEach(li=>{li.classList.remove("drop-open");li.querySelector(".drop-toggle").setAttribute("aria-expanded","false");});if(header.classList.contains("menu-open")){header.classList.remove("menu-open");toggle.setAttribute("aria-expanded","false");toggle.focus();}});
  document.addEventListener("click",e=>{if(!e.target.closest(".has-drop"))header.querySelectorAll(".drop-open").forEach(li=>{li.classList.remove("drop-open");li.querySelector(".drop-toggle").setAttribute("aria-expanded","false");});});
}
// Rotating hero images (paused for reduced motion and when the tab is hidden)
const slides=[...document.querySelectorAll(".hero-slide")];
if(slides.length>1&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
  let i=0;setInterval(()=>{if(document.hidden)return;slides[i].classList.remove("is-on");i=(i+1)%slides.length;slides[i].classList.add("is-on");},6000);
}
})();
// Reveal sections as they scroll into view
(()=>{
if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;
const els=document.querySelectorAll("main section:not(.studio-hero):not(.page-hero), .quick-facts, .closing");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-in");io.unobserve(e.target);}}),{rootMargin:"0px 0px -8% 0px"});
els.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)return;el.classList.add("reveal");io.observe(el);});
})();
// Live takeoff: plays when in view, counts the schedule up, then loops.
(()=>{
const stages=document.querySelectorAll("[data-live]");if(!stages.length)return;
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt=(el,v)=>el.textContent=el.hasAttribute("data-money")?"A$"+Math.round(v).toLocaleString("en-AU"):v.toFixed(1);
stages.forEach(stage=>{
  const nums=[...stage.querySelectorAll("[data-count]")];
  if(reduced)return;
  let timers=[],visible=false,running=false;
  const count=(el,at)=>timers.push(setTimeout(()=>{const end=+el.dataset.count,t0=performance.now(),d=700;const tick=now=>{const k=Math.min(1,(now-t0)/d);fmt(el,end*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);},at));
  function play(){
    running=true;timers.forEach(clearTimeout);timers=[];
    stage.classList.remove("play","fade");void stage.offsetWidth;nums.forEach(el=>fmt(el,0));stage.classList.add("play");
    nums.forEach((el,i)=>count(el,el.hasAttribute("data-money")?8500:3100+i*900));
    timers.push(setTimeout(()=>stage.classList.add("fade"),13200));
    timers.push(setTimeout(()=>{running=false;if(visible)play();},14000));
  }
  new IntersectionObserver(es=>es.forEach(e=>{visible=e.isIntersecting;if(visible&&!running)play();}),{threshold:.35}).observe(stage);
});
})();
// Service icons draw in when their cards appear
(()=>{
const cards=document.querySelectorAll(".service-grid article");if(!cards.length||!("IntersectionObserver" in window))return;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-drawn");io.unobserve(e.target);}}),{threshold:.5});
cards.forEach(c=>io.observe(c));
})();
// Pricing cards: clicking anywhere on a card (except its buttons and links) opens what's included and not included.
document.addEventListener("click",e=>{const card=e.target.closest(".has-scope");if(!card||e.target.closest("a,button,summary,details,input,select,label"))return;const d=card.querySelector("details.scope");if(d)d.open=!d.open;});
