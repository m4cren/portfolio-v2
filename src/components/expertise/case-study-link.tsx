import Link from "next/link";

export default function CaseStudyLink() {
  return (
    <div className="cap-proof">
      <div>
        <div className="label">Applied engineering / SAULI</div>
        <h3>See these disciplines working together.</h3>
        <p>Our Computer Engineering thesis combines embedded computing, custom electronics, AI integration and a full-stack web platform. Explore the architecture, design and development work.</p>
      </div>
      <Link className="btn secondary" href="/sauli">Explore SAULI ↗</Link>
    </div>
  );
}
