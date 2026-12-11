"use client";
import { useState } from "react";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { TradeSelector } from "./TradeSelector";
import { Deliverables } from "./Deliverables";
import { PricingSection, type PackageType } from "./PricingSection";
import { HowItWorks } from "./HowItWorks";
import { UploadQuoteForm } from "./UploadQuoteForm";
import { FAQ } from "./FAQ";
import { Footer } from "./Footer";

export function HomePage(){
  const [trade,setTrade]=useState("");
  const [jobSize,setJobSize]=useState("unsure");
  const [packageType,setPackageType]=useState<PackageType>("once-off");
  const [tier,setTier]=useState("");
  return <div id="top">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header/>
    <main id="main-content">
      <Hero/>
      <TradeSelector onTrade={setTrade}/>
      <Deliverables/>
      <PricingSection onSelect={(type,size,which)=>{setPackageType(type);setJobSize(size);setTier(which);}}/>
      <HowItWorks/>
      <UploadQuoteForm trade={trade} jobSize={jobSize} packageType={packageType} tier={tier} onTrade={setTrade} onJobSize={setJobSize} onPackageType={setPackageType} onTier={setTier}/>
      <FAQ/>
    </main>
    <Footer/>
  </div>;
}
