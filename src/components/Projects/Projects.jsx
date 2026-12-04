import { projects } from "../../data/resumeData";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="section reveal">
      <span className="eyebrow">Selected work</span>
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((p, i) => {
          const [name, subtitle] = p.title.split(" — ");
          return (
            <article key={p.title} className={`project-card${p.featured ? " project-card--featured" : ""}`} style={{ "--i": i }}>
              <div className="project-visual" aria-hidden="true">
                <span className="project-figure">{p.figure}</span>
              </div>
              <div className="project-body">
                <span className="project-cat">{p.category}</span>
                <h3>{name}</h3>
                {subtitle && <p className="project-sub">{subtitle}</p>}
                <p>{p.description}</p>
                <span className="project-stack">{p.stack}</span>
                {p.link && (
                  <a className="project-link" href={p.link} target="_blank" rel="noopener noreferrer">
                    View on GitHub →
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
