import Link from "next/link";
import ProjectCardVisual from "@/components/projects/project-card-visual";
import ProjectThumbnail, { type ProjectThumbnailImage } from "@/components/projects/project-thumbnail";
import { blooPop, projects } from "@/data/projects";

const sauliScreenshots = [
  {
    src: "/images/sauli/1-homepage.png",
    alt: "SAULI kiosk interface offering found-item scanning and item retrieval",
    width: 1501,
    height: 1048,
    layerClassName: "sauli-thumbnail-kiosk",
    sizes: "(max-width: 600px) 72vw, 38vw",
  },
  {
    src: "/images/sauli-cabinet.png",
    alt: "SAULI 3D cabinet render with illuminated storage compartments and open access doors",
    width: 1448,
    height: 1086,
    layerClassName: "sauli-thumbnail-cabinet",
    sizes: "(max-width: 600px) 62vw, 31vw",
  },
  {
    src: "/images/sauli/compartment-position.png",
    alt: "SAULI mobile interface showing a verified compartment position",
    width: 853,
    height: 1844,
    layerClassName: "sauli-thumbnail-mobile",
    sizes: "(max-width: 600px) 27vw, 13vw",
  },
] satisfies readonly ProjectThumbnailImage[];

export default function SelectedWork() {
  const equityOs = projects.find(project => project.slug === "equity-os")!;

  return (
    <section className="section" id="work">
      <div className="sectionhead">
        <div>
          <div className="label">Selected work</div>
          <h2>Work that connects.</h2>
        </div>
        <p>Engineering projects and professional software development experience.</p>
      </div>
      <article className="featured">
        <div className="featuretext">
          <div className="label">Featured thesis · 2026</div>
          <h2>SAULI.</h2>
          <h3>Secured Automated Unit for Lost Items</h3>
          <p>An AI-powered lost-and-found system developed as a multidisciplinary Computer Engineering thesis, integrating intelligent software, custom electronics and embedded hardware into a connected physical platform.</p>
          <div className="tags"><span className="tag">Embedded systems</span><span className="tag">IoT</span><span className="tag">PCB design</span><span className="tag">AI</span></div>
          <Link className="textlink" href="/sauli">Explore the engineering case study ↗</Link>
        </div>
        <Link aria-label="Explore SAULI" className="art sauli-interface-panel" href="/sauli">
          <ProjectThumbnail
            caption="SAULI / INTEGRATED HARDWARE & SOFTWARE"
            className="sauli-project-thumbnail"
            images={sauliScreenshots}
          />
        </Link>
      </article>
      <div className="workgrid">
        <article className="workcard">
          <ProjectCardVisual href="/experience/bloo-pop" project={blooPop} />
          <div className="label">Professional experience</div>
          <h3>Bloo Pop</h3>
          <p>Frontend development for a creator platform, including messaging, subscriptions, dashboards and user-facing features.</p>
          <Link className="textlink" href="/experience/bloo-pop">View experience ↗</Link>
        </article>
        <article className="workcard extra-work">
          <ProjectCardVisual href="/projects/equity-os" project={equityOs} />
          <div className="label">Personal project</div>
          <h3>Equity OS</h3>
          <p>A desktop financial-management and trading-journal application.</p>
          <Link className="textlink" href="/projects/equity-os">View project ↗</Link>
        </article>
      </div>
      <div className="all-work-link"><Link className="btn secondary" href="/projects">View all projects ↗</Link></div>
    </section>
  );
}
