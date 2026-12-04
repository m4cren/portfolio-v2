import Link from "next/link";

export default function CaseHero() {
  return (
    <section className="casehero" id="sauli">
      <Link className="textlink" href="/#work">← Back to selected work</Link>
      <h1>SAULI.</h1>
      <div className="label" style={{"marginBottom": "16px"}}>Computer Engineering / Team thesis / 2026</div>
      <h2>Secured Automated Unit for Lost Items</h2>
      <p>An AI-powered, IoT-enabled lost-and-found management system designed to connect intelligent identification, secure physical storage and streamlined retrieval.</p>
      <div className="tags"><span className="tag">Cyber-physical system</span><span className="tag">Under development</span></div>
    </section>
  );
}
