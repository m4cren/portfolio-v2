import ImageLightbox from "@/components/image-lightbox";

interface SoftwareInterface {
  title: string;
  description: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  layout: "landscape" | "portrait";
}

const interfaces = [
  {
    title: "Kiosk Interface",
    description: "A touchscreen interface that guides users through found-item registration and QR-based retrieval.",
    src: "/images/sauli/1-homepage.png",
    alt: "SAULI kiosk interface for registering found items and starting QR-based retrieval",
    width: 1501,
    height: 1048,
    layout: "landscape",
  },
  {
    title: "Mobile Interface",
    description: "A mobile interface that guides users to their assigned compartment following successful QR verification.",
    src: "/images/sauli/compartment-position.png",
    alt: "SAULI mobile retrieval interface showing the assigned cabinet compartment after QR verification",
    width: 853,
    height: 1844,
    layout: "portrait",
  },
] satisfies readonly SoftwareInterface[];

export default function SoftwareInterfaces() {
  return (
    <section className="section software-interfaces" id="software-interfaces">
      <div className="sectionhead">
        <div>
          <div className="label">Connected software experience</div>
          <h2>Software Interfaces</h2>
        </div>
        <p>A connected experience across the physical kiosk and mobile application, designed to simplify item deposits, identification, and secure retrieval.</p>
      </div>
      <div className="software-interface-grid">
        {interfaces.map(item => (
          <article className={`software-interface-card software-interface-card--${item.layout}`} key={item.title}>
            <ImageLightbox
              alt={item.alt}
              className={`interface-preview--${item.layout}`}
              height={item.height}
              sizes={item.layout === "landscape" ? "(max-width: 700px) 100vw, 68vw" : "(max-width: 700px) 72vw, 26vw"}
              src={item.src}
              title={item.title}
              width={item.width}
            />
            <div className="software-interface-copy">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
