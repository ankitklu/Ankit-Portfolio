import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects, alsoShipped } from "../data/work";
import { links } from "../data/profile";
import { Chip, Reveal, SectionHead, EASE } from "./ui";
import { ArrowUpRight, GitHubIcon, LockIcon } from "./Icons";

const FILTERS = [
  ["all", "All"],
  ["ai", "AI & agents"],
  ["backend", "Backend"],
  ["fullstack", "Full-stack"],
  ["extension", "Extensions"],
];

/** A card that tilts toward the pointer and lights up under it. */
function ProjectCard({ p }) {
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--ry", `${(x - 0.5) * 7}deg`);
    el.style.setProperty("--rx", `${-(y - 0.5) * 7}deg`);
  };
  const onLeave = (e) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };

  const isPrivate = p.repo.visibility === "private";

  return (
    <motion.article
      layout
      className={"pcard" + (p.featured ? " pcard--wide" : "")}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: EASE }}
      data-hover
    >
      <div className="pcard__glow" aria-hidden="true" />
      <div className="pcard__in">
        <p className="pcard__kicker mono">
          <span>{p.kicker}</span>
          <span>{p.year}</span>
        </p>
        <h3 className="pcard__title">{p.title}</h3>
        <p className="pcard__blurb">{p.blurb}</p>

        {p.highlights.length > 0 && (
          <ul className="pcard__list">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}

        <div className="chips">
          {p.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>

        <div className="pcard__foot">
          {isPrivate ? (
            <span className="pcard__private mono">
              <LockIcon /> Private repository · walkthrough on request
            </span>
          ) : (
            <a href={p.repo.url} target="_blank" rel="noopener noreferrer" className="pcard__link">
              <GitHubIcon /> Source
            </a>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="pcard__link pcard__link--live">
              Live demo <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.categories.includes(filter));

  return (
    <section id="work" className="section work" data-tint="teal">
      <div className="wrap">
        <SectionHead
          num="06"
          label="Selected work"
          title={
            <>
              Things I’ve <em>built</em>.
            </>
          }
          lede="AI systems, real-time backends and full-stack products — each one taught me something the last one didn’t."
        />

        <Reveal className="filters" role="tablist" aria-label="Filter projects">
          {FILTERS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={filter === id}
              className={"filter" + (filter === id ? " is-on" : "")}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </Reveal>

        <motion.div className="pgrid" layout>
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="also">
          <h3 className="mono also__title">Also shipped</h3>
          <ul>
            {alsoShipped.map((a) => (
              <li key={a.name}>
                {a.url ? (
                  <a href={a.url} target="_blank" rel="noopener noreferrer">
                    <span className="also__name">{a.name}</span>
                    <span className="also__note">{a.note}</span>
                    <span className="also__year mono">{a.year}</span>
                    <ArrowUpRight />
                  </a>
                ) : (
                  <div>
                    <span className="also__name">{a.name}</span>
                    <span className="also__note">{a.note}</span>
                    <span className="also__year mono">{a.year}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <p className="also__more">
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              41 public repositories on GitHub <ArrowUpRight />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
