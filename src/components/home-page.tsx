import { ContactSection } from "@/components/contact-section";
import { Faq } from "@/components/faq";
import { ChoosePath } from "@/components/home/choose-path";
import { HomeHero } from "@/components/home/home-hero";
import { ProblemSection } from "@/components/home/problem-section";
import { PricingSection } from "@/components/pricing-section";
import { RoseCityProof } from "@/components/rose-city-proof";
import { SitePage } from "@/components/site-page";
import { StaffTools } from "@/components/staff-tools";
import { getDictionary, type Locale } from "@/i18n";

// Section order: hero and the two-buyer split, the problem, choose your path,
// the portal, the proof, pricing, FAQ, contact. Each section carries one ask:
// a call, except the problem (none), the path cards (their pages) and the
// portal ("See the admin", which scrolls to the tour in the hero).
//
// The Stageshow illustrations (admin tour, plan features, FAQ pictures, staff demos) stay in English on every locale: they depict the English product admin with made-up Rose City data.
export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <SitePage locale={locale} path="/">
      <HomeHero locale={locale} dict={dict.hero} tourLabels={dict.adminTour} />

      <ProblemSection dict={dict.problem} />

      <ChoosePath locale={locale} dict={dict.choosePath} reelPlaceholder={dict.reelSlot.placeholder} />

      <StaffTools dict={dict.staffTools} />

      <RoseCityProof copy={dict.proof} opensInNewTab={dict.footer.opensInNewTab} />

      <PricingSection dict={dict.pricing} />

      <Faq dict={dict.faq} />

      <ContactSection locale={locale} title={dict.contact.title} intro={dict.contact.intro} />
    </SitePage>
  );
}
