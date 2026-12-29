import { useEffect, useRef, useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Intro from "./components/Intro.jsx";
import { Footer, HowIWork, Marquee, Skills, Story, Work } from "./components/Sections.jsx";

export default function App() {
  const [introLeaving, setIntroLeaving] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const glowRef = useRef(null);

  // Intro sequence: hold, slide away, then trigger the hero entrance.
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setIntroDone(true);
      document.body.classList.add("ready");
      return;
    }
    const leaveTimer = setTimeout(() => setIntroLeaving(true), 1750);
    const doneTimer = setTimeout(() => {
      setIntroDone(true);
      document.body.classList.add("ready");
    }, 2350);
    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  const skipIntro = () => {
    setIntroLeaving(true);
    setTimeout(() => {
      setIntroDone(true);
      document.body.classList.add("ready");
    }, 450);
  };

  // Scroll progress bar + soft cursor glow (desktop only, via CSS).
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? window.scrollY / max : 0);
        ticking = false;
      });
    };
    const onPointer = (e) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <>
      {!introDone && <Intro leaving={introLeaving} onSkip={skipIntro} />}
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <div className="page">
          <HowIWork />
          <Story />
          <Work />
          <Skills />
        </div>
      </main>
      <Footer />
    </>
  );
}
