import { ArrowUpRight, MapPin } from "lucide-react";
import { Brand } from "./Header";
import { nav, site } from "@/lib/site";

export function Footer(){
  const hasContact=Boolean(site.phone || site.whatsapp || site.email);
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid">
      <div><Brand/><p>Trade takeoffs and client-ready quotes for Australian subbies.</p><span className="footer-location"><MapPin size={17}/> Melbourne · Australia-wide</span></div>
      <nav aria-label="Footer navigation"><h2>Explore</h2>{nav.map(([label,url])=><a href={url} key={url}>{label}</a>)}</nav>
      <div><h2>{hasContact?"Get in touch":"Quote preview"}</h2>
        {site.phone && <a href={"tel:"+site.phone.replace(/[ ()-]/g,"")}>{site.phone}</a>}
        {site.whatsapp && <a href={site.whatsapp}>WhatsApp Quick Takeoff</a>}
        {site.email && <a href={"mailto:"+site.email}>{site.email}</a>}
        <p className="abn">{site.abnLabel}</p>
        {!hasContact && <p>Explore the quote form using a sample plan. Live enquiries aren’t open yet.</p>}
        <a className="footer-cta" href="#upload">Try the quote form <ArrowUpRight size={16}/></a>
        <a href="#file-retention">File retention</a>
      </div>
    </div>
    <div className="footer-base"><span>© {new Date().getUTCFullYear()} {site.name} · <span className="abn">{site.abnLabel}</span></span><span>Single-trade estimating · AUD ex GST</span></div>
  </div></footer>;
}
