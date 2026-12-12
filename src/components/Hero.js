import { site } from "../data/site";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap">
        <h1>{site.name}</h1>
        <p className="hero-lead">
          I build web and mobile apps with React, and games with Unity.
        </p>
        <p className="hero-note">
          IT student in San Jose del Monte, Bulacan. Open to internships and
          entry-level developer roles.
        </p>
        <div className="actions">
          <a href="#projects" className="button">
            See my projects
          </a>
          <a href={site.github} className="button button-quiet">
            GitHub
          </a>
        </div>
      </div>
      <a href="#dreameater" className="hero-credit">
        Scene from my game, Dreameater
      </a>
    </section>
  );
}
