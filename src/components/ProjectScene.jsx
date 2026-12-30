import { FiArrowUpRight } from "react-icons/fi";
import Figure from "./Figure";

export default function ProjectScene({ project }) {
  return (
    <article className="scene" data-scene data-field={project.field}>
      <div className="scene-text">
        <h2>{project.name}</h2>
        <p>{project.desc}</p>
        <ul className="tags" aria-label="Built with">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {project.link && (
          <a className="button" href={project.link} target="_blank" rel="noreferrer">
            View repository <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
      <Figure name={project.figure} />
    </article>
  );
}
