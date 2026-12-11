import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import "./globals.css";

const description = "Melbourne-based quantity takeoffs, clean drawing markups and ready-to-send quotes for Australian subcontractors. One trade at a time.";
export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: "Quick Takeoff | Trade Takeoffs & Quotes for Australian Subbies",
  description,
  applicationName: site.name,
  alternates: {canonical:"/"},
  robots: site.indexable ? {index:true,follow:true} : {index:false,follow:false},
  openGraph: {type:"website",locale:"en_AU",siteName:site.name,title:"Quick Takeoff | We measure your trade.",description,url:"/"},
};
export default function RootLayout({children}: {children:ReactNode}) {
  return <html lang="en-AU"><body>{children}</body></html>;
}
