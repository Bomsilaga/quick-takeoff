import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Clock3, Crosshair, Files, Tag, Zap } from "lucide-react";

const proof = [[Clock3,"48h standard","Eligible small jobs"],[Zap,"24h rush","Confirm availability"],[Files,"Colour-coded plans","See what was measured"],[Tag,"50% off first takeoff","Eligible jobs · up to A$250"]] as const;

export function Hero() {
  return <>
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span className="status-dot"/> Built for Australian subcontractors</p>
          <h1>You build it.<br/><span>We measure it.</span></h1>
          <p className="hero-lead">Trade takeoffs, marked-up plans and ready-to-send quotes.</p>
          <p className="hero-description">Send your plans. We measure and price your trade so you can check the numbers and get your quote out. Eligible small jobs in 48 hours.</p>
          <div className="hero-actions">
            <a className="button primary" href="#upload">Upload your plans <ArrowDownRight size={20}/></a>
            <a className="button dark-outline" href="#pricing">See pricing <ArrowRight size={17}/></a>
          </div>
          <p className="hero-location"><Crosshair size={16}/> Melbourne-based <span/> Australia-wide</p>
        </div>
        <figure className="hero-figure" aria-label="Sample takeoff: 96 square metres of concrete">
          <div className="figure-head"><span><span className="tiny-square"/> TAKEOFF / CONCRETE</span><span className="figure-id">QT–101 / REV A</span></div>
          <div className="hero-art">
            <Image src="/slab-takeoff-isometric.svg" width={570} height={299} alt="" priority unoptimized/>
          </div>
          <div className="figure-foot"><div><span>01 / ILLUSTRATIVE MARKUP</span><strong>Ground floor slab</strong></div><div><span>MEASURED AREA</span><strong>96.0 <small>m²</small></strong></div></div>
          <figcaption className="figure-micro"><span>QTY · DRAWING · REVISION</span><a href="#sample">Explore example <ArrowUpRight size={14}/></a></figcaption>
        </figure>
      </div>
    </section>
    <div className="proof-strip"><div className="wrap proof-grid">
      {proof.map(([Icon,title,copy])=><div className="proof-item" key={title}><span className="proof-icon"><Icon size={20}/></span><div><strong>{title}</strong><span>{copy}</span></div></div>)}
    </div></div>
  </>;
}
