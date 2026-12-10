/* eslint-disable @next/next/no-img-element -- Captures inside a scaled stage; next/image's wrapper fights the transform. */
// The classic admin, rebuilt from onzio-platform's markup for the tour:
// AdminShell (sidebar, header), PageSaveButton, EditorDialog, ScheduleMatchList
// rows and the Add match form. Class names follow the source modules; values
// are copied from them. Names and numbers are made up.
import type { ReactNode } from "react";
import { AdminIcon, type AdminIconName } from "./admin-icons";
import type { Save, TourState } from "./tour-script";

export type Layout = "wide" | "compact";
type Props = { s: TourState; layout: Layout };

const CREST = "/images/rose-city/crest.webp";

/* ---------- Shared pieces ---------- */

function SaveButton({ state, label = "Save", target }: { state: Save; label?: string; target: string }) {
  const text = state === "saving" ? "Saving…" : state === "saved" ? "Saved" : label;
  return (
    <span className="ps-button" data-state={state} data-target={target}>
      {state === "saving" ? <span className="ps-ring" /> : null}
      {state === "saved" ? <svg className="ps-check" viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} /></svg> : null}
      <span>{text}</span>
    </span>
  );
}

function Field({ label, value, focus, target, placeholder }: { label: string; value: string; focus: boolean; target: string; placeholder?: string }) {
  return (
    <label className="ck-field">
      <span className="ck-label">{label}<span className="ck-req">*</span></span>
      <span className="ck-input" data-focus={focus || undefined} data-target={target}>
        {value ? <span>{value}</span> : <span className="ck-placeholder">{placeholder}</span>}
        {focus ? <span className="ck-caret" /> : null}
      </span>
    </label>
  );
}

/* ---------- AdminShell ---------- */

type NavItem = { label: string; icon: AdminIconName; active?: boolean };
const NAV: (NavItem & { items?: NavItem[] })[] = [
  { label: "Dashboard", icon: "Dashboard" },
  { label: "Website", icon: "Website", items: [{ label: "Homepage", icon: "Homepage" }] },
  { label: "Competition", icon: "Competition", items: [{ label: "Roster", icon: "Roster" }, { label: "Schedule", icon: "Schedule", active: true }] },
  { label: "Insights", icon: "MatchStats" },
];

function Sidebar() {
  const item = ({ label, icon, active }: NavItem) => (
    <li key={label} className="sb-item" data-active={active || undefined}>
      <AdminIcon name={icon} size={22} className="sb-icon" />
      <span>{label}</span>
    </li>
  );
  return (
    <aside className="sb">
      <div className="sb-header">
        <img src={CREST} width={40} height={40} alt="" className="sb-crest" />
        <div className="sb-name"><p>Rose City FC</p><p>Team administration</p></div>
      </div>
      <nav className="sb-content" aria-hidden="true">
        <ul className="sb-menu">
          {NAV.map(entry => entry.items ? (
            <li key={entry.label} className="sb-group">
              <span className="sb-item sb-group-label"><AdminIcon name={entry.icon} size={22} className="sb-icon" /><span>{entry.label}</span><AdminIcon name="CaretDown" size={16} className="sb-caret" /></span>
              <ul className="sb-menu sb-sub">{entry.items.map(item)}</ul>
            </li>
          ) : item(entry))}
        </ul>
      </nav>
      <div className="sb-footer">Powered by <b>ONZIO</b></div>
    </aside>
  );
}

function ShellHeader({ layout }: { layout: Layout }) {
  return (
    <header className="sh">
      {layout === "compact" ? (
        <>
          <span className="sh-icon-button"><AdminIcon name="Menu" size={20} /></span>
          <img src={CREST} width={32} height={32} alt="" className="sh-crest" />
        </>
      ) : null}
      <span className="sh-search"><AdminIcon name="Search" size={16} /><span>Search admin pages</span>{layout === "wide" ? <kbd>⌘K</kbd> : null}</span>
      <span className="sh-icon-button sh-theme"><AdminIcon name="Moon" size={16} /></span>
    </header>
  );
}

