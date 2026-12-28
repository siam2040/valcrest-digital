import { RIPPLE_EVENT, type RippleDetail } from "@/lib/ripple";
import type { WaterSim } from "./WaterSim";

interface InputTuning {
  hoverRadius: number;
  hoverStrength: number;
  clickRadius: number;
  clickStrength: number;
}

/**
 * Wires pointer movement, presses and programmatic ripples into a simulation.
 * Returns a cleanup function.
 */
export function attachWaterInput(sim: WaterSim, tuning: InputTuning, onActivity?: () => void) {
  let lastX = -1;
  let lastY = -1;

  const move = (e: PointerEvent) => {
    sim.setPointerClient(e.clientX, e.clientY);
    if (lastX < 0) {
      lastX = e.clientX;
      lastY = e.clientY;
      return;
    }
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    const dist = Math.hypot(dx, dy);
    if (dist < 7) return;
    // Lay a gentle trail along the pointer path so motion feels calm and silky.
    const count = Math.min(3, Math.max(1, Math.round(dist / 24)));
    const strength = tuning.hoverStrength * Math.min(1.25, 0.55 + dist / 60);
    for (let i = 1; i <= count; i++) {
      const t = i / count;
      sim.dropAtClient(lastX + dx * t, lastY + dy * t, tuning.hoverRadius, strength / count);
    }
    lastX = e.clientX;
    lastY = e.clientY;
    onActivity?.();
  };

  const down = (e: PointerEvent) => {
    sim.dropAtClient(e.clientX, e.clientY, tuning.clickRadius, tuning.clickStrength);
    onActivity?.();
  };

  const custom = (e: Event) => {
    const d = (e as CustomEvent<RippleDetail>).detail;
    sim.dropAtClient(d.x, d.y, d.radius ?? tuning.clickRadius, d.strength ?? tuning.clickStrength);
    onActivity?.();
  };

  const leave = () => {
    lastX = -1;
    lastY = -1;
  };

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", down, { passive: true });
  window.addEventListener(RIPPLE_EVENT, custom);
  document.addEventListener("pointerleave", leave);

  return () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", down);
    window.removeEventListener(RIPPLE_EVENT, custom);
    document.removeEventListener("pointerleave", leave);
  };
}
