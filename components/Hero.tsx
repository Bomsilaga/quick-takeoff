import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";


export function Hero() {
  return <>
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow offer-accent"><span className="status-dot"/> Launch offer <strong>10% off</strong></p>
          <h1>From plans to<br/><span>a quote you can send.</span></h1>
          <p className="hero-lead">Trade takeoffs and branded quotes for Australian subcontractors.</p>
          <p className="hero-description">See what was measured, use your own rates and send the quote when you’re happy with it. Eligible small jobs in 48 hours.</p>
          <div className="hero-actions">
            <a className="button primary" href="#pricing">See launch prices <ArrowRight size={18}/></a>
            <a className="inline-link hero-example" href="#sample">See sample plan <ArrowUpRight size={16}/></a>
          </div>
        </div>
        <figure className="hero-figure" aria-label="Residential floor plan">
          <div className="figure-head"><span><span className="tiny-square"/> SAMPLE DRAWING</span><span className="figure-id">QT–101</span></div>
          <div className="hero-art hero-plan-art"><Image src="/sample-floor-plan.webp" width={808} height={440} alt="Residential floor plan with dimensions and room labels." priority unoptimized/></div>
          <div className="figure-foot"><div><strong>Residential floor plan</strong></div><a className="inline-link" href="#sample">View plan <ArrowUpRight size={15}/></a></div>
        </figure>
      </div>
    </section>
  </>;
}
