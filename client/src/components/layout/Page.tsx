import { useEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";
import { useReveal } from "../fx/useReveal";
import CTA from "./CTA";
import Footer from "./Footer";

interface PageProps {
  title: string;
  children: ReactNode;
  className?: string;
  /** Hide the closing call to action (the contact page is its own). */
  cta?: boolean;
  footer?: boolean;
}

/** Shared page shell: document title, scroll reveals, closing CTA and footer. */
export default function Page({ title, children, className = "", cta = true, footer = true }: PageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { lang } = useLang();
  useReveal(ref);

  useEffect(() => {
    document.title = `${title} — ${SITE_COPY[lang].brand.pageTitleSuffix}`;
  }, [title, lang]);

  useEffect(() => {
    // Layout shifts once fonts land; keep scroll-driven effects aligned.
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div ref={ref} className={`page ${className}`}>
      <main>{children}</main>
      {cta && <CTA />}
      {footer && <Footer />}
    </div>
  );
}
