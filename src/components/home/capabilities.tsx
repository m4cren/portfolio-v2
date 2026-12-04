import Link from "next/link";

export default function Capabilities() {
  return (
    <section className="cap-dark cap-preview" id="what-i-bring">
      <div className="cap-head">
        <div>
          <div className="label">Capabilities</div>
          <h2>What I bring<span>.</span></h2>
        </div>
        <p>I connect software and AI with the electronics and physical design that make connected systems work. Explore the services, skills and design studies behind these capabilities.</p>
      </div>
      <div className="cap-cards"><Link className="cap-card" href="/expertise#expertise-01">
        <div className="cap-icon"><span>SOFTWARE DEVELOPMENT</span><span>↗</span></div>
        <h3>Software engineering</h3>
        <p>Full-stack applications that turn business requirements into usable digital products.</p>
        <span className="cap-link">Explore services &amp; skills →</span>
      </Link><Link className="cap-card" href="/expertise#expertise-02">
        <div className="cap-icon"><span>AI-ENABLED APPLICATIONS</span><span>↗</span></div>
        <h3>AI integration</h3>
        <p>Bring practical intelligence into existing applications and connected systems.</p>
        <span className="cap-link">Explore services &amp; skills →</span>
      </Link><Link className="cap-card" href="/expertise#expertise-03">
        <div className="cap-icon"><span>FIRMWARE &amp; DEVICE CONTROL</span><span>↗</span></div>
        <h3>Embedded systems</h3>
        <p>Develop firmware and Linux-based control software for physical devices.</p>
        <span className="cap-link">Explore services &amp; skills →</span>
      </Link><Link className="cap-card" href="/expertise#expertise-04">
        <div className="cap-icon"><span>CONNECTED DEVICES</span><span>↗</span></div>
        <h3>Internet of Things</h3>
        <p>Connect devices to applications for monitoring and coordinated automation.</p>
        <span className="cap-link">Explore services &amp; skills →</span>
      </Link><Link className="cap-card" href="/expertise#expertise-05">
        <div className="cap-icon"><span>CIRCUIT DESIGN</span><span>↗</span></div>
        <h3>Electronics &amp; PCB design</h3>
        <p>Translate low-voltage hardware requirements into circuit designs and prototypes.</p>
        <span className="cap-link">Explore services &amp; skills →</span>
      </Link><Link className="cap-card" href="/expertise#expertise-06">
        <div className="cap-icon"><span>INTEGRATED SYSTEMS</span><span>↗</span></div>
        <h3>Systems integration &amp; 3D design</h3>
        <p>Coordinate hardware, software and mechanical components into a functional prototype.</p>
        <span className="cap-link">Explore services &amp; skills →</span>
      </Link></div>
      <div className="cap-bottom"><p>Available for freelance projects and technical collaboration.</p><Link className="btn" href="/expertise">View all capabilities &amp; services ↗</Link></div>
    </section>
  );
}
