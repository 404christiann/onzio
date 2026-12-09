import Image from "next/image";
import type { TeamsDictionary } from "@/i18n";
import styles from "../teams-page.module.css";
import { TeamIcon, type TeamIconName } from "./team-icons";

const icons: Record<TeamsDictionary["matchDay"]["items"][number]["key"], TeamIconName> = {
  next: "calendar",
  kickoff: "clock",
  venue: "map-pin",
  tickets: "ticket",
  results: "calendar-check",
  summary: "file-text",
};

/**
 * What a match-day page holds, as a list beside a crop of Rose City's homepage
 * (public/images/teams/match-day-desktop.webp: the next home match card and a
 * final score, cut from the home-desktop-rest capture).
 */
export function MatchDay({ copy }: { copy: TeamsDictionary["matchDay"] }) {
  return (
    <section className={`${styles.section} ${styles.paper}`} id="match-day" aria-labelledby="match-day-title">
      <div className={`shell ${styles.dayInner}`}>
        <div className={styles.dayCopy}>
          <h2 className={styles.title} id="match-day-title">{copy.title}</h2>
          <p className={styles.lead}>{copy.intro}</p>
          <ul className={styles.dayList}>
            {copy.items.map((item) => (
              <li className={styles.dayItem} key={item.key}>
                <span className={styles.tile}><TeamIcon className={styles.icon} name={icons[item.key]} /></span>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemText}>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.dayVisual}>
          <div className={styles.browser}>
            <div className={styles.chrome} aria-hidden="true">
              <span className={styles.dots}><i /><i /><i /></span>
              <span className={styles.address} />
            </div>
            <Image
              className={styles.shot}
              src="/images/teams/match-day-desktop.webp"
              alt={copy.imageAlt}
              width={1280}
              height={1600}
              sizes="(max-width: 820px) 100vw, 460px"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
