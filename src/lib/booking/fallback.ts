// State machine for the "Book a call" button. getCalApi() resolves even when
// cal.com's embed.js never loads, so a click can silently do nothing. After
// queuing the modal we wait for the embed's linkReady signal; if it does not
// arrive in time we fall back to the on-page contact form. Later clicks retry.

export const EMBED_READY_TIMEOUT_MS = 4000;

export type BookingOpenerDeps = {
  // Queues the cal.com modal. Rejects if the embed API could not be obtained.
  openModal(): Promise<void>;
  onFallback(): void;
  setTimer(callback: () => void, ms: number): unknown;
  clearTimer(handle: unknown): void;
};

export function createBookingOpener(deps: BookingOpenerDeps): { click(): void; markReady(): void } {
  let ready = false;
  // A modal call is queued with the embed but the embed has not reported ready.
  let modalInFlight = false;
  let timer: unknown;
  let hasTimer = false;

  function clearPending(): void {
    if (hasTimer) {
      deps.clearTimer(timer);
      hasTimer = false;
      timer = undefined;
    }
  }

  function queueModal(): void {
    modalInFlight = true;
    deps.openModal().catch(() => {
      // Script blocked or offline: fall back right away and allow a retry.
      modalInFlight = false;
      clearPending();
      deps.onFallback();
    });
  }

  return {
    click(): void {
      if (ready) {
        deps.openModal().catch(() => deps.onFallback());
        return;
      }
      if (!modalInFlight) queueModal();
      // Fresh wait on every click, so a stale timer never fires early.
      clearPending();
      hasTimer = true;
      timer = deps.setTimer(() => {
        hasTimer = false;
        timer = undefined;
        if (!ready) deps.onFallback();
      }, EMBED_READY_TIMEOUT_MS);
    },
    markReady(): void {
      ready = true;
      modalInFlight = false;
      clearPending();
    },
  };
}
