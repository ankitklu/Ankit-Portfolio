import { Component, lazy, Suspense, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { scroll, setTint } from "./three/scroll";
import { usePrefersReducedMotion, useMedia, useSmoothScroll, useWebGL } from "./hooks/hooks";
import { Preloader, Nav, Rail, Cursor, CommandPalette, Footer } from "./components/Chrome";
import Hero from "./components/Hero";
import Recommendations from "./components/Recommendations";
import About from "./components/About";
import Journey from "./components/Journey";
import { Experience, Education } from "./components/Experience";
import Wavy from "./components/Wavy";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Recognition from "./components/Recognition";
import LeetCode from "./components/LeetCode";
import { Learning, Podcast } from "./components/Community";
import Contact from "./components/Contact";

// The 3D scene (and three.js with it) loads after first paint so the text is instant.
const Scene = lazy(() => import("./three/Scene.jsx"));

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.warn("3D scene disabled:", err);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function SceneLayer({ reduced, mobile }) {
  const [ready, setReady] = useState(false);
  const webgl = useWebGL();
  return (
    <div className={"scene" + (ready ? " is-ready" : "")} aria-hidden="true">
      <div className="scene__fallback" />
      {webgl && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <Scene reduced={reduced} mobile={mobile} onReady={() => setReady(true)} />
          </Suspense>
        </SceneBoundary>
      )}
      <div className="scene__vignette" />
    </div>
  );
}

export default function App() {
  const reduced = usePrefersReducedMotion();
  const mobile = useMedia("(max-width: 760px)");
  useSmoothScroll(reduced);

  // Pointer → parallax in the 3D scene.
  useEffect(() => {
    const move = (e) => {
      scroll.tx = (e.clientX / window.innerWidth) * 2 - 1;
      scroll.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  // Tint the starfield by whichever section is mid-screen.
  useEffect(() => {
    const els = document.querySelectorAll("[data-tint]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setTint(e.target.dataset.tint)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <SceneLayer reduced={reduced} mobile={mobile} />
      <Cursor />
      <Nav />
      <Rail />
      <main id="main">
        <Hero />
        <Recommendations />
        <About />
        <Journey />
        <Experience />
        <Education />
        <Wavy />
        <Projects />
        <Skills />
        <Recognition />
        <LeetCode />
        <Learning />
        <Podcast />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
    </MotionConfig>
  );
}
