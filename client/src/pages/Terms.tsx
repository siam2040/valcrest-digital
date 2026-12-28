import LegalPage from "@/components/layout/LegalPage";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";

export default function Terms() {
  const { lang } = useLang();
  const legal = SITE_COPY[lang].legal;
  const t = legal.terms;

  return (
    <LegalPage
      title={t.title}
      headline={t.headline}
      eyebrow={t.eyebrow}
      updated={legal.updated}
      lede={t.lede}
      currentPath="/terms"
      sections={t.sections}
    />
  );
}
