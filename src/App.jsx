import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Hero, Skills, CareerPath, Projects, About, ResumeSection, NotFound } from "./pages";
import { Navbar, Footer, Stage } from "./components";

export default function App() {
  const [theme, setTheme] = useState("dark");
  const { pathname } = useLocation();

  useEffect(() => {
    if (localStorage.getItem("theme") === "light") setTheme("light");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const chooseTheme = (next) => {
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main").focus(); }}>
        Skip to content
      </a>
      <Stage />
      <Navbar theme={theme} setTheme={chooseTheme} />
      <main id="main" tabIndex={-1} key={pathname}>
        <Routes>
          <Route index element={<Hero />} />
          <Route path="/career" element={<CareerPath />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resume" element={<ResumeSection />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
