import DreamSlider from "./DreamSlider";
import Reveal from "./Reveal";
import { classProjects } from "../data/site";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2>Projects</h2>

        <Reveal className="project project-split">
          <div className="project-text">
            <h3>SaanPaw</h3>
            <p className="project-lead">
              A mobile app that helps San Jose del Monte residents report lost and
              found animals, match pet photos, and reach local shelters.
            </p>
            <dl className="facts">
              <div>
                <dt>Type</dt>
                <dd>Capstone project, team of 4</dd>
              </div>
              <div>
                <dt>My part</dt>
                <dd>
                  The first version of the front end: 23 app screens, plus a web
                  console for approving shelters and moderating reports. Reports
                  are limited to the city boundary.
                </dd>
              </div>
              <div>
                <dt>Testing</dt>
                <dd>Our team ran 197 test cases, and 93% passed</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>React Native (Expo), React, TypeScript</dd>
              </div>
            </dl>
            <a className="button" href="https://kkkk0715.github.io/SaanPaw-Demo-Project/">
              Try the live demo
            </a>
          </div>

          <figure className="saanpaw-media">
            <div className="saanpaw-stage">
              <img
                className="shot-console"
                src="/saanpaw/console.webp"
                width="1280"
                height="800"
                loading="lazy"
                alt="SaanPaw web console: counts of lost and found reports, shelter approvals, and a table of recent reports"
              />
              <img
                className="shot-phone"
                src="/saanpaw/app-home.webp"
                width="585"
                height="1266"
                loading="lazy"
                alt="SaanPaw app home screen: buttons to report a lost pet, report a found animal, match a photo, and browse shelters"
              />
            </div>
            <figcaption>The app and the web console, with sample data</figcaption>
          </figure>
        </Reveal>

        <Reveal className="project">
          <div id="dreameater" className="project-text dreameater-text">
            <div>
              <h3>
                <img
                  className="pixel dreameater-logo"
                  src="/dreameater/logo.png"
                  width="252"
                  height="52"
                  alt="Dreameater"
                />
              </h3>
              <p className="project-lead">
                A 2D horror game where you play the nightmare. Slip into
                children&apos;s dreams at a sleep clinic, turn them dark, and hide
                before the night nurse finds you.
              </p>
            </div>
            <dl className="facts">
              <div>
                <dt>My part</dt>
                <dd>
                  Design and programming: fear and dread meters, nurse patrols,
                  hiding spots, and a memory journal
                </dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>4 nights, 8 scenes, 3 endings, playable on Windows</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>Unity 2022, C#</dd>
              </div>
            </dl>
          </div>
          <DreamSlider />
        </Reveal>

        <Reveal className="class-projects">
          <h3>Class projects</h3>
          <ul className="rows">
            {classProjects.map((project) => (
              <li key={project.title}>
                <div>
                  <h4>
                    {project.link ? (
                      <a href={project.link}>{project.title}</a>
                    ) : (
                      project.title
                    )}
                  </h4>
                  <p>{project.detail}</p>
                </div>
                <span className="row-side">{project.made}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
