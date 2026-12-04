import Link from "next/link";

export default function Background() {
  return (
    <section className="section" id="about">
      <div className="sectionhead">
        <div>
          <div className="label">Background</div>
          <h2>Experience &amp; education.</h2>
        </div>
      </div>
      <div className="experience">
        <div><h3>Frontend Developer</h3><p>Bloo Pop · Freelance<br />September 2025 – Present</p></div>
        <div>
          <p>Software development within a web-based creator platform.</p>
          <ul>
            <li>Application features and responsive interfaces</li>
            <li>Integration, debugging and workflow improvements</li>
            <li>Collaborative development using version control</li>
          </ul>
          <Link className="textlink" href="/experience/bloo-pop">View experience ↗</Link>
        </div>
      </div>
      <div className="experience">
        <div><h3>BS Computer Engineering</h3><p>Laguna State Polytechnic University<br /></p></div>
        <div><p>Practical experience in software development, electronics, embedded computing and interdisciplinary systems development.</p></div>
      </div>
    </section>
  );
}
