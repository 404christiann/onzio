import Image from "next/image";
import { BookCallButton } from "@/components/booking/book-call-button";
import { ContactSection } from "@/components/contact-section";
import { SitePage } from "@/components/site-page";
import { AdminTour } from "@/components/stageshow/admin-tour";
import { getDictionary, localePath, type Locale } from "@/i18n";
import { ROSE_CITY_SITE_URL } from "@/lib/site-url";
import { viewContentAttributes } from "@/lib/tracking/view-content";
import styles from "./teams-page.module.css";

/**
 * /teams and /es/teams, four sections: the hero with Rose City FC's site on a
 * computer and a phone, what the website includes (its first 40% in view is the
 * page's ViewContent, "teams_features"), the admin tour, and the close (the
 * call, then the form with "team-portal" preselected). Copy comes from
 * dictionary.teams; the tour's mock admin stays in English on every locale.
 */
export function TeamsPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.teams;
  const bookCall = <BookCallButton className="button button-primary button-large" label={dict.header.bookCall} fallbackHref="#contact" />;

  return (
    <SitePage locale={locale} path="/teams" contactHref="#contact">
      <section className="section" aria-labelledby="teams-hero-title">
        <div className={`shell ${styles.hero}`}>
          <div className={styles.heroCopy}>
            <h1 className={styles.heroTitle} id="teams-hero-title">{copy.hero.title}</h1>
            <p className="section-copy">{copy.hero.copy}</p>
            {bookCall}
            <p className={styles.small}>{copy.hero.note}</p>
          </div>

          <figure className={styles.figure}>
            <div className={styles.visual}>
              <div className={styles.browser}>
                <div className={styles.chrome} aria-hidden="true">
                  <span className={styles.dots}><i /><i /><i /></span>
                  <span className={styles.address} />
                </div>
                <Image
                  className={styles.shot}
                  src="/images/rose-city/home-desktop-top.webp"
                  alt={copy.hero.desktopAlt}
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
                  alt={copy.hero.phoneAlt}
                  width={780}
                  height={1690}
                  sizes="(max-width: 820px) 30vw, 160px"
                  loading="eager"
                />
              </div>
            </div>
            <figcaption className={styles.small}>
              {copy.hero.caption}{" "}
              <a className="inline-link" href={ROSE_CITY_SITE_URL} target="_blank" rel="noopener noreferrer">{dict.hero.proof.link}<span className="sr-only"> {dict.footer.opensInNewTab}</span></a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="features" aria-labelledby="features-title" {...viewContentAttributes("teams_features")}>
        <div className="shell">
          <h2 className="section-title" id="features-title">{copy.features.title}</h2>
          <dl className={styles.rows}>
            {copy.features.items.map(item => (
              <div className={styles.row} key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" id="score-posting" aria-labelledby="score-posting-title">
        <div className="shell">
          <h2 className="section-title" id="score-posting-title">{copy.scorePosting.title}</h2>
          <p className="section-copy">{copy.scorePosting.copy}</p>
          <figure className={styles.tour}><AdminTour labels={dict.adminTour} /></figure>
        </div>
      </section>

      <ContactSection locale={locale} title={copy.close.title} action={bookCall} defaultInterest="team-portal">
        {/* A plain <a>, not next/link: the tracking provider fires PageView only on a full page load. */}
        <p className={styles.leagues}>{copy.close.leaguesPrompt} <a className="inline-link" href={localePath(locale, "/leagues")}>{copy.close.leaguesLink}</a></p>
      </ContactSection>
    </SitePage>
  );
}
