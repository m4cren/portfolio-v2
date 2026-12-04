export default function ServiceDetails() {
  return (
    <div className="service-grid">
      <article className="service-detail" id="expertise-01">
        <div className="label">Software development</div>
        <h2>Software engineering</h2>
        <p>Full-stack applications that turn business requirements into usable digital products.</p>
        <ul>
          <li>Web applications &amp; dashboards</li>
          <li>REST API development &amp; integrations</li>
          <li>Authentication, database design &amp; debugging</li>
        </ul>
        <div className="stack">
          <div className="label">Technologies &amp; tools</div>
          <p>TypeScript · React · Next.js · Python · FastAPI · PostgreSQL</p>
        </div>
      </article>
      <article className="service-detail" id="expertise-02">
        <div className="label">AI-enabled applications</div>
        <h2>AI integration</h2>
        <p>Bring practical intelligence into existing applications and connected systems.</p>
        <ul>
          <li>Vision-language model integration</li>
          <li>Image analysis &amp; structured data extraction</li>
          <li>Semantic search, embeddings &amp; matching</li>
        </ul>
        <div className="stack">
          <div className="label">Technologies &amp; tools</div>
          <p>Ollama · Python · FastAPI · pgvector</p>
        </div>
      </article>
      <article className="service-detail" id="expertise-03">
        <div className="label">Firmware &amp; device control</div>
        <h2>Embedded systems</h2>
        <p>Develop firmware and Linux-based control software for physical devices.</p>
        <ul>
          <li>ESP32 and Raspberry Pi programming</li>
          <li>GPIO, UART and peripheral integration</li>
          <li>Sensor monitoring, calibration &amp; actuator logic</li>
        </ul>
        <div className="stack">
          <div className="label">Technologies &amp; tools</div>
          <p>C/C++ · Python · PlatformIO · Linux · GPIO · UART</p>
        </div>
      </article>
      <article className="service-detail" id="expertise-04">
        <div className="label">Connected devices</div>
        <h2>Internet of Things</h2>
        <p>Connect devices to applications for monitoring and coordinated automation.</p>
        <ul>
          <li>Device-to-server communication</li>
          <li>Telemetry and remote status dashboards</li>
          <li>Network configuration &amp; device integration</li>
        </ul>
        <div className="stack">
          <div className="label">Technologies &amp; tools</div>
          <p>REST APIs · Tailscale · Supabase · Linux</p>
        </div>
      </article>
      <article className="service-detail" id="expertise-05">
        <div className="label">Circuit design</div>
        <h2>Electronics &amp; PCB design</h2>
        <p>Translate low-voltage hardware requirements into circuit designs and prototypes.</p>
        <ul>
          <li>Schematic capture &amp; PCB layout</li>
          <li>Sensor interfaces, MOSFET switching &amp; shift registers</li>
          <li>Prototype testing &amp; fabrication-ready Gerber exports</li>
        </ul>
        <div className="stack">
          <div className="label">Technologies &amp; tools</div>
          <p>KiCad · HX711 · MOSFETs · 74HC595</p>
        </div>
      </article>
      <article className="service-detail" id="expertise-06">
        <div className="label">Integrated systems</div>
        <h2>Systems integration &amp; 3D design</h2>
        <p>Coordinate hardware, software and mechanical components into a functional prototype.</p>
        <ul>
          <li>System architecture &amp; interface planning</li>
          <li>CAD modeling &amp; physical component placement</li>
          <li>End-to-end debugging and workflow testing</li>
        </ul>
        <div className="stack">
          <div className="label">Technologies &amp; tools</div>
          <p>SketchUp · Git · systemd · Hardware–software integration</p>
        </div>
      </article>
    </div>
  );
}
