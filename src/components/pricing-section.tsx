import styles from "./pricing-section.module.css";
import { PlanFeatures } from "@/components/stageshow/pricing-demos";
import type { Dictionary } from "@/i18n";

// No prices: one monthly plan, quoted on a call. The picture shows what every
// plan includes, then what clubs and leagues usually add.

export function PricingSection({ dict }: { dict: Dictionary["pricing"] }) {
  return (
    <section className={styles.section} id="pricing" aria-labelledby="pricing-title">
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
          <a className={styles.cta} href="#contact">{dict.cta}</a>
        </div>
      </div>
    </section>
  );
}
