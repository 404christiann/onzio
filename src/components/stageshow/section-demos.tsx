"use client";

import { Badge, Stage } from "@/stageshow/kit";
import "./onzio-look.css";
import "./section-demos.css";

/* ---- FAQ: one picture for each topic ---- */

function FaqPicture({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="img" aria-label={label} className="fp-frame">
      <Stage width={290} height={190} fill className="onzio-look onzio-panel fp">
        {() => children}
      </Stage>
    </div>
  );
}

export function CostsPicture({ label = "Every plan includes the website, hosting, admin portal, and updates, and is quoted to what you need. Bring your own domain, or get help with one." }: { label?: string }) {
  return (
    <FaqPicture label={label}>
      <div className="fp-card">
        <div className="fp-line"><span>Monthly plan</span><span>Quoted on a call</span></div>
        <div className="fp-line fp-faint"><span>Domain</span><span>Yours, or we&apos;ll help</span></div>
      </div>
    </FaqPicture>
  );
}

export function WebsitePicture({ label = "Staff can update the homepage, programs, tryouts, roster, schedule, results, and sponsors." }: { label?: string }) {
  const pages = ["Homepage", "Programs", "Tryouts", "Roster", "Schedule", "Results", "Sponsors"];
  return (
    <FaqPicture label={label}>
      <div className="fp-chips">
        {pages.map(page => <span key={page}>{page}</span>)}
      </div>
    </FaqPicture>
  );
}

export function RegistrationPicture({ label = "A player registration with the waiver signed and the payment taken through Stripe." }: { label?: string }) {
  return (
    <FaqPicture label={label}>
      <div className="fp-card">
        <div className="fp-line fp-strong"><span>U14 registration</span><Badge tone="success">Paid</Badge></div>
        <div className="fp-line fp-faint"><span>Waiver</span><span>Signed</span></div>
        <div className="fp-line fp-faint"><span>Payment</span><span>Through Stripe</span></div>
      </div>
    </FaqPicture>
  );
}
