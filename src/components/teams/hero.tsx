import Image from "next/image";
import { BookCallButton } from "@/components/booking/book-call-button";
import type { TeamsDictionary } from "@/i18n";
import styles from "../teams-page.module.css";

/**
 * The first section: the page's h1, one line of what Onzio does for a team, the
 * call button, and Rose City FC's homepage on a computer with the same page on
 * a phone laid over it (public/images/rose-city, the phone cropped to its top
 * in public/images/teams).
 */
export function TeamsHero({ copy }: { copy: TeamsDictionary["hero"] }) {
  return (
    <section className={styles.hero} aria-labelledby="teams-hero-title">
      <div className={`shell ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <h1 className={styles.heroTitle} id="teams-hero-title">{copy.title}</h1>
          <p className={styles.heroText}>{copy.copy}</p>
          <div className={styles.heroActions}>
            <BookCallButton className="button button-primary" label={copy.cta} fallbackHref="#contact" />
            <p className={styles.heroNote}>{copy.note}</p>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.browser}>
            <div className={styles.chrome} aria-hidden="true">
              <span className={styles.dots}><i /><i /><i /></span>
              <span className={styles.address} />
            </div>
            <Image
              className={styles.shot}
              src="/images/rose-city/home-desktop-top.webp"
              alt={copy.desktopAlt}
              width={1280}
              height={715}
              sizes="(max-width: 820px) 92vw, 560px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className={styles.phone}>
            <Image
              className={styles.phoneImage}
              src="/images/teams/hero-phone.webp"
              alt={copy.phoneAlt}
              width={780}
              height={1690}
              sizes="(max-width: 820px) 30vw, 160px"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
