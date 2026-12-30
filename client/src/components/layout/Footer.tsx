import { ArrowUp, Facebook, Instagram } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";
import { scrollToTop } from "@/lib/scroll";
import { rippleFrom } from "@/lib/ripple";
import { CONTACT } from "@/lib/studio";
import Logo, { SparklesPair } from "../brand/Logo";
import { TLink } from "../fx/Transition";

export default function Footer() {
  const { lang } = useLang();
  const copy = SITE_COPY[lang];
  const f = copy.footer;

  return (
    <footer className="footer">
      <div className="footer__follow" data-rv="up">
        <div className="footer__follow-text">
          <span className="footer__kicker">{f.followKicker}</span>
          <p>{f.followText}</p>
        </div>
        <div className="footer__follow-btns">
          <a href={CONTACT.facebookHref} target="_blank" rel="noopener noreferrer" className="footer__follow-btn">
            <Facebook size={19} />
            <span>
              <b>Facebook</b>
              <small>facebook.com/{CONTACT.facebookHandle}</small>
            </span>
          </a>
          <a href={CONTACT.instagramHref} target="_blank" rel="noopener noreferrer" className="footer__follow-btn">
            <Instagram size={19} />
            <span>
              <b>Instagram</b>
              <small>{CONTACT.instagramHandle}</small>
            </span>
          </a>
        </div>
      </div>
      <div className="footer__grid">
        <div className="footer__lead" data-rv="up">
          <Logo className="footer__logo" />
          <p>{f.lead}</p>
        </div>

        <div className="footer__col" data-rv="up">
          <span className="footer__kicker">{f.sitemapKicker}</span>
          <TLink href="/">{copy.nav.homeLabel}</TLink>
          {copy.nav.links.map((l) => (
            <TLink key={l.href} href={l.href}>
              {l.label}
            </TLink>
          ))}
        </div>

        <div className="footer__col" data-rv="up">
          <span className="footer__kicker">{f.sayHelloKicker}</span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.phoneHref}>
            {f.callLabel}: {CONTACT.phoneDisplay}
          </a>
          <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
            {f.waLabel}: {CONTACT.phoneDisplay}
          </a>
          <a href={CONTACT.facebookHref} target="_blank" rel="noopener noreferrer" className="footer__social">
            <Facebook size={14} />
            <span>facebook.com/{CONTACT.facebookHandle}</span>
          </a>
          <a href={CONTACT.instagramHref} target="_blank" rel="noopener noreferrer" className="footer__social">
            <Instagram size={14} />
            <span>{CONTACT.instagramHandle}</span>
          </a>
        </div>

        <div className="footer__col" data-rv="up">
          <span className="footer__kicker">{f.studiosKicker}</span>
          {copy.offices.map((o) => (
            <span key={o.city} className="footer__office">
              <b>{o.city}</b>
              {o.address[0]}
            </span>
          ))}
        </div>
      </div>

      <div className="footer__word" aria-hidden="true" data-rv="rise">
        <span>
          {f.wordMain} <em>{f.wordEm}</em>
          <SparklesPair className="footer__word-sparkles" />
        </span>
      </div>

      <div className="footer__base">
        <span>{f.copyright}</span>
        <span className="footer__legal">
          <TLink href="/privacy">{f.privacy}</TLink>
          <TLink href="/terms">{f.terms}</TLink>
          <TLink href="/cookies">{f.cookies}</TLink>
        </span>
        <button
          className="footer__top"
          onClick={(e) => {
            rippleFrom(e.currentTarget, 0.08);
            scrollToTop(false);
          }}
        >
          {f.backToTop} <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
