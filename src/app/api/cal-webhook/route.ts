import { after } from "next/server";
import { evaluateCalWebhook, planScheduleEvents } from "@/lib/booking/webhook";
import type { ScheduleEvent } from "@/lib/booking/webhook";
import { buildCapiPayload, buildPostHogCapture } from "@/lib/booking/capi";
import { sendCapi, sendPostHog } from "@/lib/booking/server";

export const runtime = "nodejs";

const MAX_BODY_SIZE = 100_000;
const DEFAULT_SITE_URL = "https://onziofutbol.com";
const DEFAULT_POSTHOG_HOST = "https://us.i.posthog.com";

function json(body: Record<string, boolean>, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function buildSends(event: ScheduleEvent): Array<() => Promise<void>> {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const capiToken = process.env.META_CAPI_ACCESS_TOKEN;
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const plan = planScheduleEvents({
    blocked: event.blocked,
    hasEmail: event.email !== undefined,
    pixelId,
    capiToken,
    posthogKey,
  });

  const sends: Array<() => Promise<void>> = [];

  if (plan.capi && pixelId && capiToken) {
    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");
    const payload = buildCapiPayload({
      eventName: "Schedule",
      eventId: event.eventId,
      eventTimeSeconds: Math.floor(Date.now() / 1000),
      eventSourceUrl: `${siteUrl}/`,
      email: event.email,
      fbp: event.fbp,
      fbc: event.fbc,
      testEventCode: process.env.META_CAPI_TEST_EVENT_CODE || undefined,
    });
    sends.push(() => sendCapi(payload, { pixelId, token: capiToken }));
  }

  if (plan.posthog && posthogKey) {
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || DEFAULT_POSTHOG_HOST;
    // No email, phone or name: PostHog only gets attribution and language.
    const capture = buildPostHogCapture({
      apiKey: posthogKey,
      distinctId: event.eventId,
      eventName: "Schedule",
      eventId: event.eventId,
      properties: { lang: event.lang, ...event.attribution, source: "cal_webhook" },
    });
    sends.push(() => sendPostHog(capture, host));
  }

  return sends;
}

async function runSends(sends: Array<() => Promise<void>>): Promise<void> {
  await Promise.allSettled(
    sends.map(async (send) => {
      try {
        await send();
      } catch {
        // Senders already swallow errors; this is a second guard.
      }
    }),
  );
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_SIZE) return json({ ok: false }, 413);

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return json({ ok: false }, 400);
  }
  if (rawBody.length > MAX_BODY_SIZE) return json({ ok: false }, 413);

  const result = evaluateCalWebhook({
    secret: process.env.CAL_WEBHOOK_SECRET,
    signatureHeader: request.headers.get("x-cal-signature-256"),
    rawBody,
  });

  if (result.kind === "reject") return json({ ok: false }, result.status);
  if (result.kind === "ignored") return json({ ok: true, ignored: true });

  let sends: Array<() => Promise<void>> = [];
  try {
    sends = buildSends(result.event);
  } catch {
    sends = [];
  }

  if (sends.length > 0) {
    try {
      after(() => runSends(sends));
    } catch {
      await runSends(sends);
    }
  }

  return json({ ok: true });
}
