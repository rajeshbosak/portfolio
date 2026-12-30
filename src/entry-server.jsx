import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";

export * from "./seo";

// Used only by scripts/prerender.js, at build time.
export function render(path) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return renderToString(
    <StrictMode>
      <StaticRouter basename={base} location={base + path}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
}
