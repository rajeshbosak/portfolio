import { Figure } from "../components";
import education from "../data/education.json";
import experiences from "../data/experiences.json";

const fields = { L3: "cobalt", L2: "rose", L1: "petrol" };

export default function CareerPath() {
  return (
    <>
      <div data-story>
        <header className="wrap page-head">
          <h1>Career path</h1>
          <p>A timeline of my professional experience and roles.</p>
        </header>
        {experiences.map((item) => {
          const level = item.role.split(" ").pop();
          return (
            <article key={item.role} className="scene" data-scene data-field={fields[level]}>
              <div className="scene-text">
                <p className="when">
                  {item.start} to {item.end === "Current" ? "now" : item.end}
                </p>
                <h2>{item.role}</h2>
                <p className="lead">{item.company}</p>
                <p>{item.description}</p>
              </div>
              <Figure name={`level${level.slice(1)}`} />
            </article>
          );
        })}
      </div>
      <section className="wrap band">
        <h2>Education</h2>
        {education.map((item) => (
          <div key={item.school} className="school">
            <h3>{item.school}</h3>
            <p>{item.degree}</p>
            <p>
              {item.start} to {item.end}
            </p>
          </div>
        ))}
      </section>
    </>
  );
}
