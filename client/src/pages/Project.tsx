import { useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useParams } from "wouter";
import Counter from "@/components/fx/Counter";
import { TLink, useTransition } from "@/components/fx/Transition";
import Words from "@/components/fx/Words";
import Page from "@/components/layout/Page";
import ProjectCover from "@/components/work/ProjectCover";
import { PaletteBoard, PhoneBoard, SiteBoard, TypeBoard, WordmarkBoard } from "@/components/work/ProjectPanels";
import { nextProject, projectBySlug, projects } from "@/lib/projects";
import { prefersReducedMotion } from "@/lib/scroll";
import { useLang } from "@/contexts/LanguageContext";
import NotFound from "./NotFound";

export default function Project() {
  const { isBn } = useLang();
  const { slug = "" } = useParams<{ slug: string }>();
  const project = projectBySlug(slug);
  const hero = useRef<HTMLDivElement>(null);
  const nextMedia = useRef<HTMLDivElement>(null);
  const { fly } = useTransition();

  // The cover sinks and dims slightly as the story scrolls over it.
  useEffect(() => {
    const el = hero.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to(el.querySelector(".case-hero__art"), {
        yPercent: 14,
        scale: 1.06,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => ctx.revert();
  }, [slug]);

  if (!project) return <NotFound />;

  const next = nextProject(project.slug);
  const index = projects.findIndex((p) => p.slug === project.slug);

  const openNext = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (nextMedia.current) fly(next.slug, nextMedia.current);
  };

  return (
    <Page title={project.name} className="case" key={project.slug}>
      <section className="case-hero" ref={hero}>
        <div className="case-hero__art">
          <ProjectCover project={project} />
        </div>
        <div className="case-hero__bar">
          <span>
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <span>{project.discipline}</span>
          <span>{project.year}</span>
          <span className="case-hero__scroll">
            {isBn ? "নিচে দেখুন" : "Scroll"} <ArrowDown size={14} />
          </span>
        </div>
      </section>

      <section className="section case-intro">
        <TLink href="/work" className="back-link" data-rv="fade">
          {isBn ? "← সব প্রজেক্ট" : "← All work"}
        </TLink>
        <div className="case-intro__grid">
          <div>
            <span className="eyebrow" data-rv="fade">
              <i />
              {project.name} · {project.sector}
            </span>
            <Words as="h1" className="display display--xl" text={project.tagline} delay={150} step={80} />
          </div>
          <p className="case-intro__summary" data-rv="up" style={{ "--d": "300ms" } as CSSProperties}>
            {project.summary}
          </p>
        </div>

        <dl className="case-meta" data-rv="up">
          <div>
            <dt>{isBn ? "ক্লায়েন্ট" : "Client"}</dt>
            <dd>{project.name}</dd>
          </div>
          <div>
            <dt>{isBn ? "লোকেশন" : "Location"}</dt>
            <dd>{project.location}</dd>
          </div>
          <div>
            <dt>{isBn ? "সাল" : "Year"}</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>{isBn ? "সময়কাল" : "Timeline"}</dt>
            <dd>{project.timeline}</dd>
          </div>
          <div className="case-meta__wide">
            <dt>{isBn ? "কাজের পরিধি" : "Scope"}</dt>
            <dd>
              {project.services.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </dd>
          </div>
        </dl>
      </section>

      <section className="section section--tight">
        <SiteBoard project={project} />
      </section>

      <section className="section case-story">
        <div className="case-story__block">
          <span className="eyebrow" data-rv="fade">
            <i />
            {isBn ? "(০১) চ্যালেঞ্জ" : "(01) Challenge"}
          </span>
          <p data-rv="up">{project.challenge}</p>
        </div>
        <div className="case-story__block">
          <span className="eyebrow" data-rv="fade">
            <i />
            {isBn ? "(০২) সমাধান" : "(02) Approach"}
          </span>
          <p data-rv="up">{project.approach}</p>
        </div>
      </section>

      <section className="section section--tight case-boards">
        <PaletteBoard project={project} />
        <TypeBoard project={project} />
        <PhoneBoard project={project} />
        <WordmarkBoard project={project} />
      </section>

      <section className="section case-outcome">
        <div className="case-outcome__text">
          <span className="eyebrow" data-rv="fade">
            <i />
            {isBn ? "(০৩) ফলাফল" : "(03) Outcome"}
          </span>
          <Words as="p" className="display display--md" text={project.outcome} step={18} />
        </div>
        <dl className="case-metrics">
          {project.metrics.map((m, i) => (
            <div key={m.label} data-rv="up" style={{ "--d": `${i * 100}ms` } as CSSProperties}>
              <dt>
                <Counter value={m.value} />
              </dt>
              <dd>{m.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section section--paper case-quote">
        <blockquote data-rv="up">“{project.quote.text}”</blockquote>
        <p data-rv="fade">
          <b>{project.quote.author}</b>
          <span>{project.quote.role}</span>
        </p>
      </section>

      <a href={`/work/${next.slug}`} className="case-next" onClick={openNext} data-cursor="Next">
        <div className="case-next__head">
          <span className="eyebrow eyebrow--light">
            <i />
            {isBn ? "পরবর্তী প্রজেক্ট" : "Next project"}
          </span>
          <span className="case-next__name">
            {next.name}
            <ArrowUpRight size={56} strokeWidth={1} />
          </span>
          <span className="case-next__disc">{next.discipline}</span>
        </div>
        <div className="case-next__media" ref={nextMedia}>
          <ProjectCover project={next} />
        </div>
      </a>
    </Page>
  );
}
