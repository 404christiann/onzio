import { PrivacyChoicesToggle } from "@/components/tracking/privacy-choices-toggle";
import { SitePage } from "@/components/site-page";
import { getDictionary, localePath, type Locale } from "@/i18n";

export function PrivacyChoicesPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale).privacyChoices;

  return (
    <SitePage locale={locale} path="/privacy-choices">
      <div className="shell legal-page">
        <h1>{dict.title}</h1>
        <p>{dict.intro}</p>
        <p>{dict.optOut}</p>
        <p>{dict.gpc}</p>
        <PrivacyChoicesToggle dict={dict.toggle} />
        <p>
          <a className="text-link" href={localePath(locale)}>{dict.backHome}</a>
        </p>
      </div>
    </SitePage>
  );
}
