// The admin tour's scene and beats: staff add a match and it appears on the
// team's site. The result holds for two seconds, then the new match leaves the
// admin and the site in one motion and the loop starts again from the frame it
// opened on. The form empties while its dialog is closed. Pacing follows the
// Rose City editor ad (r8): taps about a second apart, 83 ms a character, a
// half-second pause between a click and the first keystroke, a 900 ms glide for
// long cursor moves. The admin's own timings drive its UI: Saving holds at
// least 400 ms.

export type Save = "clean" | "dirty" | "saving" | "saved";

export type TourState = {
  /** On a phone only one device shows: the admin while staff work, the site for the result. */
  view: "admin" | "site";
  dialog: boolean;
  popover: boolean;
  focus: string | null;
  date: string;
  opponent: string;
  venue: string;
  save: Save;
  /** The match has reached the public site. */
  live: boolean;
};

export const TYPED = { opponent: "Example United", venue: "Championship Stadium", date: "Sat, Apr 10, 2027" };

export const INITIAL: TourState = {
  view: "admin",
  dialog: false,
  popover: false,
  focus: null,
  date: "",
  opponent: "",
  venue: "",
  save: "clean",
  live: false,
};

/** The frame most people see: reduced motion, a screenshot. The result, on screen. */
export const POSTER: TourState = { ...INITIAL, ...TYPED, save: "saved", live: true, view: "site" };

export type Action =
  | { kind: "set"; patch: Partial<TourState> }
  | { kind: "move"; target: string; fx: number; fy: number; duration: number }
  | { kind: "press" }
  | { kind: "end" };

export type Beat = { at: number; action: Action };

const CHAR = 83;

class Script {
  beats: Beat[] = [];
  set(at: number, patch: Partial<TourState>) { this.beats.push({ at, action: { kind: "set", patch } }); return this; }
  move(at: number, target: string, duration: number, fx = 0.5, fy = 0.5) { this.beats.push({ at, action: { kind: "move", target, fx, fy, duration } }); return this; }
  press(at: number, patch: Partial<TourState>) {
    this.beats.push({ at, action: { kind: "press" } });
    return this.set(at + 60, patch);
  }
  /** Types a value, one character at a time. */
  type(at: number, field: "opponent" | "venue", text: string) {
    for (let i = 1; i <= text.length; i++) this.set(at + (i - 1) * CHAR, { [field]: text.slice(0, i) });
    return this;
  }
  end(at: number) { this.beats.push({ at, action: { kind: "end" } }); return this.beats.sort((a, b) => a.at - b.at); }
}

const EMPTY_FORM = { date: "", opponent: "", venue: "", save: "clean" } as const;

// Presses aim inside the target but off its words, so the label stays readable under the cursor.
export const BEATS: Beat[] = new Script()
  .move(500, "add-match", 900, 0.9, 0.62).press(1400, { dialog: true })
  .move(1900, "field-date", 700, 0.7).press(2600, { popover: true, focus: "date" })
  .move(3000, "day-10", 500, 0.72, 0.72).press(3500, { popover: false, date: TYPED.date, focus: null, save: "dirty" })
  .move(3900, "field-opponent", 600, 0.8).press(4500, { focus: "opponent" })
  .type(5000, "opponent", TYPED.opponent)
  .move(6400, "field-venue", 500, 0.8).press(6900, { focus: "venue" })
  .type(7400, "venue", TYPED.venue)
  .move(9300, "match-save", 600, 0.9, 0.62).press(9900, { save: "saving", focus: null })
  .set(10400, { save: "saved" }).set(11000, { dialog: false, live: true, view: "site" })
  .move(11200, "rest", 900)
  .set(11400, EMPTY_FORM)
  .set(13500, { live: false, view: "admin" })
  .end(14000);

/** The scene at `ms` into the tour, with the last cursor move, for tests that step through every beat. */
export function stateAt(ms: number) {
  let state = INITIAL;
  let move: { target: string; fx: number; fy: number } | null = null;
  for (const { at, action } of BEATS) {
    if (at > ms) break;
    if (action.kind === "set") state = { ...state, ...action.patch };
    else if (action.kind === "move") move = action;
  }
  return { state, move };
}
