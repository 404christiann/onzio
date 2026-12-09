import { BookCallButton } from "@/components/booking/book-call-button";
import { CentralIcon } from "@/components/icons/central/icon";
import { AdminTour } from "@/components/stageshow/admin-tour";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { localePath, type Dictionary, type Locale } from "@/i18n";
import { buyerCardClick, type BuyerAudience } from "@/lib/tracking/posthog-only";
import styles from "./home-hero.module.css";

/**
 * The homepage hero: the headline, the one ask (a call), the two buyer cards
 * and, as the hero's picture, the Rose City admin tour (id="tour", the target
 * of "See the admin" further down). The cards link to other pages, so they are
 * plain <a> elements: each destination does a full load and fires its own
 * PageView.
 */
export function HomeHero({ locale, dict, tourLabels }: {
  locale: Locale;
  dict: Dictionary["hero"];
  tourLabels: Dictionary["adminTour"];
}) {
  const buyers: Array<{ id: BuyerAudience; href: string; label: string }> = [
    { id: "team", href: localePath(locale, "/teams"), label: dict.buyers.team },
    { id: "league", href: localePath(locale, "/leagues"), label: dict.buyers.league },
  ];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner shell">
        <h1 id="hero-title" className={styles.title}><span>{dict.titleLead}</span>{" "}<em>{dict.titleEmphasis}</em></h1>
        <p className={styles.copy}>{dict.copy}</p>
        <div className={styles.actions}>
          <BookCallButton className={`button button-primary ${styles.cta}`} label={dict.bookCall} />
          <div className={styles.buyers} role="group" aria-label={dict.buyersLabel}>
            {buyers.map(buyer => (
              <TrackedLink key={buyer.id} className={styles.buyer} href={buyer.href} event={buyerCardClick(buyer.id)}>
                <span>{buyer.label}</span>
                <CentralIcon className={styles.arrow} name="arrow" width={16} height={16} />
              </TrackedLink>
            ))}
          </div>
        </div>
        <figure className="hero-product" id="tour">
          <AdminTour labels={tourLabels} />
        </figure>
      </div>
    </section>
  );
}
