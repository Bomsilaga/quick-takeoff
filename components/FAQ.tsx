import { Plus } from "lucide-react";
import { faqs } from "@/lib/catalog";

export function FAQ(){
  return <section className="section neutral" id="faq"><div className="wrap faq-layout">
    <div className="section-heading"><p className="eyebrow section-kicker"><span>06</span> FAQ</p><h2>Before you<br/>send plans.</h2><p>Know the scope, rates and turnaround before you commit.</p></div>
    <div className="faq-list">{faqs.map(({q,a})=><details key={q}><summary>{q}<Plus size={20} aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
  </div></section>;
}
