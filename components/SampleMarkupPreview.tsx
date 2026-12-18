import Image from "next/image";

export function SampleMarkupPreview() {
  return <figure className="sample-card" id="sample">
    <a className="sample-plan-link" href="/sample-floor-plan.webp" aria-label="Open full-size floor plan">
      <Image src="/sample-floor-plan.webp" width={808} height={440} alt="Residential floor plan with room labels and dimensions." unoptimized/>
    </a>
    <figcaption className="sample-source">Sample floor plan · <a href="https://commons.wikimedia.org/wiki/File:Wilson_House_Ann_Arbor_HABS_drg2.jpg">Drawing source</a></figcaption>
  </figure>;
}
