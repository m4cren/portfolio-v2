import AssetImage from "@/components/asset-image";

export default function CabinetShowcase() {
  return (
    <div className="caseart">
      <div>
        <div className="label">System overview</div>
        <h2>From circuit<br />to application.</h2>
        <p>Raspberry Pi 4, ESP32-S3, custom electronics and intelligent software.</p>
      </div>
      <AssetImage asset="sauli-cabinet" alt="SAULI cabinet design render with open doors and compartment lighting, isolated from background" className="cabinet-render" />
      <span className="artnote" style={{"position": "absolute"}}>SAULI / CABINET RENDER</span>
    </div>
  );
}
