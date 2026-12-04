import { languages, stats } from "../../data/resumeData";

export default function About() {
  return (
    <section id="about" className="section reveal">
      <div className="split">
        <div>
          <span className="eyebrow">About</span>
          <h2>From PyTorch notebooks to production UI.</h2>
        </div>
        <div>
          <p className="lede">
            I work across AI model development and product engineering: training models on real
            datasets, wiring up MCP servers and agent workflows, and debugging the frontend that
            people actually touch. I care about shipping things that work end to end, not just demos.
          </p>
          <ul className="chips" aria-label="Languages">
            {languages.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
      </div>
      <dl className="stats">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
