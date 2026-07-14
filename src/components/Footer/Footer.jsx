import { profile } from "../../data/resumeData";
import "./Footer.css";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <span className="eyebrow">Contact</span>
      <h2>Let's talk</h2>
      <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
      <p>{profile.phone}</p>
      <p>{profile.linkedin}</p>
      <p className="footer-note">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  );
}
