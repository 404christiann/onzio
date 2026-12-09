import { CentralIcon } from "@/components/icons/central/icon";
import type { TeamsDictionary } from "@/i18n";
import { viewContentAttributes } from "@/lib/tracking/view-content";
import styles from "../teams-page.module.css";

/**
 * The pages a team's site comes with, one card each, and a closing cell that
 * says they are all live on Rose City. Every tile carries the same check: the
 * site's icon set (CentralIcon) has no per-page shapes. This is the first
 * feature section: its first 40% in view is the page's ViewContent
 * ("teams_features").
 */
export function TeamSite({ copy }: { copy: TeamsDictionary["teamSite"] }) {
  return (
    <section className={`${styles.section} ${styles.white}`} id="team-site" aria-labelledby="team-site-title" {...viewContentAttributes("teams_features")}>
      <div className="shell">
        <h2 className={styles.title} id="team-site-title">{copy.title}</h2>
        <p className={styles.lead}>{copy.intro}</p>
        <ul className={styles.siteGrid}>
          {copy.items.map((item) => (
            <li className={styles.siteCard} key={item.key}>
              <span className={styles.tile}><CentralIcon className={styles.icon} name="check" /></span>
              <div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.text}</p>
              </div>
            </li>
          ))}
          <li className={styles.liveNote}>
            <span className={styles.liveDot} aria-hidden="true" />
            {copy.liveNote}
          </li>
        </ul>
      </div>
    </section>
  );
}
