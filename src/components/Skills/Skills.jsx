import { skills } from "../../data/resumeData";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <span className="eyebrow">Capabilities</span>
      <h2>Skills</h2>
      <div className="skills-grid">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="skills-group">
            <h3>{group}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
