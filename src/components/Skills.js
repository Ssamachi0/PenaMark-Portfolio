import Reveal from "./Reveal";
import { skills } from "../data/site";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal className="wrap side-by-side">
        <h2>Skills</h2>
        <dl className="facts skills">
          {skills.map((skill) => (
            <div key={skill.group}>
              <dt>{skill.group}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
