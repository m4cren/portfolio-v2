import Link from "next/link";
import AssetImage from "@/components/asset-image";

export default function IntegratedStudy() {
  return (
    <section aria-labelledby="study-heading" className="integrated-study">
      <div className="study-head">
        <div>
          <div className="label">Design approach</div>
          <h2 id="study-heading">Three disciplines. One connected system.</h2>
        </div>
        <p>The hero illustrates how I approach engineering: design the physical structure, develop the electronics, and bring the system to life through software and AI.</p>
      </div>
      <div className="study-grid">
        <article className="study-card cad">
          <div className="study-image"><AssetImage asset="mechanical-cad" alt="Mechanical mounting frame CAD model" /></div>
          <div className="study-body">
            <div className="label">Mechanical CAD</div>
            <h3>Design the physical system.</h3>
            <p>3D modeling for component placement, mounting structures and practical hardware integration.</p>
            <div className="study-links"><Link href="/expertise#expertise-06">Systems integration &amp; 3D design ↗</Link></div>
          </div>
        </article>
        <article className="study-card pcb">
          <div className="study-image"><AssetImage asset="main-pcb" alt="SAULI main control board routing in KiCad" /></div>
          <div className="study-body">
            <div className="label">Electronics</div>
            <h3>Make hardware work.</h3>
            <p>Circuit schematics and PCB layouts for low-voltage control, signal routing and sensor interfaces.</p>
            <div className="study-links"><Link href="/expertise#expertise-05">Electronics &amp; PCB design ↗</Link></div>
          </div>
        </article>
        <article className="study-card code">
          <div className="study-image"><AssetImage asset="software-code" alt="SAULI Python backend code and repository structure" /></div>
          <div className="study-body">
            <div className="label">Software &amp; AI</div>
            <h3>Bring intelligence to the system.</h3>
            <p>Applications, APIs and embedded control connect physical devices to digital workflows. AI integration adds image understanding and semantic matching.</p>
            <div className="study-links"><Link href="/expertise#expertise-01">Software engineering ↗</Link><Link href="/expertise#expertise-02">AI integration ↗</Link></div>
            <small>SAULI backend code</small>
          </div>
        </article>
      </div>
    </section>
  );
}
