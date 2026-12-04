import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen/LoadingScreen";
import Nav from "./components/Nav/Nav";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Education from "./components/Education/Education";
import Footer from "./components/Footer/Footer";

export default function App() {
  // Play the intro once per browser session; skip it for reduced-motion users.
  const [loaded, setLoaded] = useState(
    () =>
      sessionStorage.getItem("introSeen") === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const finishIntro = () => {
    sessionStorage.setItem("introSeen", "1");
    setLoaded(true);
  };

  return (
    <>
      {!loaded && <LoadingScreen onComplete={finishIntro} />}
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Footer />
    </>
  );
}
