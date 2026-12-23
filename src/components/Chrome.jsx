import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile, links } from "../data/profile";
import { scrollToId, lockScroll } from "../lib/scrollTo";
import { PRELOAD_KEY, SKIP_PRELOAD } from "../lib/boot";
import { useActiveSection } from "../hooks/hooks";
import { CheckIcon, SearchIcon, ArrowUpRight } from "./Icons";

// Every section on the page, in order. `nav` = shown in the top bar.
export const SECTIONS = [
  { id: "hero", label: "Top" },
  { id: "recommendations", label: "Recommendations", rail: "Kind words" },
  { id: "about", label: "About", nav: true },
  { id: "journey", label: "Journey", nav: true },
  { id: "experience", label: "Experience", nav: true },
  { id: "education", label: "Education" },
  { id: "wavy", label: "Wavy", nav: true },
  { id: "work", label: "Work", nav: true },
  { id: "skills", label: "Skills", nav: true },
  { id: "recognition", label: "Recognition" },
  { id: "leetcode", label: "Problem solving" },
  { id: "learning", label: "Learning" },
  { id: "podcast", label: "Podcast" },
  { id: "contact", label: "Contact", nav: true },
];
const IDS = SECTIONS.map((s) => s.id);

const openPalette = () => window.dispatchEvent(new Event("open-palette"));

/* ── Preloader ────────────────────────────────────────────────────────────── */
export function Preloader() {
  const [phase, setPhase] = useState(SKIP_PRELOAD ? "done" : "run");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (phase === "done") return undefined;
    document.documentElement.classList.add("is-loading");
    const t0 = performance.now();
    let raf;
    let t1;
    let t2;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / 1000);
      setN(Math.round(100 * k * (2 - k)));
      if (k < 1) raf = requestAnimationFrame(tick);
      else {
        t1 = setTimeout(() => setPhase("out"), 100);
        t2 = setTimeout(() => {
          setPhase("done");
          sessionStorage.setItem(PRELOAD_KEY, "1");
        }, 900);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [phase]);

  useEffect(() => {
    if (phase === "done") document.documentElement.classList.remove("is-loading");
  }, [phase]);

  if (phase === "done") return null;
  return (
    <div className={"pre" + (phase === "out" ? " is-out" : "")} role="status" aria-label="Loading">
      <div className="pre__inner">
        <span className="pre__name">
          Ankit <em>Mishra</em>
        </span>
        <span className="pre__count" aria-hidden="true">
          {String(n).padStart(3, "0")}
        </span>
        <span className="pre__bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${n / 100})` }} />
        </span>
      </div>
    </div>
  );
}

