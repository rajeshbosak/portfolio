import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import PageMeta from "./components/PageMeta.jsx";
import { BrowserRouter as Router } from "react-router-dom";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

// Links shared before the site had real page addresses look like /portfolio/#/skills.
if (window.location.hash.startsWith("#/")) {
  window.history.replaceState(null, "", base + window.location.hash.slice(1));
}

// createRoot, not hydrateRoot: the saved theme and the animations make the first
// browser render differ from the prerendered HTML, which this replaces.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router basename={base}>
      <PageMeta />
      <App />
    </Router>
  </StrictMode>
);
