import { useMemo, useState } from "react";
import Reveal from "./Reveal.jsx";
import { processSteps, profile, projects, skills, story } from "../data/content.js";

export function Marquee() {
  const items = [
    "Open to opportunities",
    "Design",
    "Development",
    "AI",
    "Research",
    "Prototyping",
  ];
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div className="marquee-half" key={half}>
            {row.map((item, i) => (
              <span key={i}>
                {item} <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HowIWork() {
  return (
    <section className="section">
      <Reveal>
        <p className="eyebrow">How I work</p>
        <h2>
          Start with the person,
          <br />
          not the pixels.
        </h2>
        <p className="lead">
          Before building a screen, I want to know who will use it, what they are
          trying to get done, and where they get stuck.
        </p>
      </Reveal>
      <ol className="process">
        {processSteps.map((step, i) => (
          <Reveal as="li" key={step} delay={i * 90}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {step}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Story() {
  return (
    <section className="section" id="story">
      <Reveal>
        <p className="eyebrow">The story so far</p>
        <h2>
          From curiosity
          <br />
          to craft.
        </h2>
      </Reveal>
      <div className="card-grid">
        {story.map((chapter, i) => (
          <Reveal as="article" className="card" key={chapter.title} delay={i * 110}>
            <span className="card-number">{String(i + 1).padStart(2, "0")}</span>
            <h3>{chapter.title}</h3>
            <p>{chapter.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Work() {
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.category))],
    []
  );
  const [active, setActive] = useState("All");
  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  // Gentle 3D tilt that follows the pointer across each project card.
  const handleTilt = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-x", `${(-y * 4).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${(x * 5).toFixed(2)}deg`);
  };
  const resetTilt = (e) => {
    e.currentTarget.style.setProperty("--tilt-x", "0deg");
    e.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section className="section" id="work">
      <Reveal>
        <p className="eyebrow">Selected work</p>
        <h2>Projects, one journey.</h2>
        <p className="lead">
          Replace each card in <code>src/data/content.js</code> with a real project.
        </p>
      </Reveal>

      <div className="filters">
        {categories.map((category) => (
          <button
            key={category}
            className={category === active ? "filter active" : "filter"}
            onClick={() => setActive(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="projects">
        {visible.map((project, i) => (
          <article
            className="project project-enter"
            key={`${active}-${project.title}`}
            style={{ animationDelay: `${i * 90}ms` }}
            onMouseMove={handleTilt}
            onMouseLeave={resetTilt}
          >
            <div className={`project-media tone-${project.tone}`}>
              <span>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="project-body">
              <p className="tag">
                {project.category} · {project.year}
              </p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="metrics">
                <li>
                  <strong>Result</strong> {project.result}
                </li>
                <li>
                  <strong>Built with</strong> {project.stack}
                </li>
              </ul>
              <a className="case-link" href={project.url}>
                Open project →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="section" id="skills">
      <Reveal>
        <p className="eyebrow">Skills</p>
        <h2>
          What I bring
          <br />
          to a team.
        </h2>
      </Reveal>
      <div className="card-grid">
        {skills.map((group, i) => (
          <Reveal className="card" key={group.group} delay={i * 110}>
            <h3>{group.group}</h3>
            <ul className="skill-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <Reveal>
        <p className="eyebrow light">
          Open to internships, freelance &amp; collaborations
        </p>
        <h2 className="footer-name">{profile.fullName}</h2>
        <p className="footer-role">
          {profile.role} · {profile.city}
        </p>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          {profile.socials.map((social) => (
            <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          ))}
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} {profile.fullName}. Built with React + Vite,
          hosted on GitHub Pages.
        </p>
      </Reveal>
    </footer>
  );
}
