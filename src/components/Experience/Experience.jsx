import { experience, leadership, certifications } from "../../data/resumeData";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <span className="eyebrow">Track Record</span>
      <h2>Experience</h2>
      {experience.map((job) => (
        <div key={`${job.role}-${job.company}`} className="job">
          <div className="job-head">
            <h3>{job.role} — {job.company} <span className="job-loc">· {job.location}</span></h3>
            <span className="job-period">{job.period}</span>
          </div>
          <ul>
            {job.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      ))}

      <div className="sub-grid">
        <div>
          <span className="eyebrow">Leadership</span>
          <ul className="plain-list">
            {leadership.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
        <div>
          <span className="eyebrow">Certifications</span>
          <ul className="plain-list">
            {certifications.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
