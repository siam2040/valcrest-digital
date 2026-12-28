/**
 * Paths for the liquid curtain, drawn in a 100×100 box.
 * `cover` rises from the bottom with a swelling crest; `reveal` drains
 * upwards with the centre trailing behind the edges.
 */
export const coverPath = (p: number) => {
  const y = 100 - p * 100;
  const bulge = Math.sin(p * Math.PI) * 34;
  return `M0 100 L0 ${y} Q50 ${y - bulge} 100 ${y} L100 100 Z`;
};

export const revealPath = (p: number) => {
  const y = 100 - p * 100;
  const bulge = Math.sin(p * Math.PI) * 34;
  return `M0 0 L0 ${y} Q50 ${y + bulge} 100 ${y} L100 0 Z`;
};

export const FULL_PATH = "M0 0 L0 100 L100 100 L100 0 Z";
