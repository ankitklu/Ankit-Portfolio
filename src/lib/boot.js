// The intro preloader plays once per browser tab session. Everything that animates
// on first paint waits BOOT_DELAY seconds so it starts as the preloader lifts.

export const PRELOAD_KEY = "ak-preloaded";

const reduced =
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export const SKIP_PRELOAD =
  typeof window === "undefined" ||
  reduced ||
  window.sessionStorage?.getItem(PRELOAD_KEY) === "1" ||
  new URLSearchParams(window.location.search).has("nopre");

export const BOOT_DELAY = SKIP_PRELOAD ? 0 : 1.15;
