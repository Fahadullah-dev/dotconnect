import { useEffect, useState } from "react";
import "./Nav.css";

const links = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav className="nav" aria-label="Primary">
      <a className="nav-brand" href="#main">fa<span>.</span></a>
      <div className="nav-links">
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className={active === l.toLowerCase() ? "is-active" : undefined}
            aria-current={active === l.toLowerCase() ? "true" : undefined}
          >
            {l}
          </a>
        ))}
      </div>
    </nav>
  );
}
