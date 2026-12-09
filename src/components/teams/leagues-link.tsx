import { localePath, type Locale, type TeamsDictionary } from "@/i18n";
import styles from "../teams-page.module.css";
import { TeamIcon } from "./team-icons";

/**
 * The cross-link to the leagues page. A plain <a>, not next/link: the tracking
 * provider fires PageView only on a full page load.
 */
export function LeaguesLink({ locale, copy }: { locale: Locale; copy: TeamsDictionary["leagues"] }) {
  return (
    <section className={`${styles.leagues} ${styles.white}`} aria-labelledby="teams-leagues-title">
      <div className={`shell ${styles.leaguesInner}`}>
        <h2 className={styles.leaguesTitle} id="teams-leagues-title">{copy.title}</h2>
        <a className={styles.leaguesLink} href={localePath(locale, "/leagues")}>
          {copy.cta}
          <TeamIcon className={styles.icon} name="arrow-right" />
        </a>
      </div>
    </section>
  );
}
