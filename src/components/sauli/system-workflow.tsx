export default function SystemWorkflow() {
  return (
    <section className="section">
      <div className="sectionhead">
        <div>
          <div className="label">Workflow</div>
          <h2>From found to returned.</h2>
        </div>
      </div>
      <div className="workflow">
        <div className="step"><h3>Capture</h3><p>Photograph the found item.</p></div>
        <div className="step"><h3>Identify</h3><p>Analyze its visual attributes.</p></div>
        <div className="step"><h3>Store</h3><p>Assign a compartment and monitor placement.</p></div>
        <div className="step"><h3>Retrieve</h3><p>Verify the claim and guide retrieval.</p></div>
      </div>
    </section>
  );
}
