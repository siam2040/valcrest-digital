import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { coverPath, revealPath } from "@/components/fx/curtain";
import { lockScroll, prefersReducedMotion, unlockScroll } from "@/lib/scroll";

export type Lang = "en" | "bn";

const STORAGE_KEY = "vd_lang";
const GEO_CACHE_KEY = "vd_geo_lang";

interface LanguageContextValue {
  lang: Lang;
  isBn: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  isBn: false,
  setLang: () => {},
  toggleLang: () => {},
});

function hasStoredPreference(): Lang | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "bn" || saved === "en") return saved;
  } catch {
    /* ignore storage errors */
  }
  return null;
}

function getCachedGeo(): Lang | null {
  try {
    const cached = sessionStorage.getItem(GEO_CACHE_KEY);
    if (cached === "bn" || cached === "en") return cached;
  } catch {
    /* ignore storage errors */
  }
  return null;
}

function isLikelyBangladeshBrowser(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === "Asia/Dhaka") return true;
  } catch {
    /* ignore */
  }
  if (typeof navigator !== "undefined") {
    const langs = [navigator.language, ...(navigator.languages ?? [])].filter(Boolean);
    if (langs.some((l) => l.toLowerCase().startsWith("bn"))) return true;
  }
  return false;
}

function getInitialLang(): Lang {
  const stored = hasStoredPreference();
  if (stored) return stored;
  const cachedGeo = getCachedGeo();
  if (cachedGeo) return cachedGeo;
  return isLikelyBangladeshBrowser() ? "bn" : "en";
}

function applyHtmlLang(lang: Lang) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
}

async function detectCountryCode(signal: AbortSignal): Promise<string | null> {
  try {
    const res = await fetch("https://api.country.is/", { signal });
    if (res.ok) {
      const data = (await res.json()) as { country?: string };
      if (data.country) return data.country.toUpperCase();
    }
  } catch {
    /* fallback below */
  }

  try {
    const res = await fetch("https://ipwho.is/?fields=country_code", { signal });
    if (res.ok) {
      const data = (await res.json()) as { country_code?: string };
      if (data.country_code) return data.country_code.toUpperCase();
    }
  } catch {
    /* ignore network failures */
  }
  return null;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const initial = getInitialLang();
    applyHtmlLang(initial);
    return initial;
  });

  const busy = useRef(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const crestRef = useRef<SVGPathElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [switchLabel, setSwitchLabel] = useState("বাংলা");

  useEffect(() => {
    applyHtmlLang(lang);
  }, [lang]);

  // Auto-detect Bangladesh visitors via IP geolocation unless user manually selected a language.
  useEffect(() => {
    if (hasStoredPreference() || getCachedGeo()) return;

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2500);

    detectCountryCode(controller.signal).then((country) => {
      window.clearTimeout(timer);
      if (!country || hasStoredPreference()) return;
      const detected: Lang = country === "BD" ? "bn" : "en";
      try {
        sessionStorage.setItem(GEO_CACHE_KEY, detected);
      } catch {
        /* ignore */
      }
      setLangState(detected);
    });

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const setLang = useCallback(
    (next: Lang) => {
      if (next === lang || busy.current) return;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }

      const el = curtainRef.current;
      const d = pathRef.current;
      const c = crestRef.current;
      if (prefersReducedMotion() || !el || !d) {
        setLangState(next);
        window.requestAnimationFrame(() => ScrollTrigger.refresh());
        return;
      }

      busy.current = true;
      lockScroll();
      setSwitchLabel(next === "bn" ? "বাংলা" : "English");

      const state = { p: 0 };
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

      const root = document.documentElement;
      gsap
        .timeline()
        .set(el, { visibility: "visible" })
        .fromTo(state, { p: 0 }, { p: 1, duration: 0.56, ease: "power3.inOut", onUpdate: drawCover })
        .fromTo(labelRef.current, { yPercent: 115 }, { yPercent: 0, duration: 0.42, ease: "power3.out" }, 0.18)
        .add(() => {
          root.classList.add("is-covering");
          setLangState(next);
        })
        .to({}, { duration: 0.18 })
        .add(() => {
          root.classList.remove("is-covering");
          ScrollTrigger.refresh();
        })
        .to(labelRef.current, { yPercent: -115, duration: 0.36, ease: "power3.in" })
        .fromTo(
          state,
          { p: 0 },
          { p: 1, duration: 0.65, ease: "power3.inOut", onUpdate: drawReveal },
          "<0.08",
        )
        .add(() => {
          gsap.set(el, { visibility: "hidden" });
          busy.current = false;
          unlockScroll();
          ScrollTrigger.refresh();
        });
    },
    [lang],
  );

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "bn" : "en");
  }, [lang, setLang]);

  return (
    <LanguageContext.Provider value={{ lang, isBn: lang === "bn", setLang, toggleLang }}>
      {children}
      <div ref={curtainRef} className="curtain curtain--lang" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path ref={crestRef} className="curtain__crest" d="M0 100 L0 100 Q50 100 100 100 L100 100 Z" />
          <path ref={pathRef} d="M0 100 L0 100 Q50 100 100 100 L100 100 Z" />
        </svg>
        <div className="curtain__label">
          <span ref={labelRef}>{switchLabel}</span>
        </div>
      </div>
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
