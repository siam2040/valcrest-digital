import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll";
import { WaterSim } from "./WaterSim";
import { attachWaterInput } from "./waterInput";

const IDLE_MS = 4200;

/**
 * A transparent water surface laid over the whole viewport. Pointer movement
 * and clicks send ripples of light and shadow across whatever is underneath.
 */
export default function WaterOverlay() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || prefersReducedMotion()) return;

    let sim: WaterSim;
    try {
      sim = new WaterSim(canvas, { mode: "overlay", simWidth: 512, steps: 1, damping: 0.986, maxDpr: 1 });
    } catch {
      canvas.style.display = "none";
      return;
    }

    sim.onFrame = () => {
      // Leave hero-style scenes to draw their own water.
      const scene = document.querySelector<HTMLElement>("[data-water-scene]");
      sim.setMask(scene ? scene.getBoundingClientRect() : null);
      if (performance.now() - sim.lastActivity > IDLE_MS) {
        sim.stop();
        sim.clear();
      }
    };

    const wake = () => {
      if (!sim.isRunning && !document.hidden) sim.start();
    };

    const detach = attachWaterInput(
      sim,
      { hoverRadius: 32, hoverStrength: 0.0095, clickRadius: 64, clickStrength: 0.085 },
      wake,
    );

    const onResize = () => sim.resize();
    const onVisibility = () => {
      if (document.hidden) sim.stop();
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      detach();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      sim.destroy();
    };
  }, []);

  return <canvas ref={ref} className="water-overlay" aria-hidden="true" />;
}
