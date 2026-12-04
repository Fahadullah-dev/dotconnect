import { profile } from "../../data/resumeData";
import "./Footer.css";

export default function Footer() {
  return (
    <footer id="contact" className="footer reveal">
      <span className="eyebrow">Contact</span>
      <h2>Have an AI problem worth solving? <em>Let’s talk.</em></h2>
      <a className="footer-email" href={`mailto:${profile.email}`}>{profile.email}</a>
      <ul className="footer-links">
        <li><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
        <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
        <li><a href={`${import.meta.env.BASE_URL}contact.vcf`} download>Save contact card ↓</a></li>
      </ul>
      <p className="footer-note">© {new Date().getFullYear()} {profile.name} · Dubai, UAE</p>
    </footer>
  );
}
