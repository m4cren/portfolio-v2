import Link from "next/link";

export default function ExpertiseContact() {
  return (
    <section className="contact">
      <div>
        <div className="label">Technical collaboration</div>
        <h2>Have a project in mind?</h2>
        <p>Open to discussing software, AI integration, embedded systems and low-voltage prototype development.</p>
      </div>
      <Link className="btn" href="/#contact">Get in touch ↗</Link>
    </section>
  );
}
