"use client";

import type { MouseEvent } from "react";
import { normalizeCalLink, buildBookingConfig } from "@/lib/booking/metadata";
import { isConfirmedBookingStatus, scheduleEventId } from "@/lib/booking/event-id";
import { fireClientSchedule, readBookingContext } from "@/lib/booking/client";
import { createBookingOpener } from "@/lib/booking/fallback";

// With NEXT_PUBLIC_CAL_LINK unset this is the plain "#contact" link. With it
// set, nothing from cal.com loads until the visitor clicks.
const calLink = normalizeCalLink(process.env.NEXT_PUBLIC_CAL_LINK);

type CalApi = (method: string, arg: unknown) => void;
type BookingSuccessEvent = { detail?: { data?: { uid?: unknown; status?: unknown } } };

let listenersRegistered = false;

async function openBooking(link: string, onReady: () => void): Promise<void> {
  const { getCalApi } = await import("@calcom/embed-react");
  const cal = (await getCalApi()) as unknown as CalApi;
  if (!listenersRegistered) {
    cal("on", { action: "linkReady", callback: onReady });
    cal("on", {
      action: "bookingSuccessfulV2",
      callback: (event: BookingSuccessEvent) => {
        const data = event.detail?.data;
        // A booking that needs host approval reports PENDING: not a Schedule yet.
        if (!isConfirmedBookingStatus(data?.status)) return;
        const eventId = scheduleEventId(data?.uid);
        if (eventId) fireClientSchedule(eventId);
      },
    });
    listenersRegistered = true;
  }
  cal("modal", {
    calLink: link,
    config: { layout: "month_view", ...buildBookingConfig(readBookingContext()) },
  });
}

function jumpToContact() {
  if (window.location.hash === "#contact") {
    document.getElementById("contact")?.scrollIntoView();
  } else {
    window.location.hash = "#contact";
  }
}

let opener: ReturnType<typeof createBookingOpener> | undefined;
if (calLink) {
  opener = createBookingOpener({
    openModal: () => openBooking(calLink, () => opener?.markReady()),
    onFallback: jumpToContact,
    setTimer: (callback, ms) => window.setTimeout(callback, ms),
    clearTimer: (handle) => window.clearTimeout(handle as number),
  });
}

export function BookCallButton({ className }: { className?: string }) {
  if (!opener) {
    return <a className={className} href="#contact">Book a call</a>;
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    opener?.click();
  }

  return <a className={className} href="#contact" onClick={handleClick}>Book a call</a>;
}
