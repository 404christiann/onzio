"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { AssistantAudience } from "@/i18n/assistant/types";

export type Turn = { key: number; questionId: string; answered: boolean };

const TYPING_MS = 600;
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The scripted chat: which questions were asked, in order, and whether the
 * newest one is still being "written". Asking while an answer is pending
 * finishes that answer at once. With reduced motion there is no writing delay
 * and no autoplay.
 */
export function useAssistantChat(initial: AssistantAudience, firstQuestionId: (audience: AssistantAudience) => string) {
  const [audience, setAudienceState] = useState(initial);
  const [turns, setTurns] = useState<Turn[]>([]);
  const timer = useRef<number | undefined>(undefined);
  const nextKey = useRef(0);
  const current = useRef(initial);
  const stageRef = useRef<HTMLElement>(null);

  const ask = useCallback((questionId: string) => {
    clearTimeout(timer.current);
    const instant = reducedMotion();
    const key = nextKey.current++;
    setTurns(previous => [...previous.map(turn => (turn.answered ? turn : { ...turn, answered: true })), { key, questionId, answered: instant }]);
    if (!instant) timer.current = window.setTimeout(() => setTurns(previous => previous.map(turn => (turn.key === key ? { ...turn, answered: true } : turn))), TYPING_MS);
  }, []);

  const reset = useCallback(() => {
    clearTimeout(timer.current);
    setTurns([]);
  }, []);

  const setAudience = useCallback((next: AssistantAudience) => {
    clearTimeout(timer.current);
    current.current = next;
    setTurns([]);
    setAudienceState(next);
  }, []);

  // The first question plays once, the first time most of the stage is on
  // screen, unless the visitor has already asked something.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      observer.disconnect();
      if (nextKey.current === 0) ask(firstQuestionId(current.current));
    }, { threshold: 0.5 });
    observer.observe(stage);
    return () => { observer.disconnect(); clearTimeout(timer.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- set up once
  }, []);

  return { audience, setAudience, turns, ask, reset, stageRef };
}
