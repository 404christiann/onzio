import styles from "./reel-slot.module.css";

/**
 * A marked placeholder for media that will be cut from Onzio's League Sites
 * reel. Replace the whole component at a slot with the real clip or still once
 * it exists; `slot` is the stable id that clip is cut for.
 *
 * A server component: the placeholder text comes in as a prop
 * (dict.reelSlot.placeholder), so nothing here reads a dictionary.
 */
export function ReelSlot({ slot, label, placeholder, orientation = "landscape", className }: {
  /** A stable id for the clip this frame stands in for, e.g. "league-hub". Rendered as data-reel-slot. */
  slot: string;
  /** The section the clip belongs to, shown in the frame. */
  label: string;
  /** The tag shown above the label: dict.reelSlot.placeholder. */
  placeholder: string;
  /** "landscape" is 16:9; "portrait" is 9:16, for phone clips. */
  orientation?: "portrait" | "landscape";
  className?: string;
}) {
  return (
    <div
      className={className ? `${styles.slot} ${className}` : styles.slot}
      role="img"
      aria-label={`${placeholder}: ${label}`}
      data-reel-slot={slot}
      data-orientation={orientation}
    >
      <span className={styles.tag}>{placeholder}</span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
