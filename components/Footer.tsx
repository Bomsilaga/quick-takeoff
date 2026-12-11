import { ArrowUpRight, MapPin } from "lucide-react";
import { Brand } from "./Header";
import { nav, site } from "@/lib/site";

export function Footer(){
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid">
      <div><Brand/><p>Trade takeoffs and quotes for subbies.<br/>No whole-building estimates.</p><span className="footer-location"><MapPin size={17}/> Melbourne · Australia-wide</span></div>
      <nav aria-label="Footer navigation"><h2>Explore</h2>{nav.map(([label,url])=><a href={url} key={url}>{label}</a>)}</nav>
      <div><h2>Get in touch</h2>
        {site.phone?<a href={"tel:"+site.phone.replace(/[ ()-]/g,"")}>{site.phone}</a>:<p>Phone / WhatsApp: [PHONE]</p>}
        {site.email?<a href={"mailto:"+site.email}>{site.email}</a>:<p>quotes@quicktakeoff.com.au <span className="muted">(planned)</span></p>}
        <p>ABN: {site.abn||"[ABN]"}</p>
        <a className="footer-cta" href="#upload">Upload plans <ArrowUpRight size={16}/></a>
      </div>
    </div>
    <div className="footer-base"><span>© {new Date().getUTCFullYear()} Quick Takeoff.</span><span>Single-trade estimating · AUD ex GST</span></div>
  </div></footer>;
}
