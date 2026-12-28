import type Lenis from "lenis";

/** Shared handle to the smooth-scroll instance so any module can drive it. */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = () => instance;

export const scrollToTop = (immediate = true) => {
  if (instance) instance.scrollTo(0, { immediate, force: true });
  if (immediate) window.scrollTo(0, 0);
  else if (!instance) window.scrollTo({ top: 0, behavior: "smooth" });
};

export const lockScroll = () => instance?.stop();
export const unlockScroll = () => instance?.start();

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
