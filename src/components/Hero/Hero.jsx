import { profile } from "../../data/resumeData";
import "./Hero.css";

export default function Hero() {
  return (
    <header className="hero">
      <span className="eyebrow">Portfolio</span>
      <h1>{profile.name}</h1>
      <p className="hero-title">{profile.title}</p>
      <p className="hero-summary">{profile.summary}</p>
      <div className="hero-actions">
        <a className="btn btn--primary" href={`mailto:${profile.email}`}>Email me</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a className="btn" href={`${import.meta.env.BASE_URL}contact.vcf`} download>Save contact</a>
      </div>
      <div className="hero-meta">
        <span>{profile.location}</span>
      </div>
    </header>
  );
}
