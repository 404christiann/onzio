import { AdminTour } from "@/components/stageshow/admin-tour";
import { CHAPTERS } from "@/components/stageshow/tour-script";
import type { Dictionary, TeamsDictionary } from "@/i18n";
import styles from "../teams-page.module.css";

// The homepage's admin tour, locked to its "Add a match" chapter: staff fill in
// the match, save, and it appears on the Rose City site. Like the homepage, the
// illustration stays in English on every locale.
const ADD_A_MATCH = CHAPTERS.findIndex((chapter) => chapter.id === "schedule");

export function ScorePosting({ copy, tourLabels }: {
  copy: TeamsDictionary["scorePosting"];
  tourLabels: Dictionary["adminTour"];
}) {
  return (
    <section className={`${styles.section} ${styles.white}`} id="score-posting" aria-labelledby="score-posting-title">
      <div className="shell">
        <div className={styles.scoreHead}>
          <div className={styles.scoreCopy}>
            <h2 className={styles.title} id="score-posting-title">{copy.title}</h2>
            <p className={styles.lead}>{copy.copy}</p>
          </div>
          <ol className={styles.steps} aria-label={copy.stepsLabel}>
            {copy.steps.map((step) => <li className={styles.step} key={step}>{step}</li>)}
          </ol>
        </div>
        <figure className={styles.tour}>
          <AdminTour labels={tourLabels} onlyChapter={ADD_A_MATCH} />
        </figure>
      </div>
    </section>
  );
}
