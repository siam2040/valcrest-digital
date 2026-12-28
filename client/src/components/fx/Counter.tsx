import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/scroll";

/**
 * Counts up to the number inside `value` when scrolled into view, keeping
 * whatever surrounds it ("+41%", "3.1×", "11 days").
 */
export default function Counter({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/-?\d+(\.\d+)?/);
    if (!el || !match || prefersReducedMotion()) return;

    const target = parseFloat(match[0]);
    const decimals = match[1] ? match[1].length - 1 : 0;
    const before = value.slice(0, match.index);
    const after = value.slice((match.index ?? 0) + match[0].length);
    const state = { n: 0 };
    const paint = () => {
      el.textContent = `${before}${state.n.toFixed(decimals)}${after}`;
    };
    paint();

    let tween: gsap.core.Tween | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        tween = gsap.to(state, { n: target, duration: 1.8, ease: "power3.out", onUpdate: paint });
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      tween?.kill();
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
