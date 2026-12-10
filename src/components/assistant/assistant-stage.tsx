"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import type { AssistantAudience, AssistantDictionary, AssistantQuestion } from "@/i18n/assistant";
import { trackPostHogOnly } from "@/lib/tracking/browser";
import { assistantQuestion } from "@/lib/tracking/posthog-only";
import { ChangeCard } from "./cards";
import { AssistantIcon } from "./icons";
import { MASCOT_MS, STAGE, useAssistantChat, type Turn } from "./use-assistant-chat";
import s from "./assistant.module.css";

const SPRITE = { frames: 80, columns: 10 };

/** One request and its answer, as far as it has got. */
function TurnView({ turn, q, thinking, cancel }: { turn: Turn; q: AssistantQuestion; thinking: string; cancel: string }) {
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
      <p className={s.user}>{q.question}</p>
      {stage === STAGE.thinking ? <p className={s.thinking} aria-hidden="true"><span className={s.shimmer}>{thinking}</span></p> : null}
      {stage >= STAGE.step1 ? <div className={s.steps}>{step(0, STAGE.step1, STAGE.step1Done)}{step(1, STAGE.step2, STAGE.step2Done)}</div> : null}
      {stage >= STAGE.reply ? (
        <>
          <p className="sr-only">{q.answer}</p>
          <p className={s.reply} aria-hidden="true" style={{ "--per": `${Math.round(217 / words.length)}ms` } as CSSProperties}>
            {words.map((word, index) => <span key={index}><span className={s.word} style={{ "--i": index } as CSSProperties}>{word}</span>{" "}</span>)}
          </p>
        </>
      ) : null}
      {stage >= STAGE.card ? <ChangeCard card={q.card} cancel={cancel} /> : null}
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
  const { audience, setAudience, turns, draft, started, mascot, badge, ask, reset, rootRef } = useAssistantChat(
    locked ?? "team",
    (which, id) => dict.scripts[which].questions.find(q => q.id === id)?.question ?? "",
    which => dict.scripts[which].questions[0].id,
  );
  const script = dict.scripts[audience];
  const log = useRef<HTMLDivElement>(null);
  const sprite = useRef<HTMLImageElement>(null);

  // The mascot's performance is 80 frames of the reel, 10 to a row, stepped at 30 a second on transform alone.
  useEffect(() => {
    const strip = sprite.current;
    if (mascot !== "playing" || !strip) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const frame = Math.min(SPRITE.frames - 1, Math.floor(((now - start) / MASCOT_MS) * SPRITE.frames));
      strip.style.transform = `translate(${-(frame % SPRITE.columns) * 10}%, ${-Math.floor(frame / SPRITE.columns) * 12.5}%)`;
      if (frame < SPRITE.frames - 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); strip.style.transform = ""; };
  }, [mascot]);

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

        <div className={s.mascot} data-mode={mascot} data-badge={badge || undefined} aria-hidden="true">
          <Image className={s.rest} src="/images/assistant/mascot.webp" alt="" width={186} height={186} />
          {/* eslint-disable-next-line @next/next/no-img-element -- a sprite sheet stepped by transform; next/image would resize and re-encode it */}
          <span className={s.sprite}><img ref={sprite} src="/images/assistant/mascot-working.webp" alt="" width={640} height={512} loading="lazy" decoding="async" /></span>
          <span className={s.badge}><AssistantIcon name="check" size={11} /></span>
        </div>
        <p className={s.greeting} aria-hidden={started || undefined}><span>{dict.greeting}</span></p>

        <div className={s.thread} ref={log} role="log" aria-live="polite" aria-label={`${dict.title}, ${script.name}`} tabIndex={0}>
          {turns.map(turn => {
            const q = script.questions.find(question => question.id === turn.questionId);
            return q ? <TurnView key={turn.key} turn={turn} q={q} thinking={dict.thinking} cancel={dict.cancel} /> : null;
          })}
        </div>

        <div className={s.footer}>
          <div className={s.composer} aria-hidden="true">
            <span className={s.tool}><AssistantIcon name="plus" size={22} /></span>
            <span className={s.input}>{draft ? <span className={s.draft}>{draft}</span> : <span className={s.placeholder}>{dict.placeholder}</span>}</span>
            <span className={s.tool}><AssistantIcon name="mic" size={21} /></span>
            <span className={`${s.tool} ${s.send}`} data-on={draft ? true : undefined}><AssistantIcon name="arrowUp" size={18} /></span>
          </div>
          <div className={s.chips} role="group" aria-label={dict.chipsLabel}>
            {script.questions.map(q => (
              <button
                type="button" className={s.chip} key={q.id}
                onClick={() => { trackPostHogOnly(assistantQuestion(audience, q.id)); ask(q.id); }}
                // On a phone the chips are one sideways row, and a browser leaves a half-hidden chip where it is when Tab lands on it.
                onFocus={event => { if (event.currentTarget.matches(":focus-visible")) event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" }); }}
              >
                <span>{q.chip}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
