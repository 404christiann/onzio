import { BookCallButton } from "@/components/booking/book-call-button";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { localePath, type Dictionary, type Locale } from "@/i18n";
import { ROSE_CITY_SITE_URL } from "@/lib/site-url";
import { buyerCardClick, type BuyerAudience } from "@/lib/tracking/posthog-only";
import styles from "./home-hero.module.css";

/**
 * The homepage hero: the headline, one sentence, the one ask (a call), the
 * Rose City proof line and the two path cards. The cards link to other pages,
 * so their links are plain <a> elements: each destination does a full load and
 * fires its own PageView.
 */
export function HomeHero({ locale, dict, bookCall, opensInNewTab }: {
  locale: Locale;
  dict: Dictionary["hero"];
  /** The button's label: dict.header.bookCall. */
  bookCall: string;
  /** Read by screen readers after the external link's text: dict.footer.opensInNewTab. */
  opensInNewTab: string;
}) {
  const paths: Array<{ id: BuyerAudience; href: string }> = [
    { id: "team", href: localePath(locale, "/teams") },
    { id: "league", href: localePath(locale, "/leagues") },
  ];

  return (
    <section className={`section ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`shell ${styles.inner}`}>
        <h1 id="hero-title" className={styles.title}>{dict.title}</h1>
        <p className={styles.copy}>{dict.copy}</p>
        <BookCallButton className={`button button-primary button-large ${styles.cta}`} label={bookCall} />
        <p className={styles.note}>{dict.note}</p>
        <p className={styles.proof}>
          {dict.proof.text}{" "}
          <a className="inline-link" href={ROSE_CITY_SITE_URL} target="_blank" rel="noopener noreferrer">{dict.proof.link}<span className="sr-only"> {opensInNewTab}</span></a>
        </p>
        <div className={styles.paths}>
          {paths.map(path => (
            <div className={styles.path} key={path.id}>
              <h2>{dict.paths[path.id].title}</h2>
              <p>{dict.paths[path.id].copy}</p>
              <TrackedLink className={styles.pathLink} href={path.href} event={buyerCardClick(path.id)}>{dict.paths[path.id].link}</TrackedLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
