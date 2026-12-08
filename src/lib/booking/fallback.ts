// State machine for the "Book a call" button. getCalApi() resolves even when
// cal.com's embed.js never loads, so a click can silently do nothing. Each click
// that finds the embed not yet executed starts an attempt: load embed.js, and
// open the modal only once it has executed and the attempt is still current. If
// it does not in time we fall back to the on-page contact form and the attempt
// is cancelled, so a late embed never pops a modal over the contact section.
// A click while an attempt is pending supersedes it (new attempt, new timer) and
// reuses the in-flight load. After a fallback, a click is a fresh attempt that
// reuses a load still in flight, else starts a new one.

export const EMBED_READY_TIMEOUT_MS = 4000;

export type BookingOpenerDeps = {
  // Loads embed.js; resolves once it has executed, rejects if it cannot.
  load(): Promise<void>;
  // True when embed.js has already executed.
  isLoaded(): boolean;
  // Opens the modal. Only called after embed.js has executed.
  openModal(): void;
  onFallback(): void;
  setTimer(callback: () => void, ms: number): unknown;
  clearTimer(handle: unknown): void;
};

export function createBookingOpener(deps: BookingOpenerDeps): { click(): void } {
  let attempt = 0;
  let pending = false;
  let timer: unknown;
  let hasTimer = false;
  let inflight: Promise<void> | undefined;

  function clearPending(): void {
    pending = false;
    if (hasTimer) {
      deps.clearTimer(timer);
      hasTimer = false;
      timer = undefined;
    }
  }

  return {
    click(): void {
      if (deps.isLoaded()) {
        // Supersede any pending attempt so it cannot open a second modal.
        attempt += 1;
        clearPending();
        deps.openModal();
        return;
      }
      // Supersede any pending attempt: its timer and handlers become inert.
      clearPending();
      attempt += 1;
      const mine = attempt;
      pending = true;
      const current = () => pending && attempt === mine;

      hasTimer = true;
      timer = deps.setTimer(() => {
        hasTimer = false;
        timer = undefined;
        if (!current()) return;
        // Timed out: cancel this attempt for good and show the contact form.
        pending = false;
        deps.onFallback();
      }, EMBED_READY_TIMEOUT_MS);

      // Reuse a load still in flight (even one a timed-out attempt started).
      if (!inflight) {
        const started = deps.load();
        const settle = () => {
          if (inflight === started) inflight = undefined;
        };
        started.then(settle, settle);
        inflight = started;
      }
      inflight.then(
        () => {
          if (!current()) return;
          clearPending();
          deps.openModal();
        },
        () => {
          if (!current()) return;
          clearPending();
          deps.onFallback();
        },
      );
    },
  };
}
