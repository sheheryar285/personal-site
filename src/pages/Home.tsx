import { useEffect } from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Credentials from "../components/Credentials";
import GitHub from "../components/GitHub";
import Contact from "../components/Contact";

export default function Home() {
  useEffect(() => {
    document.title = "Sheher Yar | AI & Data Science · Curriculum Design";
  }, []);
  return (
    <main id="main">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Credentials />
      <GitHub />
      <Contact />
    </main>
  );
}
