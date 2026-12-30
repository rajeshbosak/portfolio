import { Figure } from "../components";
import profile from "../data/profile.json";

export default function About() {
  return (
    <section className="scene opening" data-scene>
      <div className="scene-text">
        <h1>{profile.fullName}</h1>
        <p className="lead">{profile.title.split(" | ").join(", ")}</p>
        <p>{profile.shortIntro}</p>
      </div>
      <Figure name="portrait" />
    </section>
  );
}
