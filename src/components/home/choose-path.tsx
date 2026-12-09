import Image from "next/image";
import { CentralIcon } from "@/components/icons/central/icon";
import { ReelSlot } from "@/components/reel-slot";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { localePath, type Dictionary, type Locale } from "@/i18n";
import { buyerCardClick } from "@/lib/tracking/posthog-only";
import styles from "./choose-path.module.css";

/**
 * "Built for teams. Built for leagues.": two equal cards, each with a picture,
 * a short list and a link to its page. The team picture is Rose City FC's
 * schedule on a phone (public/images/rose-city); the league picture is a reel
 * placeholder until the League Sites clip is cut. The links go to other pages,
 * so they are plain <a> elements and each destination fires its own PageView.
 */
export function ChoosePath({ locale, dict, reelPlaceholder }: {
  locale: Locale;
  dict: Dictionary["choosePath"];
  /** dict.reelSlot.placeholder. */
  reelPlaceholder: string;
}) {
  return (
    <section className={styles.section} id="choose-path" aria-labelledby="choose-path-title">
      <div className="shell">
        <h2 className={styles.title} id="choose-path-title">{dict.title}</h2>
        <div className={styles.cards}>
          <article className={styles.card} aria-labelledby="path-team-title">
            <div className={styles.teamVisual}>
              <Image
                className={styles.phone}
                src="/images/rose-city/schedule-phone.webp"
                alt={dict.team.visualAlt}
                width={780}
                height={2200}
                sizes="(max-width: 820px) 40vw, 200px"
                loading="lazy"
              />
            </div>
            <h3 className={styles.cardTitle} id="path-team-title">{dict.team.title}</h3>
            <PathPoints points={dict.team.points} />
            <TrackedLink className={styles.link} href={localePath(locale, "/teams")} event={buyerCardClick("team")}>
              <span>{dict.team.link}</span>
              <CentralIcon className={styles.arrow} name="arrow" width={16} height={16} />
            </TrackedLink>
          </article>

          <article className={styles.card} aria-labelledby="path-league-title">
            <ReelSlot slot="league-hub" label={dict.league.visualLabel} placeholder={reelPlaceholder} />
            <h3 className={styles.cardTitle} id="path-league-title">{dict.league.title}</h3>
            <PathPoints points={dict.league.points} />
            <TrackedLink className={styles.link} href={localePath(locale, "/leagues")} event={buyerCardClick("league")}>
              <span>{dict.league.link}</span>
              <CentralIcon className={styles.arrow} name="arrow" width={16} height={16} />
            </TrackedLink>
          </article>
        </div>
      </div>
    </section>
  );
}

function PathPoints({ points }: { points: string[] }) {
  return (
    <ul className={styles.points}>
      {points.map(point => (
        <li key={point}>
          <CentralIcon className={styles.check} name="check" width={16} height={16} />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}
