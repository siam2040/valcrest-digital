import { type CSSProperties } from "react";
import { Phone } from "lucide-react";
import Btn from "@/components/fx/Btn";
import Counter from "@/components/fx/Counter";
import Words from "@/components/fx/Words";
import { WhatsAppIcon } from "@/components/layout/FloatingWhatsApp";
import Page from "@/components/layout/Page";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";
import { CONTACT } from "@/lib/studio";

const TEAM = [
  {
    name: "Julian Vance",
    role: "Founder & Executive Creative Director",
    roleBn: "ফাউন্ডার ও এক্সিকিউটিভ ক্রিয়েটিভ ডিরেক্টর",
    location: "Zurich / New York",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Elena Rostova",
    role: "Head of Creative Engineering",
    roleBn: "হেড অব ক্রিয়েটিভ ইঞ্জিনিয়ারিং ও অটোমেশন",
    location: "Berlin",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Marcus Sterling",
    role: "Principal Brand Architect",
    roleBn: "প্রিন্সিপাল ব্র্যান্ড আর্কিটেক্ট",
    location: "London",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Chloe Lin",
    role: "Senior Art Director & Motion Lead",
    roleBn: "সিনিয়র আর্ট ডিরেক্টর ও মোশন লিড",
    location: "Tokyo / New York",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80",
  },
];

const VALUES = {
  en: [
    {
      title: "Rigor over compromise",
      desc: "We refuse generic patterns. Every type pairing, contrast ratio and grid column is chosen on purpose and defended in review.",
    },
    {
      title: "Engineering as craft",
      desc: "Code is our medium, not an afterthought. We write light, semantic front ends and rock-solid n8n / GHL automations.",
    },
    {
      title: "Direct access",
      desc: "You work with principal designers and senior engineers from the first call to the last deploy. No account layers in between.",
    },
    {
      title: "Measured outcomes",
      desc: "Elegance without results is vanity. We set clear conversion and automation targets before design begins.",
    },
  ],
  bn: [
    {
      title: "মানে কোনো আপস নয়",
      desc: "আমরা সস্তা কপি-পেস্ট টেমপ্লেট এড়িয়ে চলি। প্রতিটি ফন্ট, কালার ও লেআউট আপনার ব্র্যান্ডের মান অনুযায়ী তৈরি করা হয়।",
    },
    {
      title: "স্পিড ও নিখুঁত কোড",
      desc: "সুন্দর ডিজাইনের সাথে সাথে সাইটটি যেন মোবাইলে দ্রুত লোড হয় এবং n8n ও GHL অটোমেশন নির্ভুলভাবে চলে—সেটা নিশ্চিত করি।",
    },
    {
      title: "সরাসরি যোগাযোগ",
      desc: "কোনো মধ্যস্বত্বভোগী নয়—প্রথম WhatsApp বা ফোন কল থেকেই সরাসরি সিনিয়র ডিজাইনার ও ইঞ্জিনিয়ারের সাথে কথা বলবেন।",
    },
    {
      title: "বাস্তব ব্যবসায়িক ফলাফল",
      desc: "শুধু সুন্দর দেখালেই হবে না—সাইট থেকে যেন লিড, অর্ডার ও কাস্টমার আস্থা বাড়ে, সেটিই আমাদের মূল লক্ষ্য।",
    },
  ],
};

const MILESTONES = {
  en: [
    { year: "2021", title: "Founded in Zurich", desc: "Started with a strict no-template rule and five flagship sites in the first year." },
    { year: "2023", title: "New York & London", desc: "Opened the Soho studio and the Shoreditch lab to work closer to founders." },
    { year: "2024", title: "Creative engineering", desc: "Motion and WebGL became a discipline of its own, with a dedicated team." },
    { year: "2025", title: "Automation & Commerce", desc: "Expanded into n8n AI workflows, GoHighLevel CRM systems, Shopify & WordPress." },
    { year: "2026", title: "Bangladesh & Global", desc: "Serving ambitious founders and businesses across Bangladesh and worldwide." },
  ],
  bn: [
    { year: "২০২১", title: "স্টুডিওর সূচনা", desc: "কোনো রেডিমেড টেমপ্লেট ছাড়াই প্রথম বছরেই ৫টি কাস্টম ফ্ল্যাগশিপ প্রজেক্ট ডেলিভারি।" },
    { year: "২০২৩", title: "গ্লোবাল বিস্তার", desc: "আন্তর্জাতিক স্টার্টআপ ও ব্র্যান্ডগুলোর সাথে সরাসরি কাজ করার জন্য পরিসর বৃদ্ধি।" },
    { year: "২০২৪", title: "ক্রিয়েটিভ ইঞ্জিনিয়ারিং", desc: "ডেডিকেটেড মোশন, WebGL এবং হাই-পারফরম্যান্স ফ্রন্টএন্ড টিম গঠন।" },
    { year: "২০২৫", title: "অটোমেশন ও ই-কমার্স", desc: "n8n, GoHighLevel, Shopify এবং WordPress ও Laravel সলিউশন যুক্ত করা হয়।" },
    { year: "২০২৬", title: "বাংলাদেশ ও বিশ্বব্যাপী", desc: "বাংলাদেশসহ বিশ্বের ১৪+ দেশের উদ্যোক্তাদের জন্য প্রিমিয়াম ওয়েব ও অটোমেশন সার্ভিস।" },
  ],
};

