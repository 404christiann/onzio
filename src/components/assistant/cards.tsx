"use client";

import Image from "next/image";
import { useState } from "react";
import type { AssistantCard, AssistantTeam } from "@/i18n/assistant";
import s from "./assistant.module.css";

/** The team's logo, or a colored disc with its initials when it has none or the file fails to load. */
function Crest({ team }: { team: AssistantTeam }) {
  const [failed, setFailed] = useState(false);
  if (team.logo && !failed) return <Image className={s.crestLogo} src={team.logo} alt="" width={24} height={24} unoptimized onError={() => setFailed(true)} />;
  return <span className={s.crest} style={{ background: team.color }} aria-hidden="true">{team.mark}</span>;
}

/** A button that only changes its own label: nothing is sent anywhere. */
function ActionButton({ label, done }: { label: string; done?: string }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button type="button" className={s.cardButton} data-done={(pressed && done) ? true : undefined} onClick={() => setPressed(true)}>
      {pressed && done ? done : label}
    </button>
  );
}

export function Card({ card }: { card: AssistantCard }) {
  switch (card.kind) {
    case "match":
      return (
        <div className={s.card}>
          <p className={s.cardLabel}>{card.label}</p>
          <p className={s.versus}><Crest team={card.home} /><b>{card.home.name}</b><span>{card.versus}</span><Crest team={card.away} /><b>{card.away.name}</b></p>
          <p className={s.facts}>{card.when}<br />{card.field}</p>
          <div className={s.cardFoot}><span className={s.cardLink}>{card.mapLink}</span></div>
        </div>
      );
    case "result":
      return (
        <div className={s.card}>
          <p className={s.cardLabel}>{card.label}</p>
          <div className={s.score}>
            <p><Crest team={card.home} /><b>{card.home.name}</b><strong>{card.score[0]}</strong></p>
            <p><Crest team={card.away} /><b>{card.away.name}</b><strong>{card.score[1]}</strong></p>
          </div>
          <ul className={s.scorers}>{card.scorers.map(scorer => <li key={scorer}>{scorer}</li>)}</ul>
          <div className={s.cardFoot}><span className={s.cardLink}>{card.recapLink}</span></div>
        </div>
      );
    case "checklist":
      return (
        <div className={s.card}>
          <p className={s.cardTitle}>{card.title}<span>{card.summary}</span></p>
          <ul className={s.rows}>{card.people.map(person => <li key={person.name}><b>{person.name}</b><span>{person.status}</span></li>)}</ul>
          <div className={s.cardFoot}><ActionButton label={card.action} done={card.actionDone} /></div>
        </div>
      );
    case "registration":
      return (
        <div className={s.card}>
          <p className={s.cardTitle}>{card.title}</p>
          <dl className={s.rows}>{card.rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>
          <div className={s.cardFoot}><ActionButton label={card.action} /></div>
        </div>
      );
    case "standings":
      return (
        <div className={s.card}>
          <table className={s.table}>
            <thead><tr><th scope="col">{card.title}</th>{card.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
            <tbody>
              {card.rows.map((row, index) => (
                <tr key={row.team.name}>
                  <th scope="row"><span className={s.rank}>{index + 1}</span><Crest team={row.team} />{row.team.name}</th>
                  <td>{row.played}</td><td>{row.goalDifference}</td><td><b>{row.points}</b></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "bracket":
      return (
        <div className={s.card}>
          <p className={s.cardTitle}>{card.title}<span>{card.when}</span></p>
          <ul className={s.ties}>
            {card.ties.map(tie => (
              <li key={tie.home.name}>
                <p><span className={s.rank}>{tie.homeSeed}</span><Crest team={tie.home} />{tie.home.name}</p>
                <p><span className={s.rank}>{tie.awaySeed}</span><Crest team={tie.away} />{tie.away.name}</p>
              </li>
            ))}
          </ul>
        </div>
      );
    case "playerId":
      return (
        <div className={`${s.card} ${s.idCard}`}>
          <span className={s.photo} role="img" aria-label={card.photoLabel}>
            <svg viewBox="0 0 48 56" width="48" height="56" aria-hidden="true"><circle cx="24" cy="19" r="10" /><path d="M4 56c0-12 9-20 20-20s20 8 20 20z" /></svg>
          </span>
          <div className={s.idBody}>
            <p className={s.idLeague}>{card.league}</p>
            <p className={s.idName}><strong>{card.number}</strong>{card.name}</p>
            <p className={s.idTeam}><Crest team={card.team} />{card.team.name}</p>
            <p className={s.idMeta}><span className={s.ok}>{card.status}</span><span>{card.idLabel} {card.id}</span></p>
          </div>
        </div>
      );
    case "balances":
      return (
        <div className={s.card}>
          <p className={s.cardTitle}>{card.title}</p>
          <ul className={s.rows}>{card.teams.map(entry => <li key={entry.team.name}><b><Crest team={entry.team} />{entry.team.name}</b><span>{entry.status}</span></li>)}</ul>
          <div className={s.cardFoot}><ActionButton label={card.action} done={card.actionDone} /></div>
        </div>
      );
  }
}
