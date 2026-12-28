import { useEffect, type RefObject } from "react";

/**
 * Marks every `[data-rv]` element inside the scope with `.is-in` the first
 * time it scrolls into view. The CSS decides what "revealed" looks like, and
 * holds the animation back while the preloader or page curtain is covering.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = scope.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.04 },
    );

    const watch = (node: ParentNode) => {
      node.querySelectorAll<HTMLElement>("[data-rv]:not(.is-in)").forEach((n) => io.observe(n));
    };
    watch(el);

    // Content that appears later (filters, accordions) is picked up as well.
    const mo = new MutationObserver((records) => {
      for (const rec of records) {
        rec.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.matches("[data-rv]:not(.is-in)")) io.observe(n);
            watch(n);
          }
        });
      }
    });
    mo.observe(el, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [scope]);
}
