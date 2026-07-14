import { languages } from "../../data/resumeData";

export default function About() {
  return (
    <section id="about" className="section">
      <span className="eyebrow">About</span>
      <h2>Background</h2>
      <p style={{ color: "var(--text-dim)", lineHeight: 1.8, maxWidth: 680 }}>
        I work across AI model development and frontend engineering — from training
        PyTorch models on real datasets to debugging production UI. I care about
        shipping things that work end to end, not just demos.
      </p>
      <div style={{ marginTop: "2rem" }}>
        <span className="eyebrow">Languages</span>
        <p style={{ color: "var(--text-dim)" }}>{languages.join(" · ")}</p>
      </div>
    </section>
  );
}
