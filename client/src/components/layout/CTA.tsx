import { ArrowUpRight, Phone } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";
import { rippleFrom } from "@/lib/ripple";
import { CONTACT } from "@/lib/studio";
import Magnetic from "../fx/Magnetic";
import { TLink } from "../fx/Transition";
import Words from "../fx/Words";
import { WhatsAppIcon } from "./FloatingWhatsApp";

/** The closing invitation shown above the footer on every page. */
export default function CTA() {
  const { lang } = useLang();
  const copy = SITE_COPY[lang].cta;

  return (
    <section className="cta">
      <video
        className="cta__video"
        src="/assets/forest-sprite-75ea6a5cb9.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className="cta__overlay" aria-hidden="true" />
      <div className="cta__glow" aria-hidden="true" />
      <span className="eyebrow eyebrow--light" data-rv="fade">
        <i />
        {copy.eyebrow}
      </span>
      <Words as="h2" className="cta__title" text={copy.title} step={70} />
      <div className="cta__row">
        <p data-rv="up">{copy.body}</p>
        <Magnetic strength={0.3}>
          <TLink
            href="/contact"
            className="cta__disc"
            onPointerEnter={(e) => e.pointerType === "mouse" && rippleFrom(e.currentTarget, 0.03, 90)}
          >
            <span>{copy.disc}</span>
            <ArrowUpRight size={26} strokeWidth={1.5} />
          </TLink>
        </Magnetic>
      </div>
      <div className="cta__channels" data-rv="fade">
        <a className="cta__mail" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
        <div className="cta__direct-btns">
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="direct-pill direct-pill--wa"
            onPointerEnter={(e) => e.pointerType === "mouse" && rippleFrom(e.currentTarget, 0.02)}
          >
            <WhatsAppIcon size={17} />
            <span>
              {copy.waBtn} {CONTACT.phoneDisplay}
            </span>
          </a>
          <a
            href={CONTACT.phoneHref}
            className="direct-pill direct-pill--call"
            onPointerEnter={(e) => e.pointerType === "mouse" && rippleFrom(e.currentTarget, 0.02)}
          >
            <Phone size={16} />
            <span>
              {copy.callBtn} {CONTACT.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
