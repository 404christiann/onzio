import type { Metadata } from "next";
import Link from "next/link";
import { PrivacyChoicesToggle } from "@/components/tracking/privacy-choices-toggle";

export const metadata: Metadata = {
  title: "Privacy choices · Onzio",
};

export default function PrivacyChoicesPage() {
  return (
    <main className="shell">
      <h1>Privacy choices</h1>
      <p>
        When these tools are turned on, Onzio may share information about how you browse this site and when you send
        the contact form with Meta, to measure our ads, and with PostHog, to understand how the site is used.
      </p>
      <p>
        You can opt out of this sharing here. Opting out stops sharing with Meta from this browser. We still count
        basic site visits with PostHog, without session recordings and without your name, email, or phone number.
      </p>
      <p>
        If your browser sends a Global Privacy Control signal, we treat it as an opt-out automatically.
      </p>
      <PrivacyChoicesToggle />
      <p>
        <Link href="/">Back to Onzio</Link>
      </p>
    </main>
  );
}
