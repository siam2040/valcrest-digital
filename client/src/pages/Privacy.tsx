import LegalPage from "@/components/layout/LegalPage";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";

export default function Privacy() {
  const { lang } = useLang();
  const legal = SITE_COPY[lang].legal;
  const p = legal.privacy;

  return (
    <LegalPage
      title={p.title}
      headline={p.headline}
      eyebrow={p.eyebrow}
      updated={legal.updated}
      lede={p.lede}
      currentPath="/privacy"
      sections={p.sections}
    />
  );
}