/* ---------- Schedule (ScheduleMatchList + Add match) ---------- */

const MATCHES = [
  { month: "March 2027", count: "1 match", date: "Sat, Mar 13", time: "5:30 PM", opponent: "vs TFT FC", home: true, competition: "UPSL Premier SoCal North", result: <span className="sm-upcoming">Upcoming</span> },
  { month: "June 2026", count: "1 match", date: "Sat, Jun 6", time: "8:00 PM", opponent: "vs Montclair FC", home: true, competition: "UPSL Premier SoCal North", result: <span className="sm-score"><b>D</b>2-2</span> },
  { month: "May 2026", count: "2 matches", date: "Sun, May 31", time: "8:00 PM", opponent: "@ AYSD D1", home: false, competition: "UPSL Premier SoCal North", result: <span className="sm-score" data-outcome="W"><b>W</b>5-3</span> },
];

function MatchGroup({ month, count, date, time, opponent, home, competition, result }: (typeof MATCHES)[number]) {
  return (
    <section className="sm-group">
      <header className="sm-group-header"><h2>{month}</h2><span>{count}</span></header>
      <div className="sm-group-body">
        <div className="sm-row">
          <div className="sm-date"><strong>{date}</strong><span>{time}</span></div>
          <div className="sm-crest">{opponent.replace(/^(vs|@) /, "").slice(0, 2).toUpperCase()}</div>
          <div className="sm-opponent"><div className="sm-name"><strong>{opponent}</strong><span className="sm-pill" data-home={home || undefined}>{home ? "Home" : "Away"}</span></div><p>{competition}</p></div>
          <div className="sm-result">{result}</div>
        </div>
      </div>
    </section>
  );
}

function ScheduleScreen({ s }: Props) {
  return (
    <div className="ap-page">
      <AdminPageHeader title="Schedule" description="Add, edit, or remove matches." action={<><span className="ns-select">2026-27<AdminIcon name="CaretDown" size={16} /></span><span className="btn btn-add" data-target="add-match"><AdminIcon name="Add" size={14} />Add match</span></>} />
      <div className="sm-list" data-added={s.live || undefined}>
        <div className="sm-new" data-flash={s.live || undefined}>
          <MatchGroup month="April 2027" count="1 match" date="Sat, Apr 10" time="7:00 PM" opponent="vs Example United" home competition="UPSL Premier SoCal North" result={<span className="sm-upcoming">Upcoming</span>} />
        </div>
        <div className="sm-rest">{MATCHES.map(match => <MatchGroup key={match.month} {...match} />)}</div>
      </div>
    </div>
  );
}

const APRIL = [null, null, null, null, ...Array.from({ length: 30 }, (_, i) => i + 1)];

