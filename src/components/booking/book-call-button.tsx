"use client";

import type { MouseEvent } from "react";
import { normalizeCalLink, buildBookingConfig } from "@/lib/booking/metadata";
import { isConfirmedBookingStatus, scheduleEventId } from "@/lib/booking/event-id";
import { fireClientSchedule, readBookingContext } from "@/lib/booking/client";
import { createBookingOpener } from "@/lib/booking/fallback";
import { contactFallbackAction } from "@/lib/booking/contact-fallback";
import { createEmbedScriptTracker, isEmbedExecuted, resetStaleEmbed, waitForEmbedReady } from "@/lib/booking/embed-loader";

// With NEXT_PUBLIC_CAL_LINK unset this is a plain link to the contact form
// ("#contact" by default). With it set, nothing from cal.com loads until the
// visitor clicks.
const calLink = normalizeCalLink(process.env.NEXT_PUBLIC_CAL_LINK);

type CalApi = (method: string, arg: unknown) => void;
type BookingSuccessEvent = { detail?: { data?: { uid?: unknown; status?: unknown } } };

let listenersRegistered = false;
let calApi: CalApi | undefined;

type CalWindow = { Cal?: unknown };

const embedTracker = createEmbedScriptTracker({
  findScripts: () =>
    Array.from(document.querySelectorAll("script")).filter((script) => script.src.includes("embed.js")),
});

// Resolves once embed.js has executed (window.Cal.instance set); rejects only on
// a real script error. A previously errored tag is cleaned up first so
// getCalApi() appends a fresh one; a tag still downloading is reused.
async function loadEmbed(): Promise<void> {
  resetStaleEmbed(window as unknown as CalWindow, embedTracker);
  const { getCalApi } = await import("@calcom/embed-react");
  const cal = (await getCalApi()) as unknown as CalApi;
  await waitForEmbedReady({
    isExecuted: () => isEmbedExecuted(window as unknown as CalWindow),
    tracker: embedTracker,
  });
  calApi = cal;
}

function openBooking(link: string): void {
  const cal = calApi;
  if (!cal) return;
  if (!listenersRegistered) {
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

const DEFAULT_FALLBACK_HREF = "#contact";

// The opener is shared by every button on the page, so the click handler records
// which button asked and the fallback reads it.
let fallbackHref = DEFAULT_FALLBACK_HREF;

function jumpToContact() {
  const action = contactFallbackAction({
    hasContactSection: document.getElementById("contact") !== null,
    currentHash: window.location.hash,
    fallbackHref,
  });
  if (action.type === "scroll") {
    document.getElementById("contact")?.scrollIntoView();
  } else if (action.type === "hash") {
    window.location.hash = action.hash;
  } else {
    window.location.assign(action.href);
  }
}

let opener: ReturnType<typeof createBookingOpener> | undefined;
if (calLink) {
  opener = createBookingOpener({
    load: loadEmbed,
    isLoaded: () => calApi !== undefined && isEmbedExecuted(window as unknown as CalWindow),
    openModal: () => openBooking(calLink),
    onFallback: jumpToContact,
    setTimer: (callback, ms) => window.setTimeout(callback, ms),
    clearTimer: (handle) => window.clearTimeout(handle as number),
  });
}

type BookCallButtonProps = {
  className?: string;
  label: string;
  /**
   * Where the link goes, and where a click goes when the modal is unavailable
   * and this page has no #contact section. Use the homepage's contact form on
   * pages that lack one ("/#contact", "/es#contact").
   */
  fallbackHref?: string;
  /** Runs first on every click, e.g. to close a menu the button sits in. */
  onClick?: () => void;
};

export function BookCallButton({ className, label, fallbackHref: href = DEFAULT_FALLBACK_HREF, onClick }: BookCallButtonProps) {
  if (!opener) {
    return <a className={className} href={href} onClick={onClick}>{label}</a>;
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.();
    event.preventDefault();
    fallbackHref = href;
    opener?.click();
  }

  return <a className={className} href={href} onClick={handleClick}>{label}</a>;
}
