import { useState, type CSSProperties } from "react";
import { Check, Phone, Plus } from "lucide-react";
import Btn from "@/components/fx/Btn";
import Marquee from "@/components/fx/Marquee";
import Words from "@/components/fx/Words";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";
import Page from "@/components/layout/Page";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";
import { rippleFrom } from "@/lib/ripple";
import { CONTACT, techStack } from "@/lib/studio";

/** Line-drawn emblem for each discipline. */
function Glyph({ id }: { id: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, vectorEffect: "non-scaling-stroke" as const };
  return (
    <svg className="glyph" viewBox="0 0 200 200" aria-hidden="true">
      {id === "flagship-web" && (
        <g {...common}>
          <rect x="20" y="34" width="160" height="132" rx="10" />
          <path d="M20 62h160M74 62v104M74 112h106" />
          <circle cx="36" cy="48" r="3" />
          <circle cx="48" cy="48" r="3" />
        </g>
      )}
      {id === "workflow-automation" && (
        <g {...common}>
          <circle cx="44" cy="60" r="18" />
          <circle cx="156" cy="60" r="18" />
          <circle cx="100" cy="144" r="20" />
          <path d="M62 60h76M54 75l36 53M146 75l-36 53" />
        </g>
      )}
      {id === "ghl-crm" && (
        <g {...common}>
          <path d="M30 40h140l-52 64v54l-36-16v-38z" />
          <path d="M52 64h96" />
        </g>
      )}
      {id === "headless-commerce" && (
        <g {...common}>
          <path d="M100 22l68 39v78l-68 39-68-39V61z" />
          <path d="M32 61l68 39 68-39M100 100v78" />
          <path d="M66 41.5l68 39" />
        </g>
      )}
      {id === "cms-frameworks" && (
        <g {...common}>
          <rect x="28" y="32" width="144" height="36" rx="8" />
          <rect x="28" y="82" width="144" height="36" rx="8" />
          <rect x="28" y="132" width="144" height="36" rx="8" />
          <circle cx="50" cy="50" r="4" />
          <circle cx="50" cy="100" r="4" />
          <circle cx="50" cy="150" r="4" />
        </g>
      )}
      {id === "webgl-motion" && (
        <g {...common}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M10 ${60 + i * 18}c30 -${28 - i * 3} 60 ${28 - i * 3} 90 0s60 -${28 - i * 3} 90 0`} />
          ))}
        </g>
      )}
      {id === "brand-identity" && (
        <g {...common}>
          <circle cx="78" cy="100" r="58" />
          <circle cx="122" cy="100" r="58" />
          <path d="M100 46.5v107" />
        </g>
      )}
    </svg>
  );
}

export default function Services() {
  const { lang } = useLang();
  const copy = SITE_COPY[lang];
  const sp = copy.servicesPage;
  const [open, setOpen] = useState(0);

  return (
    <Page title={sp.pageTitle} className="services-page">
      <section className="phero">
        <span className="eyebrow" data-rv="fade">
          <i />
          {sp.eyebrow}
        </span>
        <Words as="h1" className="phero__title" text={sp.title} delay={100} step={90} />
        <p className="phero__lede" data-rv="up" style={{ "--d": "350ms" } as CSSProperties}>
          {sp.lede}
        </p>
      </section>

      <section className="section section--flush svc-blocks">
        {copy.services.map((s) => (
          <article className="svc" key={s.id} id={s.id}>
            <div className="svc__side">
              <span className="svc__num" data-rv="fade">
                {s.num}
              </span>
              <div className="svc__glyph" data-rv="fade">
                <Glyph id={s.id} />
              </div>
            </div>
            <div className="svc__body">
              <Words as="h2" className="display display--lg" text={s.title} step={60} />
              <p className="svc__sub" data-rv="up">
                {s.subtitle}
              </p>
              <p className="svc__desc" data-rv="up">
                {s.desc}
              </p>
              <ul className="svc__list">
                {s.deliverables.map((d, i) => (
                  <li key={d} data-rv="up" style={{ "--d": `${i * 60}ms` } as CSSProperties}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {d}
                  </li>
                ))}
              </ul>
              <div className="svc__tech" data-rv="fade">
                {s.tech.map((t) => (
                  <em key={t}>{t}</em>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="section section--dark">
        <div className="section__head section__head--split">
          <div>
            <span className="eyebrow eyebrow--light" data-rv="fade">
              <i />
              {sp.processEyebrow}
            </span>
            <Words as="h2" className="display" text={sp.processTitle} />
          </div>
          <p className="section__aside" data-rv="up">
            {sp.processAside}
          </p>
        </div>
        <div className="steps steps--dark">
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

      <section className="stack" aria-label="Technology">
        <Marquee speed={46}>
          {techStack.map((t) => (
            <span className="stack__item" key={t}>
              {t}
              <i aria-hidden="true" />
            </span>
          ))}
        </Marquee>
      </section>

      <section className="section">
        <div className="section__head section__head--split">
          <div>
            <span className="eyebrow" data-rv="fade">
              <i />
              {sp.modelsEyebrow}
            </span>
            <Words as="h2" className="display" text={sp.modelsTitle} />
          </div>
          <p className="section__aside" data-rv="up">
            {sp.modelsAside}
          </p>
        </div>
        <div className="models">
          {copy.engagementModels.map((m, i) => (
            <article className="model" key={m.name} data-rv="up" style={{ "--d": `${i * 110}ms` } as CSSProperties}>
              <header>
                <span className="model__time">{m.timeline}</span>
                <h3>{m.name}</h3>
                <span className="model__tag">{m.tagline}</span>
              </header>
              <p>{m.desc}</p>
              <ul>
                {m.features.map((f) => (
                  <li key={f}>
                    <Check size={15} strokeWidth={2} />
                    {f}
                  </li>
                ))}
              </ul>
              <Btn href="/contact" variant={i === 0 ? "accent" : "outline"}>
                {sp.enquire}
              </Btn>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--paper faq">
        <div className="faq__intro">
          <span className="eyebrow" data-rv="fade">
            <i />
            {sp.faqEyebrow}
          </span>
          <Words as="h2" className="display" text={sp.faqTitle} />
          <p data-rv="up">{sp.faqCopy}</p>
          <div className="direct-actions-row" data-rv="up" style={{ marginTop: "1.5rem" }}>
            <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="direct-pill direct-pill--wa-dark">
              <WhatsAppIcon size={16} />
              <span>{sp.waLabel}</span>
            </a>
            <a href={CONTACT.phoneHref} className="direct-pill direct-pill--call-dark">
              <Phone size={15} />
              <span>
                {sp.callLabel} {CONTACT.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
        <div className="faq__list">
          {copy.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq__item ${isOpen ? "is-open" : ""}`} key={f.question} data-rv="up">
                <button
                  aria-expanded={isOpen}
                  onClick={(e) => {
                    rippleFrom(e.currentTarget, 0.05, 60);
                    setOpen(isOpen ? -1 : i);
                  }}
                >
                  <span>{f.question}</span>
                  <Plus size={22} strokeWidth={1.4} />
                </button>
                <div className="faq__answer">
                  <div>
                    <p>{f.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </Page>
  );
}
