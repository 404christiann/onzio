import { ContactForm } from "@/components/contact-form";
import { getDictionary, type Locale } from "@/i18n";
import type { ContactInterest } from "@/lib/contact";

/**
 * The contact form with its heading. Every page that has one uses id="contact",
 * so the header's "Book a call" fallback and the footer's Contact link land on
 * it from any page. The form's own copy comes from the dictionary.
 */
export function ContactSection({ locale, title, intro, action, defaultInterest, children }: {
  locale: Locale;
  title: string;
  intro?: string;
  /** Shown under the heading, above the form: the page's Book a call button. */
  action?: React.ReactNode;
  /** The form's pre-checked interest, e.g. "league-portal" on the Leagues page. */
  defaultInterest?: ContactInterest;
  /** Shown under the form. */
  children?: React.ReactNode;
}) {
  const dict = getDictionary(locale);

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="shell section-narrow">
        <div className="section-center">
          <h2 className="section-title" id="contact-title">{title}</h2>
          {intro ? <p className="section-copy">{intro}</p> : null}
          {action}
        </div>
        <ContactForm dict={dict.contact.form} lang={locale} defaultInterest={defaultInterest} />
        {children}
      </div>
    </section>
  );
}
