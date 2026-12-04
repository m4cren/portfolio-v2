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
        <div className="arrow">↕</div>
        <div className="node">Backend services<small>FastAPI · Supabase · Ollama</small></div>
        <div className="arrow">↕</div>
        <div className="archgrid">
          <div className="node">Raspberry Pi 4<small>Linux · Camera · GPIO · Kiosk</small></div>
          <div className="node">Door &amp; actuator circuits<small>Locks · Reed sensors · Buzzer</small></div>
        </div>
        <div className="arrow">↕ <small style={{"fontSize": "11px"}}>UART</small></div>
        <div className="node">ESP32-S3<small>Firmware · Sensors · Shift registers</small></div>
        <div className="arrow">↕</div>
        <div className="archgrid">
          <div className="node">Presence detection<small>HX711/load-cell integration</small></div>
          <div className="node">Compartment lighting<small>12 controlled channels</small></div>
        </div>
        <div className="note">Simplified architecture. Load-cell integration is still under development.</div>
      </div>
    </section>
  );
}
