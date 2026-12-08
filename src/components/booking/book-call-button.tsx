"use client";

import type { MouseEvent } from "react";
import { normalizeCalLink, buildBookingConfig } from "@/lib/booking/metadata";
import { scheduleEventId } from "@/lib/booking/event-id";
import { fireClientSchedule, readBookingContext } from "@/lib/booking/client";

// With NEXT_PUBLIC_CAL_LINK unset this is the plain "#contact" link. With it
// set, nothing from cal.com loads until the visitor clicks.
const calLink = normalizeCalLink(process.env.NEXT_PUBLIC_CAL_LINK);

type CalApi = (method: string, arg: unknown) => void;
type BookingSuccessEvent = { detail?: { data?: { uid?: unknown } } };

let successListenerRegistered = false;

async function openBooking(link: string): Promise<void> {
  const { getCalApi } = await import("@calcom/embed-react");
  const cal = (await getCalApi()) as unknown as CalApi;
  if (!successListenerRegistered) {
    cal("on", {
      action: "bookingSuccessfulV2",
      callback: (event: BookingSuccessEvent) => {
        const eventId = scheduleEventId(event.detail?.data?.uid);
        if (eventId) fireClientSchedule(eventId);
      },
    });
    successListenerRegistered = true;
  }
  cal("modal", {
    calLink: link,
    config: { layout: "month_view", ...buildBookingConfig(readBookingContext()) },
  });
}

export function BookCallButton({ className }: { className?: string }) {
  if (!calLink) {
    return <a className={className} href="#contact">Book a call</a>;
  }

  const link = calLink;
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    openBooking(link).catch(() => {
      // Script blocked or offline: jump to the contact form as before.
      if (window.location.hash === "#contact") {
        document.getElementById("contact")?.scrollIntoView();
      } else {
        window.location.hash = "#contact";
      }
    });
  }

  return <a className={className} href="#contact" onClick={handleClick}>Book a call</a>;
}
