const dlg=document.querySelector("#quote"),tradePick=document.querySelector("#trade-pick"),packagePick=document.querySelector("#package-pick"),out=document.querySelector("#quote-result"),fit=document.querySelector("#package-fit");
for(const [,name] of trades) tradePick.add(new Option(name,name));for(const [name] of everyFee) packagePick.add(new Option(name,name));
const detailBox=document.querySelector("#package-details"),scopeLine=document.querySelector("#trade-scope"),list=document.querySelector("#package-inclusions");
function sync(){
  const f=everyFee.find(f=>f[0]===packagePick.value);const unsure=packagePick.value==="not-sure";
  detailBox.hidden=!f;
  const tId=(trades.find(t=>t[1]===tradePick.value)||[""])[0];const qs=new URLSearchParams();if(tId)qs.set("trade",tId);if(f)qs.set("package",f[0]);document.querySelector("#open-written-quote").href="/get-quote"+(qs.toString()?"?"+qs:"");
  fit.textContent=f?f[2]:"";
  scopeLine.textContent=f&&scope[tradePick.value]?"Trade scope: "+scope[tradePick.value]:"";
  list.replaceChildren(...(f?inclusions[f[0]]:[]).map(value=>{const li=document.createElement("li");li.textContent=value;return li;}));
  out.textContent=unsure?"Scope review needed. No price assumed.":f?[tradePick.value,(f[0]+": "+f[1]+" ex GST")].filter(Boolean).join(" · "):"Choose a package to see its price.";
}
function quote(trade="",name=""){tradePick.value=trade;packagePick.value=name;sync();if(!dlg.open)dlg.showModal();}
document.querySelectorAll("[data-quote]").forEach(el=>el.addEventListener("click",()=>quote("",el.dataset.package||"")));tradePick.addEventListener("change",sync);packagePick.addEventListener("change",sync);
const tradeSlug={fitout:"fit-out",plaster:"plastering",render:"render-cladding"};
document.querySelector("#trade-grid").replaceChildren(...trades.map(([id,n,d])=>{const a=document.createElement("a");a.className="trade";a.href="/trades/"+(tradeSlug[id]||id);a.innerHTML='<img width="640" height="400" loading="lazy" src="/studio/img/'+id+'.webp" alt=""><span><strong>'+n+'</strong><small>'+d+'</small><em>Scope &amp; pricing →</em></span>';return a;}));
function pricing(mode){
  document.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode)));
  document.querySelector("#price-grid").replaceChildren(...fees[mode].map(([name,fee,fit,std])=>{
    const card=document.createElement("article");card.className="price-card has-badge";
    const badge=document.createElement("img");badge.className="tier-badge";badge.src="/studio/img/badges/"+name.toLowerCase().replace(/\s+/g,"-")+".webp";badge.alt="";badge.width=240;badge.height=240;badge.loading="lazy";
    const was=document.createElement("span");was.className="was";if(std){const s=document.createElement("s");s.textContent=std+(mode==="monthly"?" / month":"");was.append(/^From/.test(fee)?"Usually from ":"Usually ",s," · save 15%");}
    const title=document.createElement("h3");title.textContent=name;
    const price=document.createElement("strong");price.textContent=fee;
    const scopeFit=document.createElement("p");scopeFit.textContent=fit;
    const heading=document.createElement("h4");heading.className="inclusions-title";heading.textContent="What’s included";
    const list=document.createElement("ul");list.className="card-inclusions";
    list.replaceChildren(...inclusions[name].map(value=>{const row=document.createElement("li");row.textContent=value;return row;}));
    const preview=document.createElement("button");preview.type="button";preview.textContent="Preview package";preview.addEventListener("click",()=>quote("",name));
    const out=document.createElement("details");out.className="scope scope-exc";const sum=document.createElement("summary");const sl=document.createElement("span");sl.textContent="What’s not included";sum.append(sl);
    const ex=document.createElement("ul");ex.className="exc";ex.replaceChildren(...(exclusions[name]||[]).map(v=>{const li=document.createElement("li");li.textContent=v;return li;}));out.append(sum,ex);
    card.classList.add("has-scope");
    card.replaceChildren(badge,title,price,was,scopeFit,heading,list,out,preview);
    return card;
  }));
}
document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>pricing(b.dataset.mode)));pricing("once");
const heroTrade=document.querySelector("#hero-trade"),heroPackage=document.querySelector("#hero-package");
if(heroTrade&&heroPackage){
  for(const [id,name] of trades)heroTrade.add(new Option(name,id));
  for(const [name,fee] of everyFee)heroPackage.add(new Option(name+" · "+fee,name));
  const incBox=document.querySelector("#hero-inclusions"),incList=document.querySelector("#hero-inc-list"),incFit=document.querySelector("#hero-inc-fit");
  const showInc=()=>{const f=everyFee.find(f=>f[0]===heroPackage.value);if(!incBox)return;incBox.hidden=!f;incFit.textContent=f?f[2]:"";incList.replaceChildren(...(f?inclusions[f[0]]:[]).map(v=>{const li=document.createElement("li");li.textContent=v;return li;}));};
  heroPackage.addEventListener("change",showInc);showInc();
}
