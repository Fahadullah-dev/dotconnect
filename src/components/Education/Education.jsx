import { education } from "../../data/resumeData";

export default function Education() {
  return (
    <section id="education" className="section reveal">
      <span className="eyebrow">Education</span>
      <div className="panel edu">
        <div>
          <h2>{education.school}</h2>
          <p className="lede">{education.degree}</p>
        </div>
        <p className="edu-years">{education.years}<br />{education.grad}</p>
        <ul className="chips" aria-label="Coursework">
          {education.coursework.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>
    </section>
  );
}
