import { ArrowDownRight, ArrowUpRight, Check, Clock3, Files, Tag, Zap } from "lucide-react";
import { PlanDrawing } from "./PlanDrawing";
const proof = [[Clock3,"48h standard","Eligible small jobs"],[Zap,"24h rush","Confirm availability"],[Files,"Colour-coded plans","See what was measured"],[Tag,"50% off first takeoff","Eligible jobs · up to A$250"]] as const;

export function Hero() {
  return <>
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span className="status-dot"/> Australian trade estimating <span className="eyebrow-divider"/> Trade-specific only</p>
          <h1>Stop quoting<br className="desktop"/> at <span>10pm.</span></h1>
          <p className="hero-lead">Clean markups and ready-to-send quotes in 48 hours.</p>
          <p className="hero-description">Send us your plans. We’ll measure and price just your trade so you can check the numbers and get your quote out. No whole-building estimates.</p>
          <div className="hero-actions">
            <a className="button primary" href="#upload">Upload your plans <ArrowDownRight size={20}/></a>
            <a className="button dark-outline" href="#pricing">See pricing <ArrowUpRight size={17}/></a>
          </div>
          <div className="hero-location"><Check size={15}/> Melbourne-based <span/> Serving subbies Australia-wide</div>
        </div>
        <div className="hero-figure" aria-label="Example marked-up slab drawing">
          <div className="figure-head"><span><span className="tiny-square"/> SAMPLE MARKUP</span><span className="figure-id">QT–101 / REV A</span></div>
          <PlanDrawing/>
          <div className="figure-foot"><div><span>01 / CONCRETE</span><strong>Ground floor slab</strong></div><div><span>MEASURED AREA</span><strong>96.0 <small>m²</small></strong></div></div>
          <div className="figure-micro"><span>01 — SCOPE MEASURED FROM PLANS</span><a href="#sample">Explore example <ArrowUpRight size={13}/></a></div>
        </div>
      </div>
    </section>
    <div className="proof-strip"><div className="wrap proof-grid">
      {proof.map(([Icon,title,copy])=><div className="proof-item" key={title}><Icon size={21}/><div><strong>{title}</strong><span>{copy}</span></div></div>)}
    </div></div>
  </>;
}
