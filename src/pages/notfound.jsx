import { Link } from "react-router-dom";
import { Figure } from "../components";

export default function NotFound() {
  return (
    <section className="scene opening" data-scene>
      <div className="scene-text">
        <h1>Page not found</h1>
        <p>There is nothing at this address.</p>
        <div className="actions">
          <Link className="button solid" to="/">
            Go to the home page
          </Link>
        </div>
      </div>
      <Figure name="lost" />
    </section>
  );
}
