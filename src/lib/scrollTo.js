let lenis = null;

export function setLenis(instance) {
  lenis = instance;
}

/** Smoothly scroll to a section by id (uses Lenis when active, native otherwise). */
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, {
      duration: 1.7,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/** Pause / resume Lenis (used by modals so the page behind them does not scroll). */
export function lockScroll(locked) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}
