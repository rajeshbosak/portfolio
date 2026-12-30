import { FiArrowUpRight } from "react-icons/fi";
import { Figure } from "../components";
import certificates from "../data/certificates.json";
import skills from "../data/skills.json";

const figures = {
  Languages: "languages",
  Frontend: "frontend",
  Backend: "backend",
  Databases: "databases",
  "DevOps & Tools": "devops",
  "Cloud & AI": "cloud",
};

// Icons swell as the pointer comes near them.
function swell(e) {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (const tile of e.currentTarget.children) {
    const r = tile.getBoundingClientRect();
    const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
    tile.style.setProperty("--near", Math.max(0, 1 - d / 190).toFixed(3));
  }
}
function settle(e) {
  for (const tile of e.currentTarget.children) tile.style.removeProperty("--near");
}

export default function Skills() {
  return (
    <>
      <div data-story className="skills">
        <header className="wrap page-head">
          <h1>Skills</h1>
          <p>A collection of technologies I’ve worked with.</p>
        </header>
        {skills.map(({ category, items }) => (
          <section key={category} className="scene" data-scene>
            <div className="scene-text">
              <h2>{category}</h2>
              <ul className="icons" onPointerMove={swell} onPointerLeave={settle}>
                {items.map((skill) => (
                  <li key={skill.name}>
                    <span>
                      <img src={`${import.meta.env.BASE_URL}${skill.icon}`} alt="" width="44" height="44" loading="lazy" />
                    </span>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
            <Figure name={figures[category] || "languages"} />
          </section>
        ))}
      </div>

      <section className="wrap band">
        <h2>Certificates</h2>
        <ul className="certs">
          {certificates.map((cert) => (
            <li key={cert.name}>
              <h3>{cert.name}</h3>
              <p>{cert.issuer}</p>
              <p>{cert.duration}</p>
              {cert.link && (
                <a className="more" href={cert.link} target="_blank" rel="noreferrer">
                  View certificate <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
