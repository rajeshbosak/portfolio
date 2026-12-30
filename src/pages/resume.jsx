import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import { Figure } from "../components";
import profile from "../data/profile.json";

const pdf = `${import.meta.env.BASE_URL}resume.pdf`;

export default function ResumeSection() {
  return (
    <section className="scene opening" data-scene>
      <div className="scene-text">
        <h1>Resume</h1>
        <p className="lead">{profile.fullName}</p>
        <p>Full Stack Software Engineer with 7+ years of experience.</p>
        <ul className="tags" aria-label="Key tech">
          {["React", "Node.js", "Angular", "MongoDB", "MySQL", "GenAI"].map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="actions">
          <a className="button solid" href={pdf} download>
            <FiDownload aria-hidden="true" /> Download PDF
          </a>
          <a className="button" href={pdf} target="_blank" rel="noreferrer">
            Open in a new tab
          </a>
          <a className="button" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <Figure name="resume" />
    </section>
  );
}
