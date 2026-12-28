import { type CSSProperties, type ReactNode } from "react";
import { Phone } from "lucide-react";
import Words from "@/components/fx/Words";
import { TLink } from "@/components/fx/Transition";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";
import Page from "@/components/layout/Page";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";
import { CONTACT } from "@/lib/studio";

export interface LegalSection {
  id: string;
  num: string;
  title: string;
  body: string[];
  bullets?: string[];
}

interface LegalPageProps {
  title: string;
  headline: string;
  eyebrow: string;
  updated: string;
  lede: string;
  currentPath: "/privacy" | "/terms" | "/cookies";
  sections: LegalSection[];
  extra?: ReactNode;
}

export default function LegalPage({
  title,
  headline,
  eyebrow,
  updated,
  lede,
  currentPath,
  sections,
  extra,
}: LegalPageProps) {
  const { lang } = useLang();
  const copy = SITE_COPY[lang];

  return (
    <Page title={title} className="legal-page">
      <section className="phero">
        <span className="eyebrow" data-rv="fade">
          <i />
          {eyebrow} · {updated}
        </span>
        <Words as="h1" className="phero__title" text={headline} delay={100} step={90} />
        <p className="phero__lede" data-rv="up" style={{ "--d": "300ms" } as CSSProperties}>
          {lede}
        </p>
        <div className="legal-tabs" data-rv="fade" style={{ "--d": "400ms" } as CSSProperties}>
          {copy.legal.tabs.map((t) => (
            <TLink key={t.href} href={t.href} className={`chip ${currentPath === t.href ? "is-on" : ""}`}>
              {t.label}
            </TLink>
          ))}
        </div>
      </section>

      <section className="section section--flush legal-body">
        <aside className="legal-aside" data-rv="up">
          <span className="eyebrow">
            <i />
            {copy.legal.contents}
          </span>
          <nav className="legal-toc" aria-label="Document sections">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                <span>{s.num}</span>
                {s.title}
              </a>
            ))}
          </nav>

          <div className="legal-help">
            <small>{copy.legal.helpLabel}</small>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <div className="direct-actions-row">
              <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="direct-pill direct-pill--wa-dark">
                <WhatsAppIcon size={15} />
                <span>{copy.cta.waBtn}</span>
              </a>
              <a href={CONTACT.phoneHref} className="direct-pill direct-pill--call-dark">
                <Phone size={14} />
                <span>{CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </aside>

        <div className="legal-content">
          {extra}
          {sections.map((s) => (
            <article className="legal-section" key={s.id} id={s.id} data-rv="up">
              <div className="legal-section__head">
                <span className="legal-section__num">{s.num}</span>
                <h2>{s.title}</h2>
              </div>
              {s.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {s.bullets && (
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>
    </Page>
  );
}
