export default function AiIntegration() {
  return (
    <section className="section ai-section" id="sauli-ai">
      <div className="sectionhead">
        <div>
          <div className="label">AI integration</div>
          <h2>Intelligence, built into the workflow.</h2>
        </div>
        <p>AI as an application capability, not just a standalone chatbot.</p>
      </div>
      <div className="ai-feature">
        <div className="ai-copy">
          <div className="label">SAULI / INTELLIGENT ITEM MATCHING</div>
          <h3>From visual evidence to a possible match.</h3>
          <p>The kiosk captures front and back images. A vision-language model analyzes visible item attributes and returns structured information that supports matching with missing-item reports.</p>
          <div className="tags"><span className="tag">Ollama</span><span className="tag">Vision-language models</span><span className="tag">FastAPI</span><span className="tag">Semantic search</span></div>
        </div>
        <div className="ai-flow">
          <div className="ai-row">
            <div><strong>Visual input</strong><small>Front and back item photographs</small></div>
          </div>
          <div className="ai-row">
            <div><strong>AI analysis</strong><small>Item type, color and distinguishing attributes</small></div>
          </div>
          <div className="ai-row">
            <div><strong>Structured data &amp; matching</strong><small>Candidate lost-item records via semantic similarity</small></div>
          </div>
          <div className="ai-row">
            <div><strong>Human verification</strong><small>Review the possible match before retrieval</small></div>
          </div>
        </div>
      </div>
      <p className="ai-note">Conceptual workflow for the thesis prototype. AI integration is not a claim of model training or independently validated recognition accuracy.</p>
    </section>
  );
}
