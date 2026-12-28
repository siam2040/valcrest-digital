import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import gsap from "gsap";
import { ArrowUpRight, Phone } from "lucide-react";
import { useTransition } from "@/components/fx/Transition";
import Words from "@/components/fx/Words";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";
import Page from "@/components/layout/Page";
import ProjectCard from "@/components/work/ProjectCard";
import ProjectCover from "@/components/work/ProjectCover";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";
import { categories, projects } from "@/lib/projects";
import { rippleFrom } from "@/lib/ripple";
import { CONTACT } from "@/lib/studio";

type View = "grid" | "index";

export default function Work() {
  const { lang } = useLang();
  const copy = SITE_COPY[lang];
  const wp = copy.workPage;
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [view, setView] = useState<View>("grid");
  const [hovered, setHovered] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const { fly, go } = useTransition();

  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  // In index view a cover preview trails the pointer.
  useEffect(() => {
    const el = preview.current;
    if (!el || view !== "index") return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [view]);

  const openRow = (e: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const el = preview.current;
    if (el && hovered === slug && el.getBoundingClientRect().width > 0) fly(slug, el);
    else go(`/work/${slug}`);
  };

  return (
    <Page title={wp.pageTitle} className="work-page">
      <section className="phero">
        <span className="eyebrow" data-rv="fade">
          <i />
          {wp.eyebrow}
        </span>
        <div className="phero__title-row">
          <Words as="h1" className="phero__title" text={wp.title} delay={100} step={110} />
          <sup className="phero__count" data-rv="fade" style={{ "--d": "500ms" } as CSSProperties}>
            ({String(projects.length).padStart(2, "0")})
          </sup>
        </div>
        <p className="phero__lede" data-rv="up" style={{ "--d": "350ms" } as CSSProperties}>
          {wp.lede}
        </p>
        <div className="direct-actions-row phero__direct" data-rv="up" style={{ "--d": "450ms" } as CSSProperties}>
          <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="direct-pill direct-pill--wa-dark">
            <WhatsAppIcon size={16} />
            <span>
              {copy.cta.waBtn} {CONTACT.phoneDisplay}
            </span>
          </a>
          <a href={CONTACT.phoneHref} className="direct-pill direct-pill--call-dark">
            <Phone size={15} />
            <span>
              {copy.cta.callBtn} {CONTACT.phoneDisplay}
            </span>
          </a>
        </div>
      </section>

      <section className="section section--flush">
        <div className="toolbar" data-rv="fade">
          <div className="chips" role="tablist" aria-label="Filter by discipline">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                className={`chip ${filter === c ? "is-on" : ""}`}
                onClick={(e) => {
                  rippleFrom(e.currentTarget, 0.06);
                  setFilter(c);
                }}
              >
                {wp.categories[c] ?? c}
                <sup>{c === "All" ? projects.length : projects.filter((p) => p.category === c).length}</sup>
              </button>
            ))}
          </div>
          <div className="view-toggle" role="group" aria-label="Layout">
            {(["grid", "index"] as View[]).map((v) => (
              <button
                key={v}
                className={view === v ? "is-on" : ""}
                aria-pressed={view === v}
                onClick={(e) => {
                  rippleFrom(e.currentTarget, 0.05);
                  setView(v);
                }}
              >
                {v === "grid" ? wp.gridLabel : wp.indexLabel}
              </button>
            ))}
          </div>
        </div>

        {view === "grid" ? (
          <div className="work__grid work__grid--even" key={`grid-${filter}`}>
            {shown.map((p, i) => (
              <div key={p.slug} className={`work__cell work__cell--${i % 3 === 0 ? "full" : "half"}`}>
                <ProjectCard project={p} index={i} />
              </div>
            ))}
          </div>
        ) : (
          <div className="windex" key={`index-${filter}`} onPointerLeave={() => setHovered(null)}>
            {shown.map((p, i) => (
              <a
                key={p.slug}
                href={`/work/${p.slug}`}
                className={`windex__row ${hovered && hovered !== p.slug ? "is-dim" : ""}`}
                onPointerEnter={() => setHovered(p.slug)}
                onFocus={() => setHovered(p.slug)}
                onClick={(e) => openRow(e, p.slug)}
                data-rv="up"
                style={{ "--d": `${i * 60}ms` } as CSSProperties}
              >
                <span className="windex__idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="windex__name">{p.name}</span>
                <span className="windex__disc">{p.discipline}</span>
                <span className="windex__sector">{p.sector}</span>
                <span className="windex__year">{p.year}</span>
                <ArrowUpRight size={22} strokeWidth={1.4} />
              </a>
            ))}
            <div ref={preview} className={`windex__preview ${hovered ? "is-on" : ""}`} aria-hidden="true">
              {projects.map((p) => (
                <div key={p.slug} className={`windex__cover ${hovered === p.slug ? "is-on" : ""}`}>
                  <ProjectCover project={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </Page>
  );
}
