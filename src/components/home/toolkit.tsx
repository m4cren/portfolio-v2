

export default function Toolkit() {
  return (
    <section className="section">
      <div className="sectionhead">
        <div>
          <div className="label">Technical toolkit</div>
          <h2>Technologies I work with.</h2>
        </div>
      </div>
      <div className="toolgrid">
        <div>
          <div className="label">Software</div>
          <p>TypeScript, JavaScript, Python, C/C++, React, Next.js, FastAPI</p>
        </div>
        <div>
          <div className="label">Embedded</div>
          <p>Raspberry Pi, ESP32, Arduino</p>
        </div>
        <div>
          <div className="label">Electronics</div>
          <p>KiCad, PCB design, circuit prototyping, SketchUp</p>
        </div>
        <div>
          <div className="label">Infrastructure &amp; AI</div>
          <p>Linux, Git, PostgreSQL, Supabase, Tailscale, Ollama</p>
        </div>
      </div>
    </section>
  );
}
