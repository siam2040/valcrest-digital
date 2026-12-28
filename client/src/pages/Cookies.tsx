import { useEffect, useState } from "react";
import { toast } from "sonner";
import Btn from "@/components/fx/Btn";
import LegalPage from "@/components/layout/LegalPage";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";

const STORAGE_KEY = "vd_cookie_prefs";

function CookiePreferencesCard() {
  const { lang } = useLang();
  const c = SITE_COPY[lang].legal.cookies;
  const [experience, setExperience] = useState(true);
  const [diagnostics, setDiagnostics] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { experience?: boolean; diagnostics?: boolean };
        if (typeof parsed.experience === "boolean") setExperience(parsed.experience);
        if (typeof parsed.diagnostics === "boolean") setDiagnostics(parsed.diagnostics);
      }
    } catch {
      // Ignore storage read errors in restricted environments.
    }
  }, []);

  const save = (exp = experience, diag = diagnostics) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ essential: true, experience: exp, diagnostics: diag }));
    } catch {
      // Ignore storage write errors.
    }
    toast.success(c.toastSaved);
  };

  return (
    <div className="cookie-prefs" data-rv="up">
      <div className="cookie-prefs__head">
        <span className="eyebrow">
          <i />
          {c.prefEyebrow}
        </span>
        <h3>{c.prefTitle}</h3>
      </div>

      <div className="cookie-prefs__list">
        <div className="cookie-pref-row">
          <div>
            <b>{c.essentialTitle}</b>
            <p>{c.essentialDesc}</p>
          </div>
          <span className="cookie-badge">{c.alwaysOn}</span>
        </div>

        <label className="cookie-pref-row cookie-pref-row--toggle">
          <div>
            <b>{c.expTitle}</b>
            <p>{c.expDesc}</p>
          </div>
          <input
            type="checkbox"
            checked={experience}
            onChange={(e) => setExperience(e.target.checked)}
            aria-label="Toggle experience cookies"
          />
        </label>

        <label className="cookie-pref-row cookie-pref-row--toggle">
          <div>
            <b>{c.diagTitle}</b>
            <p>{c.diagDesc}</p>
          </div>
          <input
            type="checkbox"
            checked={diagnostics}
            onChange={(e) => setDiagnostics(e.target.checked)}
            aria-label="Toggle performance diagnostics cookies"
          />
        </label>
      </div>

      <div className="cookie-prefs__actions">
        <Btn variant="accent" arrow={false} onClick={() => save(experience, diagnostics)}>
          {c.saveBtn}
        </Btn>
        <Btn
          variant="outline"
          arrow={false}
          onClick={() => {
            setExperience(true);
            setDiagnostics(true);
            save(true, true);
          }}
        >
          {c.acceptBtn}
        </Btn>
      </div>
    </div>
  );
}

export default function Cookies() {
  const { lang } = useLang();
  const legal = SITE_COPY[lang].legal;
  const c = legal.cookies;

  return (
    <LegalPage
      title={c.title}
      headline={c.headline}
      eyebrow={c.eyebrow}
      updated={legal.updated}
      lede={c.lede}
      currentPath="/cookies"
      sections={c.sections}
      extra={<CookiePreferencesCard />}
    />
  );
}
