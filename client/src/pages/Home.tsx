import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import Btn from "@/components/fx/Btn";
import Counter from "@/components/fx/Counter";
import Marquee from "@/components/fx/Marquee";
import { TLink } from "@/components/fx/Transition";
import WaterScene from "@/components/fx/WaterScene";
import Words from "@/components/fx/Words";
import Page from "@/components/layout/Page";
import ProjectCard from "@/components/work/ProjectCard";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import { rippleFrom } from "@/lib/ripple";
import { prefersReducedMotion } from "@/lib/scroll";

const CLIENTS = [
  { name: "Aurel", cls: "serif" },
  { name: "HALDEN", cls: "spaced" },
  { name: "Lumen Atelier", cls: "serif-i" },
  { name: "solace", cls: "soft" },
  { name: "MERIDIAN", cls: "wide" },
  { name: "Nord Kinetic", cls: "heavy" },
];

const MANIFESTO =
  "Valcrest is a design and engineering studio for brands that refuse to look like everyone else. We make websites, products and identities that move beautifully, load instantly and are remembered long after the tab is closed.";

const STATS = [
  { value: "150+", label: "Projects delivered" },
  { value: "48", label: "Client partnerships" },
  { value: "14", label: "Countries reached" },
  { value: "3", label: "Studios, one team" },
];

const COLLABORATOR_AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=120&q=80",
];

const FEATURED = projects.slice(0, 4);
const LAYOUT = ["wide", "tall drop", "tall", "wide drop"];

