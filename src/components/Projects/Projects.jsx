import { projects } from "../../data/resumeData";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <span className="eyebrow">Selected Work</span>
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((p) => (
          <article key={p.title} className="project-card">
            <h3>{p.title}</h3>
            <span className="project-stack">{p.stack}</span>
            <p>{p.description}</p>
            {p.link && (
              <a className="project-link" href={p.link} target="_blank" rel="noopener noreferrer">
                View on GitHub →
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
