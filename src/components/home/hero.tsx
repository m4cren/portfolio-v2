import Link from "next/link";
import AssetImage from "@/components/asset-image";
import HeroMotion from "@/components/hero-motion";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div>
        <div className="label">COMPUTER ENGINEERING</div>
        <h1>Engineering<br />across <span>hardware<br />&amp; software.</span></h1>
        <p className="intro">Computer Engineering student and software developer. I build AI-enabled applications, embedded systems and connected devices — from circuit design to intelligent software integration.</p>
        <div className="actions"><Link className="btn" href="/#work">Explore my work <span>↘</span></Link><a className="btn secondary" href="/documents/Rainier_Reyes_CV.pdf" target="_blank" rel="noopener noreferrer">View CV ↗</a></div>
      </div>
      <HeroMotion>
        <div className="stage-grid" />
        <div className="stage-orbit" />
        <div className="stage-plane pcb-plane">
          <div className="plane-label">PCB LAYOUT</div>
          <AssetImage priority asset="compartment-pcb" alt="SAULI compartment controller PCB layout in KiCad" />
        </div>
        <div className="stage-plane cad-plane">
          <div className="plane-label">MECHANICAL CAD</div>
          <AssetImage priority asset="mechanical-cad" alt="Mechanical mounting frame CAD model" />
        </div>
        <div className="stage-plane code-plane">
          <div className="plane-label">SOFTWARE &amp; AI</div>
          <AssetImage priority asset="software-code" alt="SAULI Python backend code for email notifications and project structure" />
        </div>
        <div className="stage-caption"><span>HARDWARE / SOFTWARE / AI</span></div>
      </HeroMotion>
    </section>
  );
}
