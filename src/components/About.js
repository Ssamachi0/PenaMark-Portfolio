import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section section-ruled">
      <Reveal className="wrap side-by-side">
        <h2>About me</h2>
        <div className="about">
          <img
            src="/profile-portrait.webp"
            width="420"
            height="525"
            loading="lazy"
            alt="Mark Kenneth Peña"
          />
          <div>
            <p className="project-lead">
              I&apos;m an IT student at STI College San Jose del Monte, and I want to
              become a web and game developer.
            </p>
            <p>
              I enjoy gaming and learning at my own pace. I&apos;m looking for an
              internship or entry-level role in software or web development.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