export default function Home() {
  const { lang } = useLang();
  const copy = SITE_COPY[lang];
  const manifesto = useRef<HTMLParagraphElement>(null);
  const reelStage = useRef<HTMLElement>(null);
  const reelBox = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [quote, setQuote] = useState(0);
  const quotes = projects.slice(0, 4).map((p) => ({ ...p.quote, slug: p.slug }));

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Manifesto ink-fill, showreel scroll-expansion, and work parallax.
  useEffect(() => {
    const el = manifesto.current;
    const stage = reelStage.current;
    const box = reelBox.current;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (stage && box) {
        const isMobile = window.matchMedia("(max-width: 720px)").matches;
        gsap.fromTo(
          box,
          {
            width: isMobile ? "88%" : "66%",
            height: isMobile ? "44svh" : "54svh",
            borderRadius: isMobile ? "20px" : "28px",
          },
          {
            width: "100%",
            height: "100svh",
            borderRadius: "0px",
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top 82%",
              end: "bottom bottom",
              scrub: 0.45,
            },
          },
        );
      }

      if (el) {
        const words = el.querySelectorAll("span");
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 45%", scrub: 0.6 },
          },
        );
      }

      // Offset columns drift at different speeds.
      gsap.utils.toArray<HTMLElement>(".work__cell--drop").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 60 },
          { y: -60, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    });
    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [lang]);

  const turn = (dir: number, el: HTMLElement) => {
    rippleFrom(el, 0.08);
    setQuote((q) => (q + dir + quotes.length) % quotes.length);
  };

  return (
    <Page title={copy.hero.pageTitle} className="home">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero">
        <WaterScene />
        <div className="hero__shade" aria-hidden="true" />
        <div className="hero__inner">
          <div className="hero__top" data-rv="fade" style={{ "--d": "500ms" } as CSSProperties}>
            <span>{copy.hero.role}</span>
            <span>{copy.hero.cities}</span>
          </div>

          <Words
            as="h1"
            className="hero__title"
            text={copy.hero.title}
            delay={120}
            step={130}
          />

          <div className="hero__bottom">
            <p className="hero__lede" data-rv="up" style={{ "--d": "620ms" } as CSSProperties}>
              {copy.hero.lede}
            </p>
            <div className="hero__actions" data-rv="up" style={{ "--d": "740ms" } as CSSProperties}>
              <Btn href="/work" variant="accent" size="lg">
                {copy.hero.primaryCta}
              </Btn>
              <Btn href="/contact" variant="outline" size="lg">
                {copy.hero.secondaryCta}
              </Btn>
            </div>
            <div className="hero__scroll" data-rv="fade" style={{ "--d": "1000ms" } as CSSProperties}>
              <span>{copy.hero.scroll}</span>
              <i />
            </div>
          </div>
        </div>
      </section>

      {/* ── Showreel Video (expands to full screen on scroll) ── */}
      <section className="hero-visual-stage" ref={reelStage} aria-label="Agency Showreel">
        <div className="hero-visual-pin">
          <div className="hero-visual" ref={reelBox}>
            <video
              ref={videoRef}
              src="/assets/Showreel_Final.mp4"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              controls={false}
              className="hero-visual__video"
            />
            <div className="hero-visual__shade" aria-hidden="true" />
            <div className="hero-image-caption">
              <span>{copy.hero.showreelLeft}</span>
              <span>
                {copy.hero.showreelRight} <ArrowDownRight size={15} />
              </span>
            </div>
            <button
              type="button"
              className="hero-sound-toggle"
              onClick={(e) => {
                rippleFrom(e.currentTarget, 0.02);
                toggleSound();
              }}
              aria-label={isMuted ? copy.hero.soundOn : copy.hero.soundOff}
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              <span>{isMuted ? copy.hero.soundOff : copy.hero.soundOn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── Clients ──────────────────────────────────────────── */}
      <section className="clients" aria-label="Selected clients">
        <span className="clients__label">{copy.home.trustedBy}</span>
        <Marquee speed={38}>
          {CLIENTS.map((c) => (
            <span className={`clients__name clients__name--${c.cls}`} key={c.name}>
              {c.name}
              <i aria-hidden="true" />
            </span>
          ))}
        </Marquee>
      </section>

      {/* ── Studio ───────────────────────────────────────────── */}
      <section className="section intro">
        <div className="section__head">
          <span className="eyebrow" data-rv="fade">
            <i />
            {copy.home.studioEyebrow}
          </span>
        </div>
        <div className="intro__lead">
          <p className="intro__text" ref={manifesto}>
            {copy.home.manifesto.split(" ").map((w, i) => (
              <span key={i}>{w} </span>
            ))}
          </p>
          <figure className="intro__founder" data-rv="up">
            <div className="intro__founder-media" data-rv="clip">
              <img src="/assets/rakibul-islam.jpg" alt={copy.home.founder.name} loading="lazy" />
            </div>
            <figcaption>
              <strong>{copy.home.founder.name}</strong>
              <span>{copy.home.founder.role}</span>
            </figcaption>
          </figure>
        </div>
        <div className="intro__foot">
          <div className="intro__about" data-rv="up">
            <p>{copy.home.studioAboutCopy}</p>
            <Btn href="/about" variant="solid">
              {copy.home.aboutBtn}
            </Btn>
          </div>
          <dl className="stats">
            {copy.home.stats.map((s, i) => (
              <div className="stat" key={s.label} data-rv="up" style={{ "--d": `${i * 90}ms` } as CSSProperties}>
                <dt>
                  <Counter value={s.value} />
                </dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── Studio Bento Grid ─────────────────────────────── */}
        <div className="about-bento-grid">
          <div className="about-bento-card card-avatars" data-rv="up" style={{ "--d": "0ms" } as CSSProperties}>
            <div className="avatars-cluster">
              {COLLABORATOR_AVATARS.map((url, i) => (
                <img key={i} src={url} alt={`Collaborator ${i + 1}`} className="avatar-img" loading="lazy" />
              ))}
            </div>
            <div className="bento-card-bottom">
              <span className="bento-label">{copy.home.bento.collabLabel}</span>
              <strong className="bento-stat">
                <Counter value="48+" />
              </strong>
            </div>
          </div>

          <div className="about-bento-card card-awards" data-rv="up" style={{ "--d": "90ms" } as CSSProperties}>
            <div className="bento-card-top">
              <span className="bento-label">{copy.home.bento.awardsLabel}</span>
              <div className="badge-seal" aria-hidden="true">
                <svg viewBox="0 0 100 100" className="badge-seal-svg">
                  <path
                    id="bentoCirclePath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="none"
                  />
                  <text className="badge-seal-text">
                    <textPath href="#bentoCirclePath" startOffset="0%">
                      BEST AI AGENCY 2026 • BEST AGENCY •
                    </textPath>
                  </text>
                </svg>
                <div className="badge-seal-icon">★</div>
              </div>
            </div>
            <strong className="bento-stat">
              <Counter value="12+" />
            </strong>
            <p className="bento-copy">{copy.home.bento.awardsCopy}</p>
          </div>

          <div className="about-bento-card card-projects" data-rv="up" style={{ "--d": "180ms" } as CSSProperties}>
            <p className="bento-header-copy">{copy.home.bento.projectsTopCopy}</p>
            <div className="bento-card-split">
              <div className="bento-thumb">
                <img src="/assets/system.jpg" alt="Projects delivered preview" loading="lazy" />
              </div>
              <div className="bento-thumb-info">
                <span className="bento-label">{copy.home.bento.projectsLabel}</span>
                <strong className="bento-stat">
                  <Counter value="150+" />
                </strong>
              </div>
            </div>
          </div>

          <div className="about-bento-card card-global" data-rv="up" style={{ "--d": "270ms" } as CSSProperties}>
            <div className="card-global-bg" aria-hidden="true">
              <img src="/assets/studio.jpg" alt="" loading="lazy" />
              <div className="card-global-glass" />
            </div>
            <div className="bento-card-content">
              <span className="bento-label">{copy.home.bento.countriesLabel}</span>
              <strong className="bento-stat">
                <Counter value="14+" />
              </strong>
              <p className="bento-copy">{copy.home.bento.countriesCopy}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Work ─────────────────────────────────────────────── */}
      <section className="section work">
        <div className="section__head section__head--split">
          <div>
            <span className="eyebrow" data-rv="fade">
              <i />
              {copy.home.workEyebrow}
            </span>
            <Words as="h2" className="display" text={copy.home.workTitle} />
          </div>
          <TLink href="/work" className="link-arrow" data-rv="fade">
            {copy.home.allProjects}
            <sup>{String(projects.length).padStart(2, "0")}</sup>
            <ArrowUpRight size={18} strokeWidth={1.75} />
          </TLink>
        </div>

        <div className="work__grid">
          {FEATURED.map((p, i) => (
            <div
              key={p.slug}
              className={`work__cell ${LAYOUT[i]
                .split(" ")
                .map((c) => `work__cell--${c}`)
                .join(" ")}`}
            >
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </div>

        <div className="work__more" data-rv="up">
          <Btn href="/work" variant="solid" size="lg">
            {copy.home.browseAllCases}
          </Btn>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────── */}
      <section className="section section--dark services">
        <div className="section__head section__head--split">
          <div>
            <span className="eyebrow eyebrow--light" data-rv="fade">
              <i />
              {copy.home.servicesEyebrow}
            </span>
            <Words as="h2" className="display" text={copy.home.servicesTitle} />
          </div>
          <p className="section__aside" data-rv="up">
            {copy.home.servicesAside}
          </p>
        </div>

        <div className="svc-list">
          {copy.services.map((s) => (
            <TLink href="/services" className="svc-row" key={s.id} data-rv="up">
              <span className="svc-row__fill" aria-hidden="true" />
              <span className="svc-row__num">{s.num}</span>
              <span className="svc-row__title">{s.short}</span>
              <span className="svc-row__copy">{s.subtitle}</span>
              <span className="svc-row__tags">
                {s.tech.slice(0, 3).map((t) => (
                  <em key={t}>{t}</em>
                ))}
              </span>
              <span className="svc-row__arrow" aria-hidden="true">
                <ArrowUpRight size={26} strokeWidth={1.25} />
              </span>
            </TLink>
          ))}
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section className="section process">
        <div className="section__head section__head--split">
          <div>
            <span className="eyebrow" data-rv="fade">
              <i />
              {copy.home.processEyebrow}
            </span>
            <Words as="h2" className="display" text={copy.home.processTitle} />
          </div>
          <p className="section__aside" data-rv="up">
            {copy.home.processAside}
          </p>
        </div>
        <div className="steps">
          {copy.processSteps.map((s, i) => (
            <article className="step" key={s.step} data-rv="up" style={{ "--d": `${i * 110}ms` } as CSSProperties}>
              <span className="step__rule" aria-hidden="true" />
              <span className="step__num">{s.step}</span>
              <span className="step__time">{s.timeline}</span>
              <h3>{s.phase}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Voices ───────────────────────────────────────────── */}
      <section className="section section--paper voices">
        <span className="eyebrow" data-rv="fade">
          <i />
          {copy.home.voicesEyebrow}
        </span>
        <div className="voices__stage" data-rv="up">
          {quotes.map((q, i) => (
            <figure className={`voice ${i === quote ? "is-active" : ""}`} key={q.slug} aria-hidden={i !== quote}>
              <blockquote>“{q.text}”</blockquote>
              <figcaption>
                <b>{q.author}</b>
                <span>{q.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="voices__nav" data-rv="fade">
          <span className="voices__count">
            {String(quote + 1).padStart(2, "0")} <i /> {String(quotes.length).padStart(2, "0")}
          </span>
          <div>
            <button className="round-btn" aria-label={copy.home.prevQuote} onClick={(e) => turn(-1, e.currentTarget)}>
              <ArrowLeft size={18} strokeWidth={1.75} />
            </button>
            <button className="round-btn" aria-label={copy.home.nextQuote} onClick={(e) => turn(1, e.currentTarget)}>
              <ArrowRight size={18} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </section>
    </Page>
  );
}
