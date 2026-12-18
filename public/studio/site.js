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
