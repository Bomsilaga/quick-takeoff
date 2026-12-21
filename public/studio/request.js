(()=>{
const form=document.getElementById("request-form");if(!form)return;
if(form.elements.t)form.elements.t.value=String(Date.now());
const tradeSel=document.getElementById("req-trade"),status=document.getElementById("request-status");
for(const [id,name] of trades)tradeSel.add(new Option(name,id));tradeSel.add(new Option("Other single trade","other"));
// Keep the trade chosen anywhere on the page in step with the request form.
const tradeAlias={"fit-out":"fitout",plastering:"plaster","render-cladding":"render"};
const tradeId=v=>{if(!v)return "";const t=trades.find(x=>x[0]===v||x[1]===v||x[0]===tradeAlias[v]);return t?t[0]:"";};
window.qtSetTrade=v=>{const id=tradeId(v);if(id)tradeSel.value=id;const h=document.getElementById("hero-trade");if(h&&id)h.value=id;};
// Prefill from links such as /get-quote?trade=tiling&package=Small
const q=new URLSearchParams(location.search),qt=q.get("trade"),qp=q.get("package");
if(tradeId(qt))tradeSel.value=tradeId(qt);else if(qt==="other")tradeSel.value="other";
const sizes={Small:"small",Medium:"medium",Large:"large"};
if(qp&&sizes[qp])form.elements.jobSize.value=sizes[qp];
else if(qp&&fees.monthly.some(f=>f[0]===qp))form.elements.packageType.value="retainer";
const heroTrade=document.getElementById("hero-trade");heroTrade&&heroTrade.addEventListener("change",()=>qtSetTrade(heroTrade.value));
// FAQ structured data, built from the visible answers so the two never drift apart.
const faq=[...document.querySelectorAll(".faq-list details")].map(d=>({"@type":"Question",name:d.querySelector("summary").textContent.trim(),acceptedAnswer:{"@type":"Answer",text:d.querySelector("p").textContent.trim()}}));
const faqTag=document.getElementById("faq-schema");if(faqTag&&faq.length)faqTag.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq});
function clear(){form.querySelectorAll(".field-error").forEach(e=>e.remove());form.querySelectorAll("[aria-invalid]").forEach(e=>e.removeAttribute("aria-invalid"));}
function mark(name,msg){const el=form.elements[name];if(!el)return;const input=el.length&&!el.tagName?el[0]:el;input.setAttribute("aria-invalid","true");const p=document.createElement("small");p.className="field-error";p.textContent=msg;(input.closest("label")||input).append(p);}
form.addEventListener("submit",async e=>{
  e.preventDefault();clear();status.className="request-status";
  const local={};for(const n of ["name","business","email","phone","trade"])if(!form.elements[n].value.trim())local[n]="Required.";
  const files=[...form.elements.plans.files],link=form.elements.plansLink.value.trim();if(link&&!/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(link))local.plansLink="Paste a full link starting with https://";if(!files.length){if(!link)local.plans="Upload your drawings or paste a link to them.";}else if(files.length>3)local.plans="Attach no more than three files.";else if(files.reduce((a,f)=>a+f.size,0)>3*1024*1024)local.plans="The combined size must be 3 MB or less.";
  if(Object.keys(local).length){for(const [k,v] of Object.entries(local))mark(k,v);status.textContent="Check the highlighted fields.";status.classList.add("bad");form.querySelector("[aria-invalid]")?.focus();return;}
  const btn=form.querySelector("button[type=submit]");btn.disabled=true;status.textContent="Sending your request…";
  try{
    const r=await fetch("/api/quote-request",{method:"POST",body:new FormData(form)});
    const j=await r.json().catch(()=>({}));
    if(r.ok&&j.ok){status.textContent=j.message||"Thanks, your request is in.";status.classList.add("good");form.reset();form.elements.t.value=String(Date.now());}
    else{if(j.fields)for(const [k,v] of Object.entries(j.fields))mark(k,v);status.textContent=j.message||"Something went wrong. Try again.";status.classList.add("bad");}
  }catch{status.textContent="Couldn’t reach the server. Check your connection and try again.";status.classList.add("bad");}
  finally{btn.disabled=false;}
});
})();
