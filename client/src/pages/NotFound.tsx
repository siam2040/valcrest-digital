import Btn from "@/components/fx/Btn";
import WaterScene from "@/components/fx/WaterScene";
import Words from "@/components/fx/Words";
import Page from "@/components/layout/Page";
import { useLang } from "@/contexts/LanguageContext";
import { SITE_COPY } from "@/lib/i18n";

export default function NotFound() {
  const { lang } = useLang();
  const nf = SITE_COPY[lang].notFound;

  return (
    <Page title={nf.pageTitle} className="lost-page" cta={false} footer={false}>
      <section className="lost">
        <WaterScene />
        <div className="hero__shade" aria-hidden="true" />
        <div className="lost__inner">
          <span className="lost__code" data-rv="fade">
            404
          </span>
          <Words as="h1" className="lost__title" text={nf.title} delay={100} step={90} />
          <div className="hero__actions" data-rv="up">
            <Btn href="/" variant="accent" size="lg">
              {nf.homeBtn}
            </Btn>
            <Btn href="/work" variant="outline" size="lg">
              {nf.workBtn}
            </Btn>
          </div>
        </div>
      </section>
    </Page>
  );
}
