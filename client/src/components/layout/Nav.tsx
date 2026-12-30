import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";
import { projectBySlug } from "@/lib/projects";
import { getLenis, lockScroll, unlockScroll } from "@/lib/scroll";
import { rippleFrom } from "@/lib/ripple";
import { CONTACT } from "@/lib/studio";
import Logo from "../brand/Logo";
import { TLink } from "../fx/Transition";

function LangSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={`lang-switch ${lang === "bn" ? "is-bn" : ""} ${className}`}
      role="group"
      aria-label="Language switch"
    >
      <span className="lang-switch__thumb" aria-hidden="true" />
      <button
        type="button"
        className={lang === "en" ? "is-on" : ""}
        aria-pressed={lang === "en"}
        onClick={(e) => {
          rippleFrom(e.currentTarget, 0.02);
          setLang("en");
        }}
      >
        EN
      </button>
      <button
        type="button"
        className={lang === "bn" ? "is-on" : ""}
        aria-pressed={lang === "bn"}
        onClick={(e) => {
          rippleFrom(e.currentTarget, 0.02);
          setLang("bn");
        }}
      >
        বাংলা
      </button>
    </div>
  );
}

export default function Nav() {
  const [location] = useLocation();
  const { lang } = useLang();
  const copy = SITE_COPY[lang];
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Pages whose top section has a light background (including light-themed case studies).
  const projectSlug = location.startsWith("/work/") ? location.slice("/work/".length) : "";
  const matchedProject = projectSlug ? projectBySlug(projectSlug) : undefined;
  const isLightTop =
    location === "/work" ||
    location === "/portfolio" ||
    location === "/services" ||
    location === "/about" ||
    location === "/privacy" ||
    location === "/terms" ||
    location === "/cookies" ||
    Boolean(matchedProject && !matchedProject.theme.dark);

  // Slide away while reading down, return on the way back up, and show solid backdrop after scrolling.
  useEffect(() => {
    let last = window.scrollY;
    setScrolled(last > 36);
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 180);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setHidden(false);
    setScrolled(window.scrollY > 36);
  }, [location]);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (getLenis()) unlockScroll();
    };
  }, [open]);

  const isActive = (href: string) => location === href || location.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`nav ${scrolled && !open ? "is-scrolled" : ""} ${isLightTop && !scrolled && !open ? "nav--light" : ""} ${hidden && !open ? "is-hidden" : ""} ${open ? "is-open" : ""}`}
      >
        <TLink href="/" className="nav__logo" aria-label={`${copy.brand.name}, ${copy.nav.homeLabel}`}>
          <Logo />
        </TLink>

        <nav className="nav__links" aria-label="Primary">
          {copy.nav.links.map((l) => (
            <TLink key={l.href} href={l.href} className={`nav__link ${isActive(l.href) ? "is-active" : ""}`}>
              <span data-text={l.label}>{l.label}</span>
            </TLink>
          ))}
        </nav>

        <div className="nav__right">
          <LangSwitcher />
          <TLink
            href="/contact"
            className="nav__cta"
            onPointerEnter={(e) => e.pointerType === "mouse" && rippleFrom(e.currentTarget, 0.03)}
          >
            <i aria-hidden="true" />
            {copy.nav.cta}
          </TLink>
          <button
            className="nav__burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      <div id="site-menu" className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav className="menu__links" aria-label="Menu">
          {[{ href: "/", label: copy.nav.homeLabel }, ...copy.nav.links].map((l, i) => (
            <TLink
              key={l.href}
              href={l.href}
              className="menu__link"
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
            >
              <small>0{i + 1}</small>
              {l.label}
            </TLink>
          ))}
        </nav>
        <div className="menu__foot">
          <LangSwitcher className="lang-switch--menu" />
          <a href={`mailto:${CONTACT.email}`} tabIndex={open ? 0 : -1}>
            {CONTACT.email}
          </a>
          <div className="menu__foot-direct">
            <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
              {copy.nav.waPrefix}: {CONTACT.phoneDisplay}
            </a>
            <span>·</span>
            <a href={CONTACT.phoneHref} tabIndex={open ? 0 : -1}>
              {copy.nav.callPrefix}: {CONTACT.phoneDisplay}
            </a>
            <span>·</span>
            <a href={CONTACT.facebookHref} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              Facebook: {CONTACT.facebookHandle}
            </a>
            <span>·</span>
            <a href={CONTACT.instagramHref} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              Instagram: {CONTACT.instagramHandle}
            </a>
          </div>
          <span>{copy.nav.cities}</span>
        </div>
      </div>
    </>
  );
}
