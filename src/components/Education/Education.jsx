import { education } from "../../data/resumeData";

export default function Education() {
  return (
    <section id="education" className="section">
      <span className="eyebrow">Education</span>
      <h2>{education.school}</h2>
      <p style={{ color: "var(--text-dim)" }}>{education.degree}</p>
      <p style={{ fontFamily: "var(--mono)", fontSize: "0.8rem", color: "var(--accent)" }}>
        {education.years} · {education.grad}
      </p>
      <div style={{ marginTop: "1.5rem" }}>
        <span className="eyebrow">Coursework</span>
        <p style={{ color: "var(--text-dim)" }}>{education.coursework.join(" · ")}</p>
      </div>
    </section>
  );
}
