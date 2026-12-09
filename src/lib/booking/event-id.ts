// Shared Meta event_id for the Schedule event. The browser derives it from the
// embed's bookingSuccessfulV2 `data.uid`, the server from the webhook
// `payload.uid`, so both sides dedupe without a round-trip. Both sides fire only
// for a confirmed booking (status "ACCEPTED"): a booking that needs host
// approval reports PENDING first and only counts once the host accepts it.
const UID_PATTERN = /^[A-Za-z0-9_-]{6,48}$/;

export function scheduleEventId(bookingUid: unknown): string | undefined {
  if (typeof bookingUid !== "string" || !UID_PATTERN.test(bookingUid)) return undefined;
  return `schedule_${bookingUid}`;
}

export function isConfirmedBookingStatus(status: unknown): boolean {
  return typeof status === "string" && status.trim().toLowerCase() === "accepted";
}

export function createClientDeduper(): { shouldFire(eventId: string): boolean } {
  const seen = new Set<string>();
  return {
    shouldFire(eventId: string): boolean {
      if (seen.has(eventId)) return false;
      seen.add(eventId);
      return true;
    },
  };
}
