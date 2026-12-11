import { ClipboardList, FileCheck2, FileSpreadsheet, Layers3 } from "lucide-react";
import { SampleMarkupPreview } from "./SampleMarkupPreview";
const items=[
  [Layers3,"Colour-coded PDF markups","Measured areas, lengths and counts tied back to their drawing and revision."],
  [FileSpreadsheet,"Editable takeoff & pricing","Excel + PDF, broken down by zone. Edit the rates, waste, labour, materials and margin."],
  [FileCheck2,"Client-ready quote","A clear quote in your trade’s branding, with inclusions and exclusions the builder can read."],
  [ClipboardList,"Assumptions & RFI checklist","A short list of gaps, queries and decisions you need to settle before you lock the price."],
] as const;
export function Deliverables(){
  return <section className="section neutral" id="deliverables"><div className="wrap">
    <div className="section-heading split-heading">
      <div><p className="eyebrow section-kicker"><span>02</span> The deliverables</p><h2>Not just a spreadsheet.</h2></div>
      <p>Four deliverables you can check, adjust and use. You see where each number came from and decide what goes into your quote.</p>
    </div>
    <div className="deliverable-grid">{items.map(([Icon,title,copy],i)=><article key={title} className="deliverable"><span className="feature-icon"><Icon size={21}/></span><span className="tile-index">0{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    <SampleMarkupPreview/>
  </div></section>;
}
