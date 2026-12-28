import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";
import { rippleFrom } from "@/lib/ripple";
import { CONTACT } from "@/lib/studio";

export function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

/** Persistent floating WhatsApp action button anchored at bottom-right. */
export default function FloatingWhatsApp() {
  const { lang } = useLang();
  const copy = SITE_COPY[lang].whatsappFloat;

  return (
    <a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noreferrer"
      className="wa-float"
      aria-label={`${copy.aria} (${CONTACT.phoneDisplay})`}
      onPointerEnter={(e) => e.pointerType === "mouse" && rippleFrom(e.currentTarget, 0.025)}
    >
      <span className="wa-float__pulse" aria-hidden="true" />
      <span className="wa-float__icon">
        <WhatsAppIcon size={24} />
      </span>
      <span className="wa-float__label">
        <small>{copy.small}</small>
        <b>{CONTACT.phoneDisplay}</b>
      </span>
    </a>
  );
}
