import { ContactSection } from "@/components/contact-section";
import { Faq } from "@/components/faq";
import { HomeHero } from "@/components/home/home-hero";
import { PricingSection } from "@/components/pricing-section";
import { SitePage } from "@/components/site-page";
import { getDictionary, type Locale } from "@/i18n";

// Four sections: the hero with the two path cards, pricing, FAQ, contact.
export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <SitePage locale={locale} path="/">
      <HomeHero locale={locale} dict={dict.hero} bookCall={dict.header.bookCall} opensInNewTab={dict.footer.opensInNewTab} />

      <PricingSection dict={dict.pricing} bookCall={dict.header.bookCall} />

      <Faq dict={dict.faq} />

      <ContactSection locale={locale} title={dict.contact.title} intro={dict.contact.intro} />
    </SitePage>
  );
}
