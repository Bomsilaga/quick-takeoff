import { ArrowDownRight, FileCheck2, PenLine, UploadCloud } from "lucide-react";
const data=[
  [UploadCloud,"Upload your plans","Tell us your trade, the job size and when the tender’s due. A current drawing set gets us started."],
  [PenLine,"We measure and mark up","We confirm the fee, then measure your scope and price with your rates or clearly labelled benchmarks."],
  [FileCheck2,"Review and send","Check the markup, adjust the editable rates and send the client-ready quote when you’re happy with it."],
] as const;
export function HowItWorks(){
  return <section className="section how-section" id="how-it-works"><div className="wrap">
    <div className="section-heading split-heading">
      <div><p className="eyebrow section-kicker"><span>04</span> How it works</p><h2>Plans in. Quote out.</h2></div>
      <a className="inline-link" href="#upload">Start with your plans <ArrowDownRight size={17}/></a>
    </div>
    <div className="steps">{data.map(([Icon,title,copy],i)=><article key={title} className="step"><div><Icon size={25}/><span>0{i+1}</span></div><h3>{title}</h3><p>{copy}</p></article>)}</div>
  </div></section>;
}
