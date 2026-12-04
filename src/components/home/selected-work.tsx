import Link from "next/link";
import AssetImage from "@/components/asset-image";
import ProjectCover from "@/components/projects/project-cover";
import { blooPop, projects } from "@/data/projects";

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
        <Link aria-label="Explore SAULI" className="art" href="/sauli"><AssetImage asset="sauli-cabinet" alt="SAULI cabinet design render with open doors and compartment lighting, isolated from background" className="cabinet-render" /><span className="artnote">SAULI / CABINET RENDER</span></Link>
      </article>
      <div className="workgrid">
        <article className="workcard">
          <ProjectCover project={blooPop} />
          <div className="label">Professional experience</div>
          <h3>Bloo Pop</h3>
          <p>Frontend development for a creator platform, including messaging, subscriptions, dashboards and user-facing features.</p>
          <Link className="textlink" href="/experience/bloo-pop">View experience ↗</Link>
        </article>
        <article className="workcard extra-work">
          <ProjectCover project={equityOs} />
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
