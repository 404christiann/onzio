"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { AssistantAudience } from "@/i18n/assistant";

/**
 * How far an answer has got. Each stage keeps everything before it on screen:
 * the question bubble, "Thinking", the two step lines (shown, then checked off),
 * the reply streaming in, the card, and the row of message actions.
 */
export const STAGE = { sent: 0, thinking: 1, step1: 2, step2: 3, step1Done: 4, step2Done: 5, reply: 6, card: 7, actions: 8 } as const;

export type Turn = { key: number; questionId: string; stage: number; instant: boolean };
export type MascotMode = "idle" | "working" | "success";

// The League Sites reel's beat 5, in milliseconds after the message is sent.
const AFTER_SEND: Array<[number, number]> = [
  [250, STAGE.thinking], [417, STAGE.step1], [583, STAGE.step2], [650, STAGE.step1Done], [817, STAGE.step2Done], [850, STAGE.reply], [1250, STAGE.card], [1383, STAGE.actions],
];
const CARD_AT = 1250;
const SUCCESS_MS = 1500;
const TYPE_MS = 40;

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The scripted chat. A question is typed into the composer (autoplay) or
 * dropped into it (a chip), sent, and answered on the reel's timing. Asking
 * again mid-answer finishes the current answer at once. With reduced motion
 * nothing plays by itself and every answer appears whole.
 */
export function useAssistantChat(initial: AssistantAudience, questionText: (audience: AssistantAudience, questionId: string) => string, firstQuestionId: (audience: AssistantAudience) => string) {
  const [audience, setAudienceState] = useState(initial);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [started, setStarted] = useState(false);
  const [mascot, setMascot] = useState<MascotMode>("idle");
  const timers = useRef<number[]>([]);
  const nextKey = useRef(0);
  const current = useRef(initial);
  // A question that is in the composer but not sent yet.
  const pending = useRef<{ key: number; questionId: string } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const later = (ms: number, run: () => void) => { timers.current.push(window.setTimeout(run, ms)); };
  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const ask = useCallback((questionId: string, typed = false) => {
    clearTimers();
    const key = nextKey.current++;
    // Whatever was in flight is finished at once: an answer still playing, and a question typed but not sent.
    const unsent = pending.current;
    pending.current = null;
    const settle = (previous: Turn[]) => [
      ...previous.map(turn => (turn.stage === STAGE.actions ? turn : { ...turn, stage: STAGE.actions, instant: true })),
      ...(unsent ? [{ ...unsent, stage: STAGE.actions, instant: true }] : []),
    ];
    setMascot("idle");

    if (reducedMotion()) {
      setDraft("");
      setStarted(true);
      pending.current = null;
      setTurns(previous => [...settle(previous), { key, questionId, stage: STAGE.actions, instant: true }]);
      return;
    }

    setTurns(settle);
    pending.current = { key, questionId };
    const send = () => {
      pending.current = null;
      setDraft("");
      setStarted(true);
      setTurns(previous => [...previous, { key, questionId, stage: STAGE.sent, instant: false }]);
      for (const [ms, stage] of AFTER_SEND) later(ms, () => setTurns(previous => previous.map(turn => (turn.key === key ? { ...turn, stage } : turn))));
      later(400, () => setMascot("working"));
      later(CARD_AT, () => setMascot("success"));
      later(CARD_AT + SUCCESS_MS, () => setMascot("idle"));
    };

    const text = questionText(current.current, questionId);
    if (!typed) {
      setDraft(text);
      later(140, send);
      return;
    }
    for (let i = 1; i <= text.length; i++) later(i * TYPE_MS, () => setDraft(text.slice(0, i)));
    later(text.length * TYPE_MS + 240, send);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- questionText reads the script, which never changes
  }, []);

  const reset = useCallback(() => {
    clearTimers();
    pending.current = null;
    setTurns([]);
    setDraft("");
    setStarted(false);
    setMascot("idle");
  }, []);

  const setAudience = useCallback((next: AssistantAudience) => {
    current.current = next;
    reset();
    setAudienceState(next);
  }, [reset]);

  // The first question plays once, the first time half of the stage is on
  // screen, unless the visitor has already asked something.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      observer.disconnect();
      if (nextKey.current === 0) ask(firstQuestionId(current.current), true);
    }, { threshold: 0.5 });
    observer.observe(root);
    return () => { observer.disconnect(); clearTimers(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- set up once
  }, []);

  return { audience, setAudience, turns, draft, started, mascot, ask, reset, rootRef };
}
