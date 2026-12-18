const sel=(id)=>document.getElementById(id);const t=sel("trade"),p=sel("package"),first=sel("first"),all=[...fees.once,...fees.monthly];
for(const [,n] of trades)t.add(new Option(n,n));for(const [n] of all)p.add(new Option(n,n));
const args=new URLSearchParams(location.search);const initialTrade=args.get("trade"),initialPackage=args.get("package");
if(trades.some(x=>x[1]===initialTrade))t.value=initialTrade;
if(all.some(x=>x[0]===initialPackage)||initialPackage==="not-sure")p.value=initialPackage;
sel("prepared-date").textContent=new Intl.DateTimeFormat("en-AU",{dateStyle:"long",timeZone:"Australia/Melbourne"}).format(new Date());
function renderQuote(){
 const f=all.find(x=>x[0]===p.value), once=fees.once.some(x=>x[0]===p.value), large=p.value==="Large";
 const ready=Boolean(f&&t.value&&(!once||first.checked)&&!large);
 sel("for-value").textContent=sel("customer").value.trim()||"Not entered";
 sel("project-value").textContent=sel("project").value.trim()||"Not entered";
 sel("trade-value").textContent=t.value||"Not selected";
 sel("eligibility").hidden=!once;
 sel("quote-status").textContent=ready?"Package fee quoted · drawing scope to be confirmed":"Price to be confirmed";
 sel("item-name").textContent=f?f[0]:p.value==="not-sure"?"Custom estimating scope":"Package not selected";
 sel("item-fee").textContent=ready?f[1]:"To be confirmed";
 sel("total-fee").textContent=ready?f[1]:"To be confirmed";
 sel("fee-note").textContent=!f?"Select a package or request a scope review.":large?(first.checked?"First-job pricing starts at A$715.50 ex GST, subject to scope review.":"Large scopes need a drawing review. Eligible first jobs start at A$715.50 ex GST."):once?first.checked?"First-job offer applied. Based on the published package scope.":"Published first-job price: "+f[1]+" ex GST. Returning-customer pricing is confirmed after scope review.": "Monthly plan fee shown per month. No subscription is started here.";
 sel("quote-coverage").hidden=!f;
 sel("written-fit").textContent=f?f[2]:"";
 sel("written-trade").textContent=t.value&&scope[t.value]?"Trade scope: "+scope[t.value]:"";
 sel("written-inclusions").replaceChildren(...(f?inclusions[f[0]]:[]).map(x=>{const item=document.createElement("li");item.textContent=x;return item;}));
}
for(const id of ["customer","project","trade","package","first"])sel(id).addEventListener("input",renderQuote);
sel("print-quote").addEventListener("click",()=>window.print());renderQuote();