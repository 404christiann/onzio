import { BookCallButton } from "@/components/booking/book-call-button";
import type { Dictionary } from "@/i18n";
import { viewContentAttributes } from "@/lib/tracking/view-content";

// No prices: one monthly plan, quoted on a call.
export function PricingSection({ dict, bookCall }: {
  dict: Dictionary["pricing"];
  /** The button's label: dict.header.bookCall. */
  bookCall: string;
}) {
  return (
    <section className="section" id="pricing" aria-labelledby="pricing-title" {...viewContentAttributes("pricing")}>
      <div className="shell section-narrow section-center">
        <h2 className="section-title" id="pricing-title">{dict.title}</h2>
        <p className="section-copy">{dict.copy}</p>
        <BookCallButton className="button button-primary button-large" label={bookCall} />
      </div>
    </section>
  );
}
