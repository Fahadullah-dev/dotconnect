import { profile } from "../../data/resumeData";
import "./Hero.css";

export default function Hero() {
  return (
    <header className="hero">
      <span className="eyebrow">Portfolio</span>
      <h1>{profile.name}</h1>
      <p className="hero-title">{profile.title}</p>
      <p className="hero-summary">{profile.summary}</p>
      <div className="hero-meta">
        <span>{profile.location}</span>
        <span>{profile.email}</span>
        <span>{profile.linkedin}</span>
      </div>
    </header>
  );
}
