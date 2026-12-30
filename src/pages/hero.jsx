import { Link } from "react-router-dom";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { Figure, ProjectScene } from "../components";
import experiences from "../data/experiences.json";
import profile from "../data/profile.json";
import projects from "../data/projects.json";

const featured = ["AI Reference Architecture", "COBOL→Java Automation", "Ultra-Storefront"].map((name) =>
  projects.find((p) => p.name === name)
);

const months = (text) => {
  const d = text === "Current" ? new Date() : new Date(`1 ${text}`);
  return d.getFullYear() * 12 + d.getMonth();
};
const roles = [...experiences].reverse();

export default function Hero() {
  return (
    <>
      <div data-story>
        <section className="scene hero" data-scene>
          <div className="scene-text">
            <h1>
              {profile.fullName.split(" ").map((word) => (
                <span key={word}>{word} </span>
              ))}
            </h1>
            <p className="lead">I build scalable web &amp; AI-driven platforms.</p>
            <p>
              Full Stack Software Engineer with 7+ years of experience. Proficient in React, Angular,
              Node.js, MongoDB, MySQL, and DSA. I focus on building reliable systems, delightful UI, and
              practical automation using LLMs.
            </p>
            <div className="actions">
              <a className="button solid" href={`${import.meta.env.BASE_URL}resume.pdf`} download>
                <FiDownload aria-hidden="true" /> Download resume
              </a>
              <Link className="button" to="/projects">
                View projects
              </Link>
            </div>
          </div>
          <Figure name="portrait" />
        </section>

        {featured.map((project) => (
          <ProjectScene key={project.name} project={project} />
        ))}
      </div>

      <section className="wrap band">
        <div className="band-head">
          <h2>Three levels at Infosys since 2019</h2>
          <Link className="more" to="/career">
            See the career path <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
        <ol className="span">
          {roles.map((role) => (
            <li
              key={role.role}
              suppressHydrationWarning
              style={{ "--months": months(role.end) - months(role.start) + 1 }}
            >
              <strong>{role.role.split(" ").pop()}</strong>
              <span>
                {role.role.replace(/ L\d$/, "")}
                <br />
                {role.start} to {role.end === "Current" ? "now" : role.end}
              </span>
            </li>
          ))}
        </ol>
        <Link className="more" to="/projects">
          See all {projects.length} projects <FiArrowRight aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
