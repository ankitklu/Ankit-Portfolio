import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { journey } from "../data/profile";
import { setMilestones } from "../three/scroll";
import { Reveal, SectionHead, EASE } from "./ui";

const KIND = {
  edu: { label: "Education", tone: "peri" },
  work: { label: "Work", tone: "ember" },
  award: { label: "Award", tone: "amber" },
  build: { label: "Build", tone: "teal" },
  life: { label: "Life", tone: "rose" },
};

export default function Journey() {
  const listRef = useRef(null);
  const items = useRef([]);
  const [active, setActive] = useState(0);

  // The spine fills as the section scrolls through.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 55%"] });

  // Tell the 3D scene where each card sits in the page's scroll range so the star
  // you fly past is the one you are reading. Re-measure whenever layout can shift.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (max <= 0) return;
        const list = items.current
          .filter(Boolean)
          .map((el) => {
            const r = el.getBoundingClientRect();
            const centre = r.top + window.scrollY + r.height / 2;
            return Math.min(1, Math.max(0, (centre - window.innerHeight * 0.5) / max));
          });
        setMilestones(list);
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    document.fonts?.ready.then(measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  // Which card is in the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: "-42% 0px -52% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const cur = journey[active];

  return (
    <section id="journey" className="section journey" data-tint="ember">
      <div className="wrap">
        <SectionHead
          num="02"
          label="Journey"
          title={
            <>
              From a <em>badminton court</em> to production.
            </>
          }
          lede="Fourteen moments, in order. As you scroll, the camera in the background flies along the same path — each glowing star is a milestone."
        />

        <Reveal className="legend" aria-hidden="true">
          {Object.values(KIND).map((k) => (
            <span key={k.label} className={`legend__item legend__item--${k.tone}`}>
              <i /> {k.label}
            </span>
          ))}
        </Reveal>

        <div className="journey__grid">
          <div className="timeline" ref={listRef}>
            <div className="timeline__spine" aria-hidden="true">
              <motion.i style={{ scaleY: scrollYProgress }} />
            </div>
            <ol>
              {journey.map((j, i) => {
                const k = KIND[j.kind];
                return (
                  <li
                    key={j.title}
                    ref={(el) => (items.current[i] = el)}
                    data-i={i}
                    className={
                      "tl" + (i === active ? " is-active" : "") + (i < active ? " is-past" : "") + (j.now ? " is-now" : "")
                    }
                  >
                    <span className={`tl__dot tl__dot--${k.tone}`} aria-hidden="true" />
                    <motion.div
                      className="tl__card"
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                      transition={{ duration: 0.8, ease: EASE }}
                    >
                      <p className="tl__when mono">
                        {j.when} <span className={`tl__kind tl__kind--${k.tone}`}>{k.label}</span>
                      </p>
                      <h3>{j.title}</h3>
                      <p>{j.text}</p>
                    </motion.div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Desktop-only heads-up display that follows the card in focus */}
          <aside className="hud" aria-hidden="true">
            <div className="hud__in">
              <p className="hud__count mono">
                <strong>{String(active + 1).padStart(2, "0")}</strong> / {String(journey.length).padStart(2, "0")}
              </p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <p className="hud__when">{cur.when}</p>
                  <p className="hud__title">{cur.title}</p>
                </motion.div>
              </AnimatePresence>
              <span className="hud__bar">
                <i style={{ transform: `scaleX(${(active + 1) / journey.length})` }} />
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
