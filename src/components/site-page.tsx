import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, homeSectionHref, localePath, type Locale, type SitePath } from "@/i18n";
import { pageTypeAttributes } from "@/lib/tracking/page-context";

/**
 * The shared shell: header, the page's content in <main>, footer. Pages pass
 * their own locale and path; the language switch (which keeps the page),
 * "Book a call" fallback and current-page state all follow from those.
 *
 * <main id="top"> is the target of the logo's "#top" link on the homepage. It
 * also carries data-page-type, which the tracking code reads (the same value on
 * the EN and ES page).
 */
export function SitePage({ locale, path, contactHref, children }: {
  locale: Locale;
  /** The locale-neutral path of this page, e.g. "/" or "/teams". */
  path: SitePath;
  /** Where "Book a call" goes without the cal.com modal. Defaults to the homepage's contact form. */
  contactHref?: string;
  children: React.ReactNode;
}) {
  const dict = getDictionary(locale);
  const switchLocale: Locale = locale === "en" ? "es" : "en";
  const switchHref = localePath(switchLocale, path);
  const switchLabel = getDictionary(switchLocale).languageName;

  return (
    <>
      <SiteHeader
        dict={dict.header}
        locale={locale}
        path={path}
        switchHref={switchHref}
        switchLabel={switchLabel}
        switchLang={switchLocale}
        contactHref={contactHref ?? homeSectionHref(locale, path, "contact")}
      />
      <main id="top" {...pageTypeAttributes(path)}>{children}</main>
      <SiteFooter
        dict={dict.footer}
        navLabels={dict.header.links}
        locale={locale}
        path={path}
        switchHref={switchHref}
        switchLabel={switchLabel}
        switchLang={switchLocale}
      />
    </>
  );
}
