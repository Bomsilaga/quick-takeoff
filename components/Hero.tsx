import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";


export function Hero() {
  return <>
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span className="status-dot"/> Launch offer · 10% off</p>
          <h1>From plans to<br/><span>a quote you can send.</span></h1>
          <p className="hero-lead">Trade takeoffs and branded quotes for Australian subcontractors.</p>
          <p className="hero-description">See what was measured, use your own rates and send the quote when you’re happy with it. Eligible small jobs in 48 hours.</p>
          <div className="hero-actions">
            <a className="button primary" href="#pricing">See launch prices <ArrowRight size={18}/></a>
            <a className="inline-link hero-example" href="#sample">See a sample takeoff <ArrowUpRight size={16}/></a>
          </div>
        </div>
        <figure className="hero-figure" aria-label="Sample takeoff: 96 square metres of concrete">
          <div className="figure-head"><span><span className="tiny-square"/> TAKEOFF / CONCRETE</span><span className="figure-id">QT–101 / REV A</span></div>
          <div className="hero-art">
            <Image src="/slab-takeoff-isometric.svg" width={570} height={299} alt="" priority unoptimized/>
          </div>
          <div className="figure-foot"><div><span>01 / ILLUSTRATIVE MARKUP</span><strong>Ground floor slab</strong></div><div><span>MEASURED AREA</span><strong>96.0 <small>m²</small></strong></div></div>
          <figcaption className="figure-micro"><span>ILLUSTRATIVE EXAMPLE · REV A</span></figcaption>
        </figure>
      </div>
    </section>
  </>;
}