function MatchDialog({ s, layout }: Props) {
  const phone = layout === "compact";
  return (
    <Dialog open={s.dialog} title="Add match" eyebrow="Schedule" phone={phone}
      footer={<div className="ed-footer-bar"><p className="ed-status">{s.save === "dirty" ? "Unsaved changes" : ""}</p><div className="ed-actions">{phone ? null : <span className="ed-cancel">Cancel</span>}<SaveButton state={s.save} label="Save changes" target="match-save" /></div></div>}>
      <div className="ck-stack">
        <h3 className="ad-section">Match details</h3>
        <div className="ck-row3">
          <label className="ck-field"><span className="ck-label">Home or away<span className="ck-req">*</span></span><span className="ns-select ns-wide">Home<AdminIcon name="CaretDown" size={16} /></span></label>
          <div className="ck-field ad-date">
            <span className="ck-label">Date<span className="ck-req">*</span></span>
            <span className="ad-date-button" data-focus={s.focus === "date" || undefined} data-target="field-date">{s.date || "Select date"}</span>
            <div className="cal" data-open={s.popover || undefined}>
              <div className="cal-head">April 2027</div>
              <div className="cal-grid">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <span key={`h${i}`} className="cal-dow">{d}</span>)}
                {APRIL.map((day, i) => <span key={i} className="cal-day" data-target={day === 10 ? "day-10" : undefined} data-on={(day === 10 && Boolean(s.date)) || undefined}>{day ?? ""}</span>)}
              </div>
            </div>
          </div>
          {phone ? null : <Field label="Time" value="7:00 PM" focus={false} target="field-time" />}
        </div>
        <h3 className="ad-section">Opponent</h3>
        <Field label="Opponent name" value={s.opponent} focus={s.focus === "opponent"} target="field-opponent" placeholder="e.g. Portland FC" />
        <h3 className="ad-section">Venue</h3>
        <Field label="Venue name" value={s.venue} focus={s.focus === "venue"} target="field-venue" placeholder="e.g. Delta Park" />
      </div>
    </Dialog>
  );
}

/* ---------- Frames ---------- */

function AdminPageHeader({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <header className="ap-header">
      <div className="ap-heading">
        <div className="ap-breadcrumb">Team admin</div>
        <h1 className="ap-title">{title}</h1>
        <p className="ap-description">{description}</p>
      </div>
      {action ? <div className="ap-actions">{action}</div> : null}
    </header>
  );
}

function Dialog({ open, title, eyebrow, phone, footer, children }: { open: boolean; title: string; eyebrow: string; phone: boolean; footer: ReactNode; children: ReactNode }) {
  return (
    <div className="ed-layer" data-open={open || undefined} aria-hidden="true">
      <div className="ed-backdrop" />
      <div className="ed-popup" data-phone={phone || undefined}>
        <header className="ed-header">
          <div className="ed-titles"><p className="ed-eyebrow">{eyebrow}</p><h2 className="ed-title">{title}</h2></div>
          <span className="ed-close"><AdminIcon name="Close" size={18} /></span>
        </header>
        <section className="ed-panel">{children}</section>
        <footer className="ed-footer">{footer}</footer>
      </div>
    </div>
  );
}

export function AdminWindow(props: Props) {
  const { layout } = props;
  return (
    <div className="aw" data-layout={layout}>
      <div className="aw-bar" aria-hidden="true">
        <span className="aw-dots"><i /><i /><i /></span>
        <span className="aw-url">Rose City FC · Onzio admin</span>
      </div>
      <div className="aw-shell admin-portal">
        {layout === "wide" ? <Sidebar /> : null}
        <div className="aw-main">
          <ShellHeader layout={layout} />
          <div className="aw-screen"><ScheduleScreen {...props} /></div>
        </div>
        <MatchDialog {...props} />
      </div>
    </div>
  );
}

/* ---------- The Rose City site, on a phone ---------- */

export function SiteScreen({ s }: { s: TourState }) {
  return (
    <div className="rs">
      <div className="rs-page">
        <div className="rs-schedule" data-added={s.live || undefined}>
          <div className="rs-sched-top"><img src="/images/rose-city/schedule-phone.webp" width={390} height={1100} alt="" loading="lazy" /></div>
          <div className="rs-sched-card">
            <span className="rs-wipe" />
            <p className="rs-sched-date">April 10, 2027</p>
            <p className="rs-sched-team"><span className="rs-sched-crest">EU</span><b>Example United</b><span className="rs-tag">HOME</span></p>
            <p className="rs-sched-venue">Championship Stadium</p>
            <p className="rs-sched-kick"><span>Kickoff</span>7:00PM PT</p>
          </div>
          <div className="rs-sched-list"><img src="/images/rose-city/schedule-phone.webp" width={390} height={1100} alt="" loading="lazy" /></div>
        </div>
      </div>
    </div>
  );
}
