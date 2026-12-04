import { profile } from "../../data/resumeData";
import "./Footer.css";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <span className="eyebrow">Contact</span>
      <h2>Let's talk</h2>
      <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
      <p><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></p>
      <p><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></p>
      <p><a href={`${import.meta.env.BASE_URL}contact.vcf`} download>Save contact card</a></p>
      <p className="footer-note">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  );
}
