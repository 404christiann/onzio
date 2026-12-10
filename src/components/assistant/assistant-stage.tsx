"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import type { AssistantAudience, AssistantDictionary, AssistantQuestion } from "@/i18n/assistant";
import { trackPostHogOnly } from "@/lib/tracking/browser";
import { assistantQuestion } from "@/lib/tracking/posthog-only";
import { Card } from "./cards";
import { AssistantIcon } from "./icons";
import { STAGE, useAssistantChat, type Turn } from "./use-assistant-chat";
import s from "./assistant.module.css";

/** One question and its answer, as far as it has got. */
function TurnView({ turn, q, thinking }: { turn: Turn; q: AssistantQuestion; thinking: string }) {
  const { stage } = turn;
  const words = q.answer.split(" ");
  const step = (index: 0 | 1, shownAt: number, doneAt: number) => stage >= shownAt ? (
    <p className={s.step} data-done={stage >= doneAt || undefined} aria-hidden="true">
      <span className={s.stepMark}><svg className={s.spinner} viewBox="0 0 18 18" width="18" height="18"><circle cx="9" cy="9" r="7" /><circle cx="9" cy="9" r="7" /></svg><i><AssistantIcon name="check" size={12} /></i></span>
      <span className={s.stepLabel}><span className={s.shimmer}>{q.steps[index].doing}</span><span>{q.steps[index].done}</span></span>
    </p>
  ) : null;

  return (
    <div className={s.turn} data-instant={turn.instant || undefined}>
      <div className={s.ask}><p className={s.asker}>{q.asker}</p><p className={s.user}>{q.question}</p></div>
      {stage === STAGE.thinking ? <p className={s.thinking} aria-hidden="true"><span className={s.shimmer}>{thinking}</span></p> : null}
      {stage >= STAGE.step1 ? <div className={s.steps}>{step(0, STAGE.step1, STAGE.step1Done)}{step(1, STAGE.step2, STAGE.step2Done)}</div> : null}
      {stage >= STAGE.reply ? (
        <>
          <p className="sr-only">{q.answer}</p>
          <p className={s.reply} aria-hidden="true" style={{ "--per": `${Math.round(367 / words.length)}ms` } as CSSProperties}>
            {words.map((word, index) => <span key={index}><span className={s.word} style={{ "--i": index } as CSSProperties}>{word}</span>{" "}</span>)}
          </p>
        </>
      ) : null}
      {stage >= STAGE.card ? <Card card={q.card} /> : null}
      {stage >= STAGE.actions ? (
        <p className={s.actions} aria-hidden="true"><AssistantIcon name="copy" size={18} /><AssistantIcon name="thumbUp" size={18} /><AssistantIcon name="thumbDown" size={18} /><AssistantIcon name="refresh" size={18} /></p>
      ) : null}
    </div>
  );
}

/**
 * The Ask Onzio chat, styled after the Onzio Assistant panel in the League
 * Sites reel: the mascot and greeting over a centered composer, which docks to
 * the bottom on the first message while the mascot flies to the header.
 * `locked` fixes the audience (the Teams and Leagues pages); without it the
 * Teams | Leagues switch shows (the homepage).
 */
export function AssistantStage({ dict, locked }: { dict: AssistantDictionary; locked?: AssistantAudience }) {
  const { audience, setAudience, turns, draft, started, mascot, ask, reset, rootRef } = useAssistantChat(
    locked ?? "team",
    (which, id) => dict.scripts[which].questions.find(q => q.id === id)?.question ?? "",
    which => dict.scripts[which].questions[0].id,
  );
  const script = dict.scripts[audience];
  const log = useRef<HTMLDivElement>(null);

  // The thread follows its newest content inside its own box. The page never scrolls.
  useEffect(() => {
    const box = log.current;
    if (!box) return;
    box.scrollTo({ top: box.scrollHeight, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [turns]);

  return (
    <div className={s.stage} ref={rootRef}>
      {locked ? null : (
        <div className={s.switch} role="group" aria-label={dict.switchLabel}>
          {(["team", "league"] as const).map(option => (
            <button type="button" key={option} aria-pressed={audience === option} onClick={() => setAudience(option)}>{dict.audiences[option]}</button>
          ))}
        </div>
      )}

      <div className={s.panel} data-started={started || undefined}>
        <div className={s.header}>
          <p className={s.title}><b>{dict.title}</b><AssistantIcon name="caretDown" size={20} /></p>
          <button type="button" className={s.startOver} onClick={reset} disabled={!started && !draft}><AssistantIcon name="refresh" size={20} /><span>{dict.startOver}</span></button>
        </div>

        <div className={s.mascot} data-mode={mascot} aria-hidden="true">
          <span className={s.mascotBody}>
            <Image src="/images/assistant/mascot.png" alt="" width={120} height={120} />
            <Image className={s.happy} src="/images/assistant/mascot-happy.png" alt="" width={120} height={120} loading="lazy" />
          </span>
          <span className={s.badge}><AssistantIcon name="check" size={12} /></span>
        </div>
        <p className={s.greeting} aria-hidden={started || undefined}>{dict.greeting}</p>

        <div className={s.thread} ref={log} role="log" aria-live="polite" aria-label={`${dict.title}, ${script.name}`} tabIndex={0}>
          {turns.map(turn => {
            const q = script.questions.find(question => question.id === turn.questionId);
            return q ? <TurnView key={turn.key} turn={turn} q={q} thinking={dict.thinking} /> : null;
          })}
        </div>

        <div className={s.footer}>
          <div className={s.composer} aria-hidden="true">
            <span className={s.round}><AssistantIcon name="plus" size={22} /></span>
            <span className={s.input}>{draft ? <span className={s.draft}>{draft}</span> : <span className={s.placeholder}>{dict.placeholder}</span>}</span>
            <span className={s.round}><AssistantIcon name="mic" size={21} /></span>
            <span className={`${s.round} ${s.send}`} data-on={draft ? true : undefined}><AssistantIcon name="arrowUp" size={18} /></span>
          </div>
          <div className={s.chips} role="group" aria-label={dict.chipsLabel}>
            {script.questions.map(q => (
              <button type="button" className={s.chip} key={q.id} onClick={() => { trackPostHogOnly(assistantQuestion(audience, q.id)); ask(q.id); }}>
                {q.question}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
