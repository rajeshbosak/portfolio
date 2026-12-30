import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Sun, Moon, Menu, X } from "lucide-react";
import profile from "../data/profile.json";

const items = [
  { name: "Projects", path: "/projects" },
  { name: "Career", path: "/career" },
  { name: "Skills", path: "/skills" },
  { name: "Resume", path: "/resume" },
  { name: "About", path: "/about" },
];

export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <header className={`nav ${open ? "is-open" : ""}`}>
      <Link to="/" className="nav-name" onClick={() => setOpen(false)}>
        {profile.site_name}
      </Link>

      <nav id="site-menu" className="nav-links" aria-label="Main">
        {items.map((item) => (
          <NavLink key={item.path} to={item.path} onClick={() => setOpen(false)}>
            {item.name}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        className="nav-icon"
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </button>
      <button
        type="button"
        className="nav-icon nav-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
    </header>
  );
}
