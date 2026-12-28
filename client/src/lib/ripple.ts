/** Ask every water surface on the page to ripple at a viewport position. */
export interface RippleDetail {
  x: number;
  y: number;
  /** Radius in CSS pixels. */
  radius?: number;
  strength?: number;
}

export const RIPPLE_EVENT = "vd:ripple";

export const ripple = (detail: RippleDetail) => {
  window.dispatchEvent(new CustomEvent<RippleDetail>(RIPPLE_EVENT, { detail }));
};

/** Ripple from the centre of an element (used for buttons and controls). */
export const rippleFrom = (el: Element, strength = 0.035, radius?: number) => {
  const r = el.getBoundingClientRect();
  ripple({
    x: r.left + r.width / 2,
    y: r.top + r.height / 2,
    radius: radius ?? Math.max(26, Math.min(68, r.width * 0.3)),
    strength: Math.min(strength, 0.06),
  });
};
