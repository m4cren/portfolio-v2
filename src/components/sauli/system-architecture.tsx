function Connection({ label }: { label?: string }) {
  return (
    <div className="architecture-connection" aria-hidden="true">
      <svg viewBox="0 0 18 34">
        <path d="M9 2v30M5 6l4-4 4 4M5 28l4 4 4-4" />
      </svg>
      {label && <small>{label}</small>}
    </div>
  );
}

export default function SystemArchitecture() {
  return (
    <section className="section">
      <div className="sectionhead">
        <div>
          <div className="label">System architecture</div>
          <h2>How everything connects.</h2>
        </div>
      </div>
      <div className="architecture">
        <div className="node">Web application<small>Next.js · Vercel · Client / Kiosk / Admin</small></div>
        <Connection />
        <div className="node">Backend services<small>FastAPI · Supabase · Ollama</small></div>
        <Connection />
        <div className="archgrid">
          <div className="node">Raspberry Pi 4<small>Linux · Camera · GPIO · Kiosk</small></div>
          <div className="node">Door &amp; actuator circuits<small>Locks · Reed sensors · Buzzer</small></div>
        </div>
        <Connection label="UART" />
        <div className="node">ESP32-S3<small>Firmware · Sensors · Shift registers</small></div>
        <Connection />
        <div className="archgrid">
          <div className="node">Presence detection<small>HX711/load-cell integration</small></div>
          <div className="node">Compartment lighting<small>12 controlled channels</small></div>
        </div>
        <div className="note">Simplified architecture. Load-cell integration is still under development.</div>
      </div>
    </section>
  );
}
