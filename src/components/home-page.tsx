import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Faq } from "@/components/faq";
import { PricingSection } from "@/components/pricing-section";
import { SiteHeader } from "@/components/site-header";
import { AdminTour } from "@/components/stageshow/admin-tour";
import { StaffTools } from "@/components/staff-tools";
import { getDictionary, localePath, type Locale } from "@/i18n";

// The Stageshow illustrations (admin tour, plan features, FAQ pictures, staff demos) stay in English on every locale: they depict the English product admin with made-up Rose City data.
export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const switchLocale: Locale = locale === "en" ? "es" : "en";

  return (
    <>
      <SiteHeader
        dict={dict.header}
        switchHref={localePath(switchLocale)}
        switchLabel={getDictionary(switchLocale).languageName}
        switchLang={switchLocale}
      />

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner shell">
            <h1 id="hero-title" className="hero-title"><span>{dict.hero.titleLead}</span>{" "}<em>{dict.hero.titleEmphasis}</em></h1>
            <p className="hero-copy">
              {dict.hero.copy}
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#tour">{dict.hero.seeAdmin}</a>
              <a className="button button-secondary" href="#contact">{dict.hero.talkToUs}</a>
            </div>
            <figure className="hero-product" id="tour">
              <AdminTour labels={dict.adminTour} />
            </figure>
          </div>
        </section>

        <StaffTools dict={dict.staffTools} />

        <PricingSection dict={dict.pricing} />

        <Faq dict={dict.faq} />

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div className="contact-copy">
              <h2 id="contact-title">{dict.contact.title}</h2>
              <p>{dict.contact.intro}</p>
            </div>
            <ContactForm dict={dict.contact.form} lang={locale} />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="footer-brand" href="#top" aria-label={dict.footer.homeLabel}>
            <Image src="/onzio-logo.png" alt="Onzio" width={500} height={500} unoptimized />
          </a>
          <p>{dict.footer.tagline}</p>
          <p>
            © {new Date().getFullYear()} Onzio
            <br />
            <Link className="footer-link" href="/privacy-choices">{dict.footer.privacyChoices}</Link>
          </p>
        </div>
      </footer>
    </>
  );
}