/* ── Top navigation ───────────────────────────────────────────────────────── */
export function Nav() {
  const active = useActiveSection(IDS);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 500 && y > last.current + 4);
      if (y < last.current - 4) setHidden(false);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    lockScroll(open);
    document.documentElement.classList.toggle("menu-open", open);
    return () => {
      lockScroll(false);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    // let the menu close (and Lenis resume) before scrolling
    setTimeout(() => scrollToId(id), open ? 60 : 0);
  };

  return (
    <>
      <a className="skip" href="#about" onClick={(e) => (e.preventDefault(), go("about"))}>
        Skip to content
      </a>
      <header className={"nav" + (hidden && !open ? " is-hidden" : "")}>
        <a className="nav__brand" href="#hero" onClick={(e) => (e.preventDefault(), go("hero"))} aria-label="Ankit Mishra — back to top">
          <span className="nav__mark" aria-hidden="true">
            <i />
          </span>
          <span className="nav__brandtext">
            Ankit <em>Mishra</em>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {SECTIONS.filter((s) => s.nav).map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={active === s.id ? "is-active" : ""}
              aria-current={active === s.id ? "true" : undefined}
              onClick={(e) => (e.preventDefault(), go(s.id))}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="nav__tools">
          <button type="button" className="kbd-btn" onClick={openPalette} aria-label="Open command menu">
            <SearchIcon />
            <span>Jump to</span>
            <kbd>⌘K</kbd>
          </button>
          <button
            type="button"
            className={"burger" + (open ? " is-open" : "")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={"mmenu" + (open ? " is-open" : "")} aria-hidden={!open}>
        <ol>
          {SECTIONS.filter((s) => s.id !== "hero").map((s, i) => (
            <li key={s.id} style={{ "--i": i }}>
              <a href={`#${s.id}`} tabIndex={open ? 0 : -1} onClick={(e) => (e.preventDefault(), go(s.id))}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {s.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

/* ── Right-hand progress rail (desktop) ───────────────────────────────────── */
export function Rail() {
  const active = useActiveSection(IDS);
  const idx = IDS.indexOf(active);
  return (
    <aside className="rail" aria-label="Page sections">
      <ul>
        {SECTIONS.map((s, i) => (
          <li key={s.id} className={i === idx ? "is-active" : i < idx ? "is-past" : ""}>
            <a href={`#${s.id}`} onClick={(e) => (e.preventDefault(), scrollToId(s.id))} aria-label={s.label}>
              <span className="rail__label">{s.rail ?? s.label}</span>
              <span className="rail__dot" />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/* ── Soft cursor glow (mouse only) ────────────────────────────────────────── */
export function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const el = ref.current;
    let x = -100;
    let y = -100;
    let cx = x;
    let cy = y;
    let raf;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      el.classList.add("is-on");
      const hot = e.target.closest?.("a, button, input, textarea, summary, [data-hover]");
      el.classList.toggle("is-hot", !!hot);
    };
    const leave = () => el.classList.remove("is-on");
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <i />
    </div>
  );
}

/* ── ⌘K command palette ───────────────────────────────────────────────────── */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);
  const returnFocus = useRef(null);

  const items = useMemo(() => {
    const go = SECTIONS.filter((s) => s.id !== "hero").map((s) => ({
      id: `go-${s.id}`,
      group: "Go to",
      label: s.label,
      run: () => scrollToId(s.id),
    }));
    const ext = (label, url) => ({ id: `ext-${label}`, group: "Open", label, ext: true, run: () => window.open(url, "_blank", "noopener") });
    return [
      ...go,
      ext("GitHub", links.github),
      ext("LinkedIn", links.linkedin),
      ext("LeetCode", links.leetcode),
      ext("X (Twitter)", links.x),
      ext("CodeChef", links.codechef),
      ext("Watch the podcast", links.podcast),
      ext("Résumé", profile.resumeUrl),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setToast("Email copied");
          } catch {
            setToast(profile.email);
          }
          setTimeout(() => setToast(""), 2200);
        },
      },
    ];
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? items.filter((i) => i.label.toLowerCase().includes(s) || i.group.toLowerCase().includes(s)) : items;
  }, [items, q]);

  const close = () => {
    setOpen(false);
    setQ("");
    setIdx(0);
  };

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") close();
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement;
      lockScroll(true);
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      lockScroll(false);
      returnFocus.current?.focus?.();
    }
  }, [open]);

  const run = (item) => {
    close();
    setTimeout(() => item.run(), 120);
  };

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") (e.preventDefault(), setIdx((i) => Math.min(filtered.length - 1, i + 1)));
    else if (e.key === "ArrowUp") (e.preventDefault(), setIdx((i) => Math.max(0, i - 1)));
    else if (e.key === "Enter" && filtered[idx]) (e.preventDefault(), run(filtered[idx]));
  };

  let lastGroup = "";
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="palette"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              className="palette__box"
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              initial={{ y: -14, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <div className="palette__input">
                <SearchIcon />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => (setQ(e.target.value), setIdx(0))}
                  onKeyDown={onInputKey}
                  placeholder="Jump to a section, open a profile…"
                  aria-label="Search commands"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="palette-list"
                  aria-activedescendant={filtered[idx] ? `opt-${filtered[idx].id}` : undefined}
                />
                <kbd>esc</kbd>
              </div>
              <ul id="palette-list" role="listbox" className="palette__list">
                {filtered.length === 0 && <li className="palette__empty">Nothing matches “{q}”.</li>}
                {filtered.map((it, i) => {
                  const showGroup = it.group !== lastGroup;
                  lastGroup = it.group;
                  return (
                    <li key={it.id} role="presentation">
                      {showGroup && <div className="palette__group">{it.group}</div>}
                      <button
                        type="button"
                        id={`opt-${it.id}`}
                        role="option"
                        aria-selected={i === idx}
                        className={i === idx ? "is-sel" : ""}
                        onMouseMove={() => setIdx(i)}
                        onClick={() => run(it)}
                      >
                        <span>{it.label}</span>
                        {it.ext ? <ArrowUpRight /> : <kbd>↵</kbd>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className={"toast" + (toast ? " is-on" : "")} role="status" aria-live="polite">
        {toast && <CheckIcon />} {toast}
      </div>
    </>
  );
}

/* ── Footer ───────────────────────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed &amp; built by hand with React, Three.js and a lot of
          chai.
        </p>
        <p className="mono">
          Bengaluru · Content snapshot {profile.snapshot} ·{" "}
          <button type="button" className="linklike" onClick={() => scrollToId("hero")}>
            Back to top ↑
          </button>
        </p>
      </div>
    </footer>
  );
}