export default function About() {
  const { lang, isBn } = useLang();
  const copy = SITE_COPY[lang];
  const ap = copy.aboutPage;

  return (
    <Page title={ap.pageTitle} className="about-page">
      <section className="phero">
        <span className="eyebrow" data-rv="fade">
          <i />
          {ap.eyebrow}
        </span>
        <Words as="h1" className="phero__title" text={ap.title} delay={100} step={90} />
        <p className="phero__lede" data-rv="up" style={{ "--d": "350ms" } as CSSProperties}>
          {ap.lede}
        </p>
      </section>

      <section className="section section--flush about-lead">
        <div className="about-lead__art" data-rv="clip" aria-hidden="true">
          <div className="tide">
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties} />
            ))}
          </div>
          <span className="about-lead__caption">{ap.caption}</span>
        </div>
        <div className="about-lead__text">
          <Words as="p" className="display display--md" text={ap.leadText} step={16} />
          <dl className="stats stats--three">
            {ap.facts.map((s, i) => (
              <div className="stat" key={s.label} data-rv="up" style={{ "--d": `${i * 90}ms` } as CSSProperties}>
                <dt>
                  <Counter value={s.value} />
                </dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--dark">
        <div className="section__head section__head--split">
          <div>
            <span className="eyebrow eyebrow--light" data-rv="fade">
              <i />
              {ap.principlesEyebrow}
            </span>
            <Words as="h2" className="display" text={ap.principlesTitle} />
          </div>
        </div>
        <div className="values">
          {VALUES[lang].map((v, i) => (
            <article className="value" key={v.title} data-rv="up" style={{ "--d": `${i * 90}ms` } as CSSProperties}>
              <span className="value__num">0{i + 1}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Team section hidden for now */}
      {false && (
        <section className="section">
          <div className="section__head section__head--split">
            <div>
              <span className="eyebrow" data-rv="fade">
                <i />
                {ap.peopleEyebrow}
              </span>
              <Words as="h2" className="display" text={ap.peopleTitle} />
            </div>
            <p className="section__aside" data-rv="up">
              {ap.peopleAside}
            </p>
          </div>
          <div className="team">
            {TEAM.map((m, i) => (
              <figure className="member" key={m.name} data-rv="up" style={{ "--d": `${i * 90}ms` } as CSSProperties}>
                <div className="member__photo">
                  <img src={m.image} alt={m.name} loading="lazy" />
                </div>
                <figcaption>
                  <b>{m.name}</b>
                  <span>{isBn ? m.roleBn : m.role}</span>
                  <small>{m.location}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="section section--paper">
        <div className="section__head">
          <span className="eyebrow" data-rv="fade">
            <i />
            {ap.timelineEyebrow}
          </span>
          <Words as="h2" className="display" text={ap.timelineTitle} />
        </div>
        <ol className="timeline">
          {MILESTONES[lang].map((m) => (
            <li key={m.year} data-rv="up">
              <span className="timeline__year">{m.year}</span>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="section__head section__head--split">
          <div>
            <span className="eyebrow" data-rv="fade">
              <i />
              {ap.studiosEyebrow}
            </span>
            <Words as="h2" className="display" text={ap.studiosTitle} />
          </div>
          <div className="direct-actions-row" data-rv="up">
            <Btn href="/contact" variant="solid">
              {ap.visitBtn}
            </Btn>
            <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="direct-pill direct-pill--wa-dark">
              <WhatsAppIcon size={16} />
              <span>{copy.cta.waBtn}</span>
            </a>
            <a href={CONTACT.phoneHref} className="direct-pill direct-pill--call-dark">
              <Phone size={15} />
              <span>
                {copy.cta.callBtn} {CONTACT.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
        <div className="offices">
          {copy.offices.map((o, i) => (
            <article className="office" key={o.city} data-rv="up" style={{ "--d": `${i * 90}ms` } as CSSProperties}>
              <span className="office__area">{o.area}</span>
              <h3>{o.city}</h3>
              <p>
                {o.address[0]}
                <br />
                {o.address[1]}
              </p>
            </article>
          ))}
        </div>
      </section>
    </Page>
  );
}
