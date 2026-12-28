import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocation } from "wouter";
import { projectBySlug } from "@/lib/projects";
import { SITE_COPY } from "@/lib/i18n";
import { lockScroll, prefersReducedMotion, scrollToTop, unlockScroll } from "@/lib/scroll";
import ProjectCover from "../work/ProjectCover";
import { coverPath, revealPath } from "./curtain";

interface Flight {
  slug: string;
  top: number;
  left: number;
  width: number;
  height: number;
  radius: string;
}

interface TransitionApi {
  /** Navigate behind the liquid curtain. */
  go: (href: string, label?: string) => void;
  /** Expand a project cover to full screen, then open its case study. */
  fly: (slug: string, from: HTMLElement) => void;
}

const TransitionContext = createContext<TransitionApi>({ go: () => {}, fly: () => {} });

export const useTransition = () => useContext(TransitionContext);

const labelFor = (href: string) => {
  const lang = document.documentElement.dataset.lang === "bn" ? "bn" : "en";
  const copy = SITE_COPY[lang];
  const map: Record<string, string> = {
    "/": copy.nav.homeLabel,
    "/work": copy.nav.links[0].label,
    "/services": copy.nav.links[1].label,
    "/about": copy.nav.links[2].label,
    "/contact": copy.nav.links[3].label,
    "/privacy": copy.legal.privacy.title,
    "/terms": copy.legal.terms.title,
    "/cookies": copy.legal.cookies.title,
  };
  if (map[href]) return map[href];
  const match = href.match(/^\/work\/(.+)$/);
  return (match && projectBySlug(match[1])?.name) || copy.brand.name;
};

const root = () => document.documentElement;

export function TransitionProvider({ children }: { children: ReactNode }) {
  const [, navigate] = useLocation();
  const busy = useRef(false);
  const curtain = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const crest = useRef<SVGPathElement>(null);
  const labelEl = useRef<HTMLSpanElement>(null);
  const flightEl = useRef<HTMLDivElement>(null);
  const backdropEl = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [flight, setFlight] = useState<Flight | null>(null);

  const go = useCallback(
    (href: string, text?: string) => {
      if (busy.current) return;
      if (href === window.location.pathname) {
        scrollToTop(false);
        return;
      }
      if (prefersReducedMotion() || !curtain.current || !path.current) {
        navigate(href);
        scrollToTop();
        return;
      }

      busy.current = true;
      lockScroll();
      setLabel(text ?? labelFor(href));

      const el = curtain.current;
      const d = path.current;
      const c = crest.current;
      const state = { p: 0 };
      // The ember crest leads on the way in; the ink sheet leads on the way out.
      const lead = (p: number) => Math.min(1, p * 1.14);
      const trail = (p: number) => Math.max(0, p * 1.14 - 0.14);
      const drawCover = () => {
        c?.setAttribute("d", coverPath(lead(state.p)));
        d.setAttribute("d", coverPath(trail(state.p)));
      };
      const drawReveal = () => {
        d.setAttribute("d", revealPath(lead(state.p)));
        c?.setAttribute("d", revealPath(trail(state.p)));
      };

      gsap
        .timeline()
        .set(el, { visibility: "visible" })
        .fromTo(state, { p: 0 }, { p: 1, duration: 0.85, ease: "power3.inOut", onUpdate: drawCover })
        .fromTo(labelEl.current, { yPercent: 115 }, { yPercent: 0, duration: 0.6, ease: "power3.out" }, 0.3)
        .add(() => {
          root().classList.add("is-covering");
          navigate(href);
          scrollToTop();
        })
        .to({}, { duration: 0.28 })
        .add(() => root().classList.remove("is-covering"))
        .to(labelEl.current, { yPercent: -115, duration: 0.45, ease: "power3.in" })
        .fromTo(
          state,
          { p: 0 },
          { p: 1, duration: 0.95, ease: "power3.inOut", onUpdate: drawReveal },
          "<0.12",
        )
        .add(() => {
          gsap.set(el, { visibility: "hidden" });
          busy.current = false;
          unlockScroll();
          ScrollTrigger.refresh();
        });
    },
    [navigate],
  );

  const fly = useCallback(
    (slug: string, from: HTMLElement) => {
      if (busy.current) return;
      const href = `/work/${slug}`;
      if (prefersReducedMotion()) {
        navigate(href);
        scrollToTop();
        return;
      }
      busy.current = true;
      lockScroll();
      const r = from.getBoundingClientRect();
      setFlight({
        slug,
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
        radius: getComputedStyle(from).borderRadius,
      });
    },
    [navigate],
  );

  // Runs once the cloned cover has been rendered at the card's position.
  useLayoutEffect(() => {
    if (!flight || !flightEl.current) return;
    const node = flightEl.current;
    const tl = gsap
      .timeline()
      .fromTo(backdropEl.current, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" }, 0)
      .fromTo(
        node,
        {
          top: flight.top,
          left: flight.left,
          width: flight.width,
          height: flight.height,
          borderRadius: flight.radius,
        },
        {
          top: 0,
          left: 0,
          width: root().clientWidth,
          height: window.innerHeight,
          borderRadius: 0,
          duration: 1.05,
          ease: "expo.inOut",
        },
        0,
      )
      .add(() => {
        root().classList.add("is-covering");
        navigate(`/work/${flight.slug}`);
        scrollToTop();
      })
      .to({}, { duration: 0.22 })
      .add(() => {
        root().classList.remove("is-covering");
        setFlight(null);
        busy.current = false;
        unlockScroll();
        ScrollTrigger.refresh();
      });
    return () => {
      tl.kill();
    };
  }, [flight, navigate]);

  const flying = flight ? projectBySlug(flight.slug) : undefined;

  return (
    <TransitionContext.Provider value={{ go, fly }}>
      {children}

      {flying && (
        <>
          <div ref={backdropEl} className="flight-backdrop" style={{ background: flying.theme.bg }} />
          <div ref={flightEl} className="flight">
            <ProjectCover project={flying} />
          </div>
        </>
      )}

      <div ref={curtain} className="curtain" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path ref={crest} className="curtain__crest" d="M0 100 L0 100 Q50 100 100 100 L100 100 Z" />
          <path ref={path} d="M0 100 L0 100 Q50 100 100 100 L100 100 Z" />
        </svg>
        <div className="curtain__label">
          <span ref={labelEl}>{label}</span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

interface TLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  label?: string;
}

/** An internal link that navigates behind the curtain. */
export function TLink({ href, label, onClick, children, ...rest }: TLinkProps) {
  const { go } = useTransition();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(href, label);
  };
  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
