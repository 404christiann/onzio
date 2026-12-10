"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { AssistantCard, AssistantTeam } from "@/i18n/assistant";
import { AssistantIcon } from "./icons";
import s from "./assistant.module.css";

/** The team's logo, or a colored disc with its initials when it has none or the file fails to load. */
function Crest({ team }: { team: AssistantTeam }) {
  const [failed, setFailed] = useState(false);
  if (team.logo && !failed) return <Image className={s.crestLogo} src={team.logo} alt="" width={24} height={24} unoptimized onError={() => setFailed(true)} />;
  return <span className={s.crest} style={{ background: team.color }} aria-hidden="true">{team.mark}</span>;
}

/**
 * The reel's change card: what Onzio is ready to change, each line from its old
 * value to its new one, then Cancel and Apply. The buttons only change the card
 * itself: nothing is sent anywhere. Apply holds both of its labels at once, so
 * turning into "Applied" is a fade and the button never changes width.
 */
export function ChangeCard({ card, cancel }: { card: AssistantCard; cancel: string }) {
  const [applied, setApplied] = useState(false);
  return (
    <div className={s.card}>
      <div className={s.cardHead}>
        <p className={s.cardTitle}>{card.title}</p>
        <p className={s.cardSub}>{card.sub}</p>
      </div>
      <ul className={s.changes}>
        {card.rows.map((row, index) => (
          <li className={s.change} key={`${row.title}${row.detail}`} style={{ "--i": index } as CSSProperties}>
            <span className={s.tile}>{row.team ? <Crest team={row.team} /> : <AssistantIcon name={row.icon ?? "website"} size={18} />}</span>
            <span className={s.changeText}><b>{row.title}</b><span>{row.detail}</span></span>
            <span className={s.changeValue}>
              {row.before ? <del>{row.before}</del> : null}
              <span className={s.becomes}>{row.before ? <AssistantIcon name="arrowRight" size={16} /> : null}<ins>{row.after}</ins></span>
            </span>
          </li>
        ))}
      </ul>
      <div className={s.cardFoot}>
        <button type="button" className={s.cancel} onClick={() => setApplied(false)}>{cancel}</button>
        <button type="button" className={s.apply} data-done={applied || undefined} onClick={() => setApplied(true)}>
          <span className={s.face} aria-hidden={applied || undefined}>{card.apply}</span>
          <span className={s.face} data-face="done" aria-hidden={!applied || undefined}><AssistantIcon name="check" size={16} />{card.applied}</span>
        </button>
      </div>
    </div>
  );
}
