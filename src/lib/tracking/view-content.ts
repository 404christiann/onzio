/**
 * Sections that fire a ViewContent (Meta standard event, no new event name)
 * the first time they are in view. The value is the event's content_name.
 * A section opts in with data-view-content, so nothing depends on its id.
 */
export const VIEW_CONTENT_NAMES = ["pricing", "teams_features", "leagues_features"] as const;

export type ViewContentName = (typeof VIEW_CONTENT_NAMES)[number];

export const VIEW_CONTENT_ATTRIBUTE = "data-view-content";

/** Spread onto a section to have its first in-view fire a ViewContent with this content_name. */
export function viewContentAttributes(name: ViewContentName): { "data-view-content": ViewContentName } {
  return { [VIEW_CONTENT_ATTRIBUTE]: name };
}

export function isViewContentName(value: unknown): value is ViewContentName {
  return typeof value === "string" && (VIEW_CONTENT_NAMES as readonly string[]).includes(value);
}

/** Share of the section, or of the viewport when the section is taller, that must be showing. */
export const VIEW_CONTENT_FRACTION = 0.4;

type Size = { width: number; height: number };

function area(size: Size): number {
  return Math.max(0, size.width) * Math.max(0, size.height);
}

/**
 * Whether `fraction` of the smaller of the section and the viewport is showing.
 * A plain intersectionRatio >= 0.4 can never be true for a section taller than
 * 2.5 viewports; measuring against the smaller of the two works at any height.
 */
export function isEnoughInView(
  input: { intersection: Size; target: Size; viewport: Size },
  fraction: number = VIEW_CONTENT_FRACTION,
): boolean {
  const reference = Math.min(area(input.target), area(input.viewport));
  if (!(reference > 0)) return false;
  // The epsilon absorbs float error right at the boundary (0.4 * x / x).
  return area(input.intersection) / reference >= fraction - 1e-6;
}

/**
 * IntersectionObserver only calls back when the visible share of the section
 * crosses a threshold, and the share that equals 40% of the viewport depends on
 * the section's height. A fine, even list means that moment is never missed by
 * more than one step (1% of the section).
 */
export const VIEW_CONTENT_THRESHOLDS: readonly number[] = Array.from({ length: 101 }, (_, index) => index / 100);
