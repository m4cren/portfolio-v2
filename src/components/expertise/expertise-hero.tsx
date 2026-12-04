import Link from "next/link";

export default function ExpertiseHero() {
  return (
    <section className="cap-top">
      <div className="stage-grid" />
      <div className="stage-orbit" />
      <Link className="textlink" href="/#what-i-bring">← Back to portfolio</Link>
      <div className="label" style={{"marginTop": "28px"}}>SERVICES &amp; TECHNICAL CAPABILITIES</div>
      <h1 className="cap-title">What I bring<span>.</span><br /><span>From code to circuit.</span></h1>
      <p>Software, electronics and intelligent systems. Explore the technical services I can offer and the tools I use to build connected products.</p>
      <div className="cap-index"><Link href="/expertise#expertise-01">Software engineering ↗</Link><Link href="/expertise#expertise-02">AI integration ↗</Link><Link href="/expertise#expertise-03">Embedded systems ↗</Link><Link href="/expertise#expertise-04">Internet of Things ↗</Link><Link href="/expertise#expertise-05">Electronics &amp; PCB design ↗</Link><Link href="/expertise#expertise-06">Systems integration &amp; 3D design ↗</Link></div>
    </section>
  );
}
