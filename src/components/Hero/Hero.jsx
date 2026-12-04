import { profile, skills } from "../../data/resumeData";
import "./Hero.css";

const tech = Object.values(skills).flat();

export default function Hero() {
  const initials = profile.name.split(" ").map((w) => w[0]).join("");
  return (
    <header className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-status"><span className="dot" aria-hidden="true" /> {profile.title} · {profile.location}</p>
          <h1>
            Building <em>agentic AI</em> that actually ships.
          </h1>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>Get in touch</a>
            <a className="btn" href="#projects">See projects</a>
            <a className="link" href={`${import.meta.env.BASE_URL}contact.vcf`} download>Save contact ↓</a>
          </div>
        </div>

        <figure className="portrait">
          <div className="portrait-frame">
            {profile.photo ? (
              <img src={`${import.meta.env.BASE_URL}${profile.photo}`} alt={`Portrait of ${profile.name}`} />
            ) : (
              <span className="portrait-mono" aria-hidden="true">{initials}</span>
            )}
            <div className="portrait-rings" aria-hidden="true" />
          </div>
          <figcaption>
            <span className="portrait-name">{profile.name}</span>
            <span className="portrait-role">AI & Computer Science, Murdoch Dubai ’26</span>
          </figcaption>
          <span className="badge badge--a">AWS Certified AI Practitioner</span>
          <span className="badge badge--b">2× Dubai AI Festival award</span>
        </figure>
      </div>

      <div className="marquee" aria-label="Technologies">
        <div className="marquee-track">
          {[...tech, ...tech].map((t, i) => (
            <span key={i} aria-hidden={i >= tech.length ? "true" : undefined}>{t}</span>
          ))}
        </div>
      </div>
    </header>
  );
}
