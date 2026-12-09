import type { ReactNode } from "react";
import { ReelSlot } from "@/components/reel-slot";
import { viewContentAttributes, type ViewContentName } from "@/lib/tracking/view-content";
import styles from "../leagues-page.module.css";

/**
 * One section of the Leagues page: copy on one side, the reel clip frame on the
 * other. The page uses it for all six sections so they share one rhythm;
 * `flip` puts the clip on the left on wide screens (on a phone the copy always
 * comes first).
 */
export function LeagueSection({
  id,
  tone,
  flip = false,
  level = 2,
  size = "section",
  eyebrow,
  headline,
  body,
  extra,
  action,
  slot,
  slotLabel,
  slotPlaceholder,
  orientation,
  viewContent,
}: {
  /** The section's id, also the prefix of its heading's id. */
  id: string;
  /** The band color; sections alternate so the page reads as separate steps. */
  tone: "white" | "muted";
  flip?: boolean;
  /** The heading level: 1 for the hook, 2 for every other section. */
  level?: 1 | 2;
  /** "display" is the larger headline the hook and the close use. */
  size?: "display" | "section";
  /** The small label above the headline. */
  eyebrow?: string;
  headline: string;
  body: string;
  /** Anything between the supporting copy and the action, e.g. the assistant's example message. */
  extra?: ReactNode;
  /** The section's one call to action. */
  action?: ReactNode;
  /** The reel clip this section's frame stands in for, e.g. "league-hub". */
  slot: string;
  slotLabel: string;
  slotPlaceholder: string;
  orientation: "portrait" | "landscape";
  /** Fire a ViewContent with this content_name when the section is first in view. */
  viewContent?: ViewContentName;
}) {
  const titleId = `${id}-title`;
  const Heading = level === 1 ? "h1" : "h2";
  const toneClass = tone === "muted" ? styles.muted : styles.white;

  return (
    <section className={`${styles.section} ${toneClass}`} id={id} aria-labelledby={titleId} {...(viewContent ? viewContentAttributes(viewContent) : {})}>
      <div className={`shell ${styles.inner} ${flip ? styles.flip : ""}`}>
        <div className={styles.copy}>
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          <Heading className={size === "display" ? styles.display : styles.title} id={titleId}>{headline}</Heading>
          <p className={styles.body}>{body}</p>
          {extra}
          {action ? <div className={styles.action}>{action}</div> : null}
        </div>
        <div className={`${styles.visual} ${orientation === "portrait" ? styles.visualPortrait : ""}`}>
          <ReelSlot slot={slot} label={slotLabel} placeholder={slotPlaceholder} orientation={orientation} />
        </div>
      </div>
    </section>
  );
}
