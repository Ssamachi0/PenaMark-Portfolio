import Reveal from "./Reveal";
import { achievements, experience } from "../data/site";

function Rows({ items }) {
  return (
    <ul className="rows">
      {items.map((item) => (
        <li key={item.title}>
          <div>
            <h4>{item.title}</h4>
            <p>{item.detail}</p>
          </div>
          {item.date && <span className="row-side">{item.date}</span>}
        </li>
      ))}
    </ul>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section section-tint">
      <Reveal className="wrap two-lists">
        <div>
          <h2>Achievements</h2>
          <Rows items={achievements} />
        </div>
        <div>
          <h2>Experience and education</h2>
          <Rows items={experience} />
        </div>
      </Reveal>
    </section>
  );
}
