"use client";

import { Check, Stage, type Act } from "@/stageshow/kit";
import "./onzio-look.css";
import "./pricing-demos.css";

/* ---- Homepage: what every plan includes, then what teams and leagues add ---- */

// No cursor and no prices: the plan's parts tick on, the base first, then
// both kinds of organization's features together, and the full plan holds.
// Three designs so the text never shrinks far or grows: desktop, tablet, and
// a phone stack with teams first.

const PLAN_INCLUDES = ["Website", "Hosting", "Admin", "Updates"];
const PLAN_GROUPS = [
  {
    title: "For teams and academies",
    description: "Run your teams, players, and families.",
    features: ["Tryout sign-ups", "Registration & waivers", "Online payments", "Rosters", "Schedules", "Season results"],
  },
  {
    title: "For leagues and tournaments",
    description: "Run many teams on one schedule.",
    features: ["Team registration & waivers", "Schedules & standings", "Tournament brackets", "Player ID cards", "Announcements", "Onzio Assistant", "Team accounts", "Staff accounts", "Online payments"],
  },
];

const ROWS = Math.max(...PLAN_GROUPS.map(group => group.features.length));
// Steps 1-4 tick the base, then each step ticks one row in both columns.
const LAST_STEP = PLAN_INCLUDES.length + ROWS;

type PlanState = { step: number };

async function planScript(a: Act<PlanState>) {
  await a.wait(500);
  for (let step = 1; step <= LAST_STEP; step++) {
    a.put({ step });
    await a.wait(step <= PLAN_INCLUDES.length ? 110 : 170);
  }
  await a.wait(1200);
}

function PlanParts({ step }: PlanState) {
  return (
    <div className="pl-plan">
      <div className="pl-card pl-includes">
        <strong>Every plan includes</strong>
        <ul>
          {PLAN_INCLUDES.map((item, i) => (
            <li key={item}><Check on={step > i} size={16} />{item}</li>
          ))}
        </ul>
      </div>
      <div className="pl-groups">
        {PLAN_GROUPS.map(group => (
          <div key={group.title} className="pl-card pl-group">
            <strong>{group.title}</strong>
            <span>{group.description}</span>
            <ul>
              {group.features.map((feature, i) => (
                <li key={feature}><Check on={step > PLAN_INCLUDES.length + i} size={16} />{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** "desktop" is 1180 wide, with a 720 tablet design below 1000px of column; "phone" is the 358 stack. */
export function PlanFeatures({ size, ariaLabel }: { size: "desktop" | "phone"; ariaLabel: string }) {
  // Heights follow the longest column: 9 rows, 41px each, in the leagues column.
  const dims = size === "desktop"
    ? { width: 1180, height: 526, compact: { below: 1000, width: 720, height: 535 } }
    : { width: 358, height: 914 };
  return (
    <div role="img" aria-label={ariaLabel}>
      <Stage<PlanState> {...dims} initial={{ step: 0 }} poster={{ step: LAST_STEP }} script={planScript} play="once" className={`onzio-look pl pl-${size}`}>
        {s => <PlanParts step={s.step} />}
      </Stage>
    </div>
  );
}
