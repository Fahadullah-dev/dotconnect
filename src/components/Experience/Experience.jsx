import { experience, leadership, certifications } from "../../data/resumeData";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section reveal">
      <span className="eyebrow">Track record</span>
      <h2>Experience</h2>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={`${job.role}-${job.company}`} className="job">
            <div className="job-head">
              <h3>{job.role} <span className="job-at">at {job.company}</span></h3>
              <span className="job-period">{job.period} · {job.location}</span>
            </div>
            <ul>
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>

      <div className="sub-grid">
        <div className="panel">
          <span className="eyebrow">Leadership</span>
          <ul className="plain-list">
            {leadership.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
        <div className="panel">
          <span className="eyebrow">Certifications</span>
          <ul className="plain-list">
            {certifications.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
