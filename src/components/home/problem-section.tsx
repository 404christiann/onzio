import type { Dictionary } from "@/i18n";
import styles from "./problem-section.module.css";

const kinds = ["gif", "pdf", "chat"] as const;

/**
 * The problem: three ways results end up outside the website. No ask here;
 * the page just scrolls on to the two paths. Each tile's picture is a small
 * decorative sketch (a file name over a few placeholder lines), hidden from
 * screen readers because the title and copy say the same thing.
 */
export function ProblemSection({ dict }: { dict: Dictionary["problem"] }) {
  return (
    <section className={styles.section} id="problem" aria-labelledby="problem-title">
      <div className="shell">
        <h2 className={styles.title} id="problem-title">{dict.title}</h2>
        <ul className={styles.tiles}>
          {kinds.map(kind => {
            const tile = dict.tiles[kind];
            return (
              <li className={styles.tile} key={kind}>
                <div className={styles.picture} data-kind={kind} aria-hidden="true">
                  <span className={styles.tag}>{tile.tag}</span>
                  <span className={styles.sketch}><i /><i /><i /><i /><i /><i /></span>
                </div>
                <h3 className={styles.tileTitle}>{tile.title}</h3>
                <p className={styles.tileCopy}>{tile.copy}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
