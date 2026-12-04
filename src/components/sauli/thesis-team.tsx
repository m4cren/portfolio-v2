const thesisTeam = [
  "Marc Rainier Reyes",
  "Kyle Brion",
  "Marcus Miciano",
  "Rodnny Morales",
] as const;

export default function ThesisTeam() {
  return (
    <section className="section thesis-team" aria-labelledby="thesis-team-heading">
      <div className="sectionhead">
        <div>
          <div className="label">Collaboration</div>
          <h2 id="thesis-team-heading">Thesis team</h2>
        </div>
        <p>SAULI is a collaborative Computer Engineering thesis developed by a team of researchers from Laguna State Polytechnic University — San Pablo City Campus.</p>
      </div>
      <ul className="thesis-team-list" aria-label="SAULI thesis team members">
        {thesisTeam.map(member => <li key={member}>{member}</li>)}
      </ul>
    </section>
  );
}
