import styles from "./pricing-section.module.css";
import { PlanFeatures } from "@/components/stageshow/pricing-demos";
import { BookCallButton } from "@/components/booking/book-call-button";
import type { Dictionary } from "@/i18n";
import { viewContentAttributes } from "@/lib/tracking/view-content";

// No prices: one monthly plan, quoted on a call. The picture shows what every
// plan includes, then what teams and leagues usually add.

export function PricingSection({ dict }: { dict: Dictionary["pricing"] }) {
  return (
    <section className={styles.section} id="pricing" aria-labelledby="pricing-title" {...viewContentAttributes("pricing")}>
      <div className={styles.layout}>
        <header className={styles.intro}>
          <h2 className={styles.title} id="pricing-title">{dict.title}</h2>
          <p className={styles.copy}>
            {dict.copy}
          </p>
        </header>
        <div className={styles.picture}>
          <div className={styles.wide}><PlanFeatures size="desktop" ariaLabel={dict.planFeaturesLabel} /></div>
          <div className={styles.phone}><PlanFeatures size="phone" ariaLabel={dict.planFeaturesLabel} /></div>
        </div>
        <div className={styles.close}>
          <p>{dict.close}</p>
          <BookCallButton className={styles.cta} label={dict.cta} />
        </div>
      </div>
    </section>
  );
}
