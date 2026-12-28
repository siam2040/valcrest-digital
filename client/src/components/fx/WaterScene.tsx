import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll";
import { WaterSim } from "./WaterSim";
import { attachWaterInput } from "./waterInput";

/**
 * An opaque deep-water backdrop that fills its parent and reacts to the
 * pointer. Falls back to the parent's CSS background when WebGL is missing.
 */
export default function WaterScene({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let sim: WaterSim;
    try {
      sim = new WaterSim(canvas, { mode: "scene", simWidth: 512, steps: 1, damping: 0.99, maxDpr: 1.5 });
    } catch {
      canvas.style.display = "none";
      return;
    }
    canvas.classList.add("is-live");

    const reduced = prefersReducedMotion();
    if (reduced) {
      sim.tick();
      return () => sim.destroy();
    }

    const detach = attachWaterInput(sim, {
      hoverRadius: 38,
      hoverStrength: 0.019,
      clickRadius: 78,
      clickStrength: 0.12,
    });

    // Occasional drops keep the surface alive when nobody is touching it.
    let ambient = 0;
    const scheduleAmbient = () => {
      ambient = window.setTimeout(
        () => {
          if (sim.isRunning) sim.drop(0.1 + Math.random() * 0.8, 0.1 + Math.random() * 0.8, 0.055, 0.036);
          scheduleAmbient();
        },
        2000 + Math.random() * 2200,
      );
    };
    scheduleAmbient();

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !document.hidden) sim.start();
      else sim.stop();
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => sim.resize());
    ro.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) sim.stop();
      else if (canvas.getBoundingClientRect().bottom > 0) sim.start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearTimeout(ambient);
      detach();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      sim.destroy();
    };
  }, []);

  return <canvas ref={ref} className={`water-scene ${className}`} data-water-scene aria-hidden="true" />;
}
