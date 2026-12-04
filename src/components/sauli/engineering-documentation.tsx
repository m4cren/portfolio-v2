import ImagePreview from "@/components/image-preview";

export default function EngineeringDocumentation() {
  return (
    <section className="section">
      <div className="sectionhead">
        <div>
          <div className="label">Engineering documentation</div>
          <h2>Design. Build. Validate.</h2>
        </div>
      </div>
      <div className="docs">
        <article className="doc"><ImagePreview asset="sauli-cabinet" title="Physical system" alt="SAULI cabinet render showing storage compartments, access doors and item capture area" /><h3>Physical system</h3><p>Cabinet design render showing storage compartments, access doors and item capture area.</p></article>
        <article className="doc"><ImagePreview asset="mechanical-assembly" title="Mechanical & electronics integration" alt="SAULI mechanical and electronics CAD assembly" /><h3>Mechanical &amp; electronics integration</h3><p>CAD assembly showing fans, mounting structure and circuit board placement.</p></article>
        <article className="doc"><ImagePreview asset="main-pcb" title="Main control board" alt="SAULI main control board PCB routing in KiCad" /><h3>Main control board</h3><p>KiCad PCB routing for power distribution, lighting, locks and control connections.</p></article>
        <article className="doc"><ImagePreview asset="compartment-pcb" title="Compartment controller board" alt="SAULI compartment controller board PCB routing in KiCad" /><h3>Compartment controller board</h3><p>KiCad PCB routing for compartment monitoring, sensor interfaces and lighting control.</p></article>
        <article className="doc"><ImagePreview asset="software-code" title="Software platform" alt="SAULI Python backend source and service structure" /><h3>Software platform</h3><p>Python backend source showing notification handling and service organization.</p></article>
      </div>
    </section>
  );
}
