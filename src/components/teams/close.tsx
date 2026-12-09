import { BookCallButton } from "@/components/booking/book-call-button";
import { ContactSection } from "@/components/contact-section";
import type { Locale, TeamsDictionary } from "@/i18n";
import styles from "../teams-page.module.css";

/**
 * The close: the call first (a strip with the one button), then the contact
 * form as the fallback, with "team-portal" preselected. The form's section is
 * id="contact", so the call button's no-modal fallback ("#contact") lands on it.
 */
export function TeamsClose({ locale, copy }: { locale: Locale; copy: TeamsDictionary["close"] }) {
  return (
    <>
      <section className={styles.call} aria-labelledby="teams-call-lead">
        <div className={`shell ${styles.callInner}`}>
          <div className={styles.callText}>
            <p className={styles.callLead} id="teams-call-lead">{copy.callLead}</p>
            <p className={styles.callCopy}>{copy.callCopy}</p>
          </div>
          <BookCallButton className={`button button-primary ${styles.callButton}`} label={copy.cta} fallbackHref="#contact" />
        </div>
      </section>
      <ContactSection locale={locale} title={copy.contactTitle} intro={copy.contactIntro} defaultInterest="team-portal" />
    </>
  );
}
