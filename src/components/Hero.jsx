import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { profile, heroStats, links, recommendations } from "../data/profile";
import { BOOT_DELAY } from "../lib/boot";
import { scrollToId } from "../lib/scrollTo";
import { EASE, CountUp } from "./ui";
import { ArrowDown } from "./Icons";
import { initials } from "./Recommendations";

/** Types and deletes the words after “I build …”. Static first word for reduced motion. */
function Typer({ words }) {
  const reduced = useReducedMotion();
  const [text, setText] = useState(reduced ? words[0] : "");

  useEffect(() => {
    if (reduced) return undefined;
    let idx = 0;
    let ch = 0;
    let deleting = false;
    let t;
    const tick = () => {
      const word = words[idx % words.length];
      if (!deleting) {
        ch += 1;
        setText(word.slice(0, ch));
        if (ch === word.length) {
          deleting = true;
          t = setTimeout(tick, 1700);
          return;
        }
      } else {
        ch -= 1;
        setText(word.slice(0, ch));
        if (ch === 0) {
          deleting = false;
          idx += 1;
        }
      }
      t = setTimeout(tick, deleting ? 26 : 62);
    };
    t = setTimeout(tick, 1900 + BOOT_DELAY * 1000);
    return () => clearTimeout(t);
  }, [reduced, words]);

  return (
    <span className="typer">
      <span className="typer__text">{text || " "}</span>
      <i className="typer__caret" aria-hidden="true" />
    </span>
  );
}

export default function Hero() {
  const d = BOOT_DELAY;
  const rise = (delay) => ({
    initial: { y: "112%" },
    animate: { y: 0 },
    transition: { duration: 1.1, ease: EASE, delay: d + delay },
  });
  const fade = (delay) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay: d + delay },
  });

  return (
    <section id="hero" className="hero" data-tint="ember">
      <div className="wrap hero__inner">
        <motion.p className="hero__kicker mono" {...fade(0.1)}>
          <span className="pulse" aria-hidden="true" />
          {profile.role} · {profile.company} · {profile.location}
        </motion.p>

        <h1 className="hero__name" aria-label={profile.name}>
          <span className="mask">
            <motion.span {...rise(0.2)}>Ankit Kumar</motion.span>
          </span>
          <span className="mask">
            <motion.span {...rise(0.32)}>
              <em>Mishra</em>
            </motion.span>
          </span>
        </h1>

        <motion.button
          type="button"
          className="hero__recs"
          onClick={() => scrollToId("recommendations")}
          {...fade(0.5)}
        >
          <span className="hero__recs-faces" aria-hidden="true">
            {recommendations.slice(0, 4).map((r) => (
              <i key={r.id}>{initials(r.name)}</i>
            ))}
          </span>
          <span>
            <strong>{recommendations.length} recommendations</strong>
            <span className="hero__recs-sub"> from mentors, managers &amp; teammates</span>
          </span>
          <ArrowDown className="hero__recs-arrow" />
        </motion.button>

        <motion.p className="hero__lede" {...fade(0.6)}>
          Software engineer at <strong>Rupeek</strong>. I build <Typer words={profile.buildWords} /> — and, on my own
          time, <button type="button" className="inline-link" onClick={() => scrollToId("wavy")}>Wavy</button>, a dating app
          that’s live on the App Store and Google Play.
        </motion.p>

        <motion.div className="hero__cta" {...fade(0.75)}>
          <button type="button" className="btn btn--solid" onClick={() => scrollToId("journey")}>
            <span>Explore my journey</span>
            <ArrowDown className="btn__ico" />
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => scrollToId("work")}>
            <span>See the work</span>
          </button>
          <a className="btn btn--link" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
            <span>Résumé ↗</span>
          </a>
        </motion.div>
      </div>

      <motion.ul className="wrap hero__stats" aria-label="At a glance" {...fade(0.95)}>
        {heroStats.map((s) => (
          <li key={s.label}>
            <strong>
              <CountUp value={s.value} decimals={s.decimals ?? 0} prefix={s.prefix} suffix={s.suffix} />
            </strong>
            <span>{s.label}</span>
            <em className="mono">{s.sub}</em>
          </li>
        ))}
      </motion.ul>

      <motion.button
        type="button"
        className="hero__scroll mono"
        onClick={() => scrollToId("recommendations")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d + 1.4, duration: 1 }}
        aria-label="Scroll to the recommendations"
      >
        <i aria-hidden="true" />
        Scroll to travel
      </motion.button>
    </section>
  );
}
