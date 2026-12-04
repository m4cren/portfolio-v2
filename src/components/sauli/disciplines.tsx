const disciplines = [["Computer Engineering", "The foundation of SAULI: designing how computing devices, electronics, software and physical mechanisms work together.", ["System architecture", "Hardware–software integration"]],
  ["Embedded Systems", "Raspberry Pi-based kiosk and hardware services, paired with ESP32-S3 firmware for monitoring and control.", ["Raspberry Pi 4", "ESP32-S3", "C++", "Python", "UART"]],
  ["Electronics & Circuit Design", "Custom PCBs, power distribution, MOSFET switching, shift registers, sensor interfaces and actuator control.", ["KiCad", "PCB design", "HX711", "Load cells"]],
  ["Internet of Things", "Authenticated communication between the physical kiosk and backend services, enabling remote status monitoring and device management.", ["REST APIs", "Tailscale", "Telemetry"]],
  ["Software Engineering", "Client, kiosk and administration interfaces supported by backend services, authentication and persistent data.", ["Next.js", "FastAPI", "Supabase", "PostgreSQL"]],
  ["Artificial Intelligence", "Vision-language model integration for item analysis, visual attribute extraction and semantic matching.", ["Computer vision", "Ollama", "Vector search"]],
  ["Mechanical & Product Design", "Physical kiosk modeling, compartment layout, fabrication, ventilation and component placement.", ["SketchUp", "3D modeling", "Prototyping"]]] as const;

export default function Disciplines() {
  return (
    <div id="disciplines">
      {disciplines.map(([title, description, tags]) => (
        <article className="discipline" key={title}>
          <h3>{title}</h3><div><p>{description}</p><div className="tags">{tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>
        </article>
      ))}
    </div>
  );
}
