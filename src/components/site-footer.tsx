import Image from "next/image";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { homeHref, homeSectionHref, localePath, type Dictionary, type Locale, type SitePath } from "@/i18n";
import { languageSwitch } from "@/lib/tracking/posthog-only";

const ROSE_CITY_SITE_URL = "https://rosecityfutbolclub.com";
const REEL_URL = "https://www.instagram.com/reel/DgdZgUTSpMu/";

// Shared by every page: the logo, one row of links and the copyright. Links to
// other pages are plain <a> (not next/link) so each destination does a full
// load and fires its own PageView.
export function SiteFooter({ dict, navLabels, locale, path, switchHref, switchLabel, switchLang }: {
  dict: Dictionary["footer"];
  /** The header's link labels, reused for Teams, Leagues and Pricing. */
  navLabels: Dictionary["header"]["links"];
  locale: Locale;
  path: SitePath;
  switchHref: string;
  switchLabel: string;
  switchLang: Locale;
}) {
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  const newTabHint = <span className="sr-only"> {dict.opensInNewTab}</span>;

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a className="footer-brand" href={homeHref(locale, path)} aria-label={dict.homeLabel}>
          <Image src="/onzio-logo.png" alt="" width={500} height={500} unoptimized />
        </a>
        <ul className="footer-links">
          <li><a href={localePath(locale, "/teams")}>{navLabels.teams}</a></li>
          <li><a href={localePath(locale, "/leagues")}>{navLabels.leagues}</a></li>
          <li><a href={homeSectionHref(locale, path, "pricing")}>{navLabels.pricing}</a></li>
          <li><a href={homeSectionHref(locale, path, "faq")}>{dict.faq}</a></li>
          <li><a href={homeSectionHref(locale, path, "contact")}>{dict.contact}</a></li>
          <li><a href={ROSE_CITY_SITE_URL} {...external}>{dict.roseCityFc}{newTabHint}</a></li>
          <li><a href={REEL_URL} {...external}>{dict.reel}{newTabHint}</a></li>
          <li><TrackedLink href={switchHref} hrefLang={switchLang} lang={switchLang} event={languageSwitch(locale, switchLang)}>{switchLabel}</TrackedLink></li>
          <li><a href={localePath(locale, "/privacy-choices")}>{dict.privacyChoices}</a></li>
        </ul>
        <p className="footer-copyright">{dict.copyright.replace("{year}", String(new Date().getFullYear()))}</p>
      </div>
    </footer>
  );
}
