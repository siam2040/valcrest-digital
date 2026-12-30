import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { Check, Facebook, Instagram, Phone, X } from "lucide-react";
import { toast } from "sonner";
import Btn from "@/components/fx/Btn";
import WaterScene from "@/components/fx/WaterScene";
import Words from "@/components/fx/Words";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";
import Page from "@/components/layout/Page";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";
import { rippleFrom } from "@/lib/ripple";
import { CONTACT } from "@/lib/studio";

const EMAIL = "hello@valcrestdigital.com";

/** Current wall-clock time in an office's timezone, refreshed every 30 seconds. */
function useClock(zone: string) {
  const format = () =>
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zone]);
  return time;
}

function Office({ office }: { office: { city: string; area: string; address: string[]; zone: string } }) {
  const time = useClock(office.zone);
  return (
    <div className="contact-office">
      <span className="contact-office__time">{time}</span>
      <b>{office.city}</b>
      <span>
        {office.address[0]}
        <br />
        {office.address[1]}
      </span>
    </div>
  );
}

function ChipGroup({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string;
  options: readonly string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <fieldset className="field field--chips">
      <legend>{label}</legend>
      <div className="chips">
        {options.map((o) => (
          <button
            type="button"
            key={o}
            className={`chip ${selected.includes(o) ? "is-on" : ""}`}
            aria-pressed={selected.includes(o)}
            onClick={(e) => {
              rippleFrom(e.currentTarget, 0.06);
              onToggle(o);
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Contact() {
  const { lang } = useLang();
  const copy = SITE_COPY[lang];
  const cp = copy.contactPage;

  const [services, setServices] = useState<string[]>([cp.serviceOptions[0]]);
  const [timeline, setTimeline] = useState<string>("");
  const [sending, setSending] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setServices([cp.serviceOptions[0]]);
    setTimeline("");
  }, [lang, cp.serviceOptions]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModalOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const toggleService = (s: string) =>
    setServices((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      services,
      timeline,
      message: String(data.get("message") ?? ""),
      website_url: String(data.get("website_url") ?? ""),
      lang,
    };

    setSending(true);
    try {
      const res = await fetch("/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || cp.toastError);
      }
      form.reset();
      setServices([cp.serviceOptions[0]]);
      setTimeline("");
      setModalOpen(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : cp.toastError);
    } finally {
      setSending(false);
    }
  };

  return (
    <Page title={cp.pageTitle} className="contact-page" cta={false}>
      <section className="chero">
        <WaterScene />
        <div className="hero__shade" aria-hidden="true" />
        <div className="chero__inner">
          <span className="eyebrow eyebrow--light" data-rv="fade">
            <i />
            {cp.eyebrow}
          </span>
          <Words as="h1" className="chero__title" text={cp.title} delay={100} step={100} />
          <a className="chero__mail" href={`mailto:${EMAIL}`} data-rv="up" style={{ "--d": "500ms" } as CSSProperties}>
            {EMAIL}
          </a>
          <div className="chero__actions" data-rv="up" style={{ "--d": "620ms" } as CSSProperties}>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="direct-pill direct-pill--wa"
              onPointerEnter={(e) => e.pointerType === "mouse" && rippleFrom(e.currentTarget, 0.02)}
            >
              <WhatsAppIcon size={17} />
              <span>
                {cp.waCta} ({CONTACT.phoneDisplay})
              </span>
            </a>
            <a
              href={CONTACT.phoneHref}
              className="direct-pill direct-pill--call"
              onPointerEnter={(e) => e.pointerType === "mouse" && rippleFrom(e.currentTarget, 0.02)}
            >
              <Phone size={16} />
              <span>
                {cp.callCta} · {CONTACT.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="section contact">
        <form className="brief" onSubmit={submit}>
          <span className="eyebrow" data-rv="fade">
            <i />
            {cp.briefEyebrow}
          </span>
          <h2 className="display display--md" data-rv="up">
            {cp.briefHeading}
          </h2>

          <div className="brief__row" data-rv="up">
            <label className="field">
              <span>{cp.nameLabel}</span>
              <input name="name" required autoComplete="name" placeholder={cp.namePlaceholder} />
            </label>
            <label className="field">
              <span>{cp.emailLabel}</span>
              <input name="email" type="email" required autoComplete="email" placeholder={cp.emailPlaceholder} />
            </label>
          </div>
          <label className="field" data-rv="up">
            <span>{cp.companyLabel}</span>
            <input name="company" autoComplete="organization" placeholder={cp.companyPlaceholder} />
          </label>

          <div data-rv="up">
            <ChipGroup label={cp.servicesLabel} options={cp.serviceOptions} selected={services} onToggle={toggleService} />
          </div>
          <div data-rv="up">
            <ChipGroup
              label={cp.timelineLabel}
              options={cp.timelineOptions}
              selected={timeline ? [timeline] : []}
              onToggle={(v) => setTimeline(v === timeline ? "" : v)}
            />
          </div>

          <label className="field" data-rv="up">
            <span>{cp.aboutLabel}</span>
            <textarea name="message" rows={4} required placeholder={cp.aboutPlaceholder} />
          </label>

          <label className="field field--honeypot" aria-hidden="true">
            <span>Leave this field empty</span>
            <input name="website_url" tabIndex={-1} autoComplete="off" />
          </label>

          <div className="brief__submit" data-rv="up">
            <Btn type="submit" variant="accent" size="lg" disabled={sending}>
              {sending ? cp.sendingBtn : cp.submitBtn}
            </Btn>
            <small>{cp.submitNote}</small>
          </div>
        </form>

        <aside className="contact__side">
          <div className="contact__card" data-rv="up">
            <span className="eyebrow">
              <i />
              {cp.directEyebrow}
            </span>
            <a href={`mailto:${EMAIL}`}>
              <small>{cp.newProjects}</small>
              {EMAIL}
            </a>
            <a href={CONTACT.phoneHref}>
              <small>{cp.directCall}</small>
              {CONTACT.phoneDisplay} ({CONTACT.phoneFormatted})
            </a>
            <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
              <small>WhatsApp</small>
              {CONTACT.phoneDisplay} · {cp.instantChat}
            </a>
            <a href={CONTACT.facebookHref} target="_blank" rel="noopener noreferrer">
              <small>{cp.facebookLabel}</small>
              <span className="contact__ig-row">
                <Facebook size={16} />
                facebook.com/{CONTACT.facebookHandle}
              </span>
            </a>
            <a href={CONTACT.instagramHref} target="_blank" rel="noopener noreferrer">
              <small>{cp.instagramLabel}</small>
              <span className="contact__ig-row">
                <Instagram size={16} />
                {CONTACT.instagramHandle}
              </span>
            </a>
            <div className="contact__direct-actions">
              <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="direct-pill direct-pill--wa-dark">
                <WhatsAppIcon size={16} />
                <span>{copy.cta.waBtn}</span>
              </a>
              <a href={CONTACT.phoneHref} className="direct-pill direct-pill--call-dark">
                <Phone size={15} />
                <span>{copy.cta.callBtn}</span>
              </a>
            </div>
          </div>
          <div className="contact__card" data-rv="up">
            <span className="eyebrow">
              <i />
              {cp.studiosTime}
            </span>
            {copy.offices.map((o) => (
              <Office office={o} key={o.city} />
            ))}
          </div>
        </aside>
      </section>

      {modalOpen && (
        <div
          className="contact-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-success-title"
          onClick={() => setModalOpen(false)}
        >
          <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="contact-modal__close"
              aria-label={cp.modalClose}
              onClick={() => setModalOpen(false)}
            >
              <X size={18} />
            </button>
            <div className="contact-modal__icon" aria-hidden="true">
              <Check size={28} strokeWidth={2.2} />
            </div>
            <h3 id="contact-success-title">{cp.modalTitle}</h3>
            <p className="contact-modal__body">{cp.modalBody}</p>
            <p className="contact-modal__or">{cp.modalOr}</p>
            <div className="contact-modal__actions">
              <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="direct-pill direct-pill--wa-dark">
                <WhatsAppIcon size={17} />
                <span>
                  {copy.cta.waBtn} ({CONTACT.phoneDisplay})
                </span>
              </a>
              <a href={CONTACT.phoneHref} className="direct-pill direct-pill--call-dark">
                <Phone size={16} />
                <span>
                  {copy.cta.callBtn} · {CONTACT.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </Page>
  );
}
