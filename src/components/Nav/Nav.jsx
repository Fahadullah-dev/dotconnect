import "./Nav.css";

const links = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

export default function Nav() {
  return (
    <nav className="nav">
      <span className="nav-brand">FA.</span>
      <div className="nav-links">
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
        ))}
      </div>
    </nav>
  );
}
