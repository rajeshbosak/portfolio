import { ProjectScene } from "../components";
import projects from "../data/projects.json";

export default function Projects() {
  return (
    <div data-story>
      <header className="wrap page-head">
        <h1>Projects</h1>
        <p>A showcase of key professional and personal projects I contributed to.</p>
      </header>
      {projects.map((project) => (
        <ProjectScene key={project.name} project={project} />
      ))}
    </div>
  );
}
