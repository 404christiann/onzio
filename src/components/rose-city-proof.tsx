import Image from "next/image";
import type { RoseCityProofCopy } from "@/i18n";
import styles from "./rose-city-proof.module.css";

const ROSE_CITY_SITE_URL = "https://rosecityfutbolclub.com";
const REEL_URL = "https://www.instagram.com/reel/DgdZgUTSpMu/";

/**
 * Proof that Onzio runs a real team site: Rose City FC's homepage in a browser
 * frame, its schedule on a phone laid over it, and links to the live site and
 * the reel. The homepage and the Teams page each pass their own `copy`; the
 * images are the captures in public/images/rose-city (see its README).
 */
export function RoseCityProof({ id, copy, opensInNewTab }: {
  /** The section's id, also the prefix of its heading's id. Defaults to "rose-city-proof". */
  id?: string;
  copy: RoseCityProofCopy;
  /** Read by screen readers after each external link's text: dict.footer.opensInNewTab. */
  opensInNewTab: string;
}) {
  const sectionId = id ?? "rose-city-proof";
  const titleId = `${sectionId}-title`;
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  const newTabHint = <span className="sr-only"> {opensInNewTab}</span>;

  return (
    <section className={styles.section} id={sectionId} aria-labelledby={titleId}>
      <div className={`shell ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 className={styles.title} id={titleId}>{copy.title}</h2>
          <p className={styles.meta}>{copy.meta}</p>
          <p className={styles.body}>{copy.body}</p>
          <div className={styles.links}>
            <a className="button button-primary" href={ROSE_CITY_SITE_URL} {...external}>{copy.siteCta}{newTabHint}</a>
            <a className="button button-secondary" href={REEL_URL} {...external}>{copy.reelCta}{newTabHint}</a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.browser}>
            <div className={styles.chrome} aria-hidden="true">
              <span className={styles.dots}><i /><i /><i /></span>
              <span className={styles.address} />
            </div>
            <Image
              className={styles.desktop}
              src="/images/rose-city/home-desktop-top.webp"
              alt={copy.desktopAlt}
              width={1280}
              height={715}
              sizes="(max-width: 820px) 100vw, 640px"
              loading="lazy"
            />
          </div>
          <div className={styles.phone}>
            <Image
              className={styles.phoneImage}
              src="/images/rose-city/schedule-phone.webp"
              alt={copy.phoneAlt}
              width={780}
              height={2200}
              sizes="(max-width: 820px) 30vw, 180px"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
