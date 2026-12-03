import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import { NAV } from "./data.js";

export default function App() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.toLowerCase());
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-16 lg:px-24 lg:py-0">
      <div className="lg:flex lg:justify-between lg:gap-10">
        <Sidebar active={active} />
        <main className="pt-24 lg:w-[52%] lg:py-24">
          <About />
          <Skills />
          <Projects />
          <Contact />
          <footer className="pb-8 text-xs text-slate2">
            Designed & built by Sudesh Jha. Creating, learning, and growing
            through every line of code.
          </footer>
        </main>
      </div>
    </div>
  );
}
