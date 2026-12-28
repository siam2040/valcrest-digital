import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { lockScroll, prefersReducedMotion, unlockScroll } from "@/lib/scroll";
import { FULL_PATH, revealPath } from "./curtain";

const SEEN_KEY = "valcrest_intro_seen";

/**
 * Opening sequence: the Valcrest Digital logo rises in cleanly while a counter
 * runs to 100, then the whole screen drains upward like a wave pulling back to
 * uncover the page.
 */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const html = document.documentElement;
    const finish = () => {
      html.classList.remove("is-loading");
      html.classList.add("is-ready");
      unlockScroll();
      setDone(true);
    };

    if (prefersReducedMotion()) {
      finish();
      return;
    }

    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage unavailable: play the full intro */
    }

    html.classList.add("is-loading");
    lockScroll();
    window.scrollTo(0, 0);

    const state = { p: 0, n: 0 };
    const drain = () => pathRef.current?.setAttribute("d", revealPath(state.p));

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });

      if (seen) {
        // Returning within the session: a short lift, no ceremony.
        tl.set(".pre__meta, .pre__count, .pre__bar", { autoAlpha: 0 })
          .to(".pre__brand", { autoAlpha: 0, y: -20, duration: 0.35, ease: "power2.in" }, 0.25)
          .add(() => html.classList.add("is-ready"), 0.45)
          .to(state, { p: 1, duration: 0.9, ease: "power3.inOut", onUpdate: drain }, 0.45);
        return;
      }

      tl.fromTo(".pre__meta", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: "power2.out" }, 0.1)
        .fromTo(
          ".pre__logo",
          { autoAlpha: 0, y: 24, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: "expo.out" },
          0.25,
        )
        .fromTo(".pre__tag", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.7)
        .to(
          state,
          {
            n: 100,
            duration: 1.9,
            ease: "power2.inOut",
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = String(Math.round(state.n)).padStart(3, "0");
            },
          },
          0.1,
        )
        .fromTo(".pre__bar i", { scaleX: 0 }, { scaleX: 1, duration: 1.9, ease: "power2.inOut" }, 0.1)
        .to(".pre__logo, .pre__tag", { autoAlpha: 0, y: -22, duration: 0.48, ease: "power2.in" }, 2.15)
        .to(".pre__meta, .pre__count, .pre__bar", { autoAlpha: 0, duration: 0.4 }, 2.25)
        .add(() => html.classList.add("is-ready"), 2.6)
        .to(state, { p: 1, duration: 1.15, ease: "power3.inOut", onUpdate: drain }, 2.6);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div ref={rootRef} className="pre" aria-hidden="true">
      <svg className="pre__sheet" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={pathRef} d={FULL_PATH} />
      </svg>

      <div className="pre__meta pre__meta--top">
        <span>valcrest digital</span>
        <span>Design, Automation &amp; Engineering</span>
      </div>

      <div className="pre__brand">
        <img
          src="/assets/valcrest-logo.png"
          alt="Valcrest Digital"
          className="pre__logo"
          width={1578}
          height={275}
        />
        <span className="pre__tag">Digital experiences with depth</span>
      </div>

      <div className="pre__meta pre__meta--bottom">
        <span className="pre__count" ref={countRef}>
          000
        </span>
        <span>Loading the surface</span>
      </div>
      <div className="pre__bar">
        <i />
      </div>
    </div>
  );
}
