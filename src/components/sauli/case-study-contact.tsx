import Link from "next/link";

export default function CaseStudyContact() {
  return (
    <section className="section contact">
      <div>
        <div className="label">SAULI / 2026</div>
        <h2 style={{"marginTop": "10px"}}>Engineering in practice.</h2>
      </div>
      <Link className="btn secondary" href="/">← Back to portfolio</Link>
    </section>
  );
}
