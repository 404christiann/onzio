"use client";

// PROTOTYPE, not for main. Four ways to display the "Ask Onzio" stage on the
// homepage, switched with ?variant=A..D, the arrow keys or the bar at the
// bottom. The chat itself (script, cards, timing) is the same in all four.
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { AssistantAudience, AssistantDictionary } from "@/i18n/assistant/types";
import { Card } from "./cards";
import { useAssistantChat, type Turn } from "./use-assistant-chat";
import s from "./assistant.module.css";

const VARIANTS = [
  { key: "A", name: "Centered chat window" },
  { key: "B", name: "Questions left, chat right" },
  { key: "C", name: "Chat on a phone" },
  { key: "D", name: "No window, mascot first" },
] as const;
type Key = (typeof VARIANTS)[number]["key"];

function Mascot({ size }: { size: number }) {
  return <Image className={s.mascot} src="/images/assistant/mascot.png" alt="" width={size} height={size} />;
}

/** The thread: an aria-live log that scrolls inside its own box, never the page. */
function Thread({ dict, audience, turns, className }: { dict: AssistantDictionary; audience: AssistantAudience; turns: Turn[]; className?: string }) {
  const log = useRef<HTMLDivElement>(null);
  const questions = dict.scripts[audience].questions;
  useEffect(() => {
    const box = log.current;
    if (!box) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ top: box.scrollHeight, behavior: smooth ? "smooth" : "auto" });
  }, [turns]);
  return (
    <div className={`${s.thread} ${className ?? ""}`} ref={log} role="log" aria-live="polite" aria-label={dict.title} tabIndex={0}>
      {turns.length === 0 ? <p className={s.empty}>{dict.empty}</p> : null}
      {turns.map(turn => {
        const q = questions.find(question => question.id === turn.questionId);
        if (!q) return null;
        return (
          <div className={s.turn} key={turn.key}>
            <p className={s.user}>{q.question}</p>
            {turn.answered ? (
              <div className={s.answer}>
                <p>{q.answer}</p>
                <Card card={q.card} />
              </div>
            ) : (
              <p className={s.typing}><span className="sr-only">{dict.typing}</span><i /><i /><i /></p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ChatHeader({ dict, name }: { dict: AssistantDictionary; name: string }) {
  return (
    <div className={s.chatHeader}>
      <Mascot size={40} />
      <p><b>{dict.title}</b><span>{name}</span></p>
    </div>
  );
}

export function AssistantPrototype({ dict }: { dict: AssistantDictionary }) {
  const [variant, setVariant] = useState<Key>("A");
  const { audience: current, setAudience, turns, ask, reset, stageRef } = useAssistantChat("team", audience => dict.scripts[audience].questions[0].id);
  const script = dict.scripts[current];

  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get("variant")?.toUpperCase();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- prototype: the URL is only known in the browser
    if (VARIANTS.some(v => v.key === fromUrl)) setVariant(fromUrl as Key);
  }, []);
  const step = (by: number) => setVariant(now => {
    const next = VARIANTS[(VARIANTS.findIndex(v => v.key === now) + by + VARIANTS.length) % VARIANTS.length].key;
    const url = new URL(location.href);
    url.searchParams.set("variant", next);
    history.replaceState(null, "", url);
    return next;
  });
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest("input, textarea, [contenteditable], [role=log]")) return;
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const heading = <h2 className="section-title" id="assistant-title">{dict.heading}</h2>;
  const audienceSwitch = (
    <div className={s.switch} role="group" aria-label={dict.switchLabel}>
      {(["team", "league"] as const).map(audience => (
        <button type="button" key={audience} aria-pressed={current === audience} onClick={() => setAudience(audience)}>{dict.audiences[audience]}</button>
      ))}
    </div>
  );
  const chips = (layout: "wrap" | "list") => (
    <div className={layout === "list" ? s.questionList : s.chips} role="group" aria-label={dict.chipsLabel}>
      {script.questions.map(q => (
        <button type="button" className={s.chip} key={q.id} onClick={() => ask(q.id)}><span>{q.asker}</span>{q.question}</button>
      ))}
    </div>
  );
  const startOver = <button type="button" className={s.startOver} onClick={reset} disabled={turns.length === 0}>{dict.startOver}</button>;
  const thread = (className?: string) => <Thread dict={dict} audience={current} turns={turns} className={className} />;

  let body: ReactNode;
  if (variant === "A") {
    body = (
      <div className={`shell ${s.a}`}>
        {heading}
        {audienceSwitch}
        <div className={s.window}>
          <ChatHeader dict={dict} name={script.name} />
          {thread()}
        </div>
        {chips("wrap")}
        {startOver}
      </div>
    );
  } else if (variant === "B") {
    body = (
      <div className={`shell ${s.b}`}>
        <div className={s.bSide}>
          {heading}
          {audienceSwitch}
          {chips("list")}
          {startOver}
        </div>
        <div className={s.window}>
          <ChatHeader dict={dict} name={script.name} />
          {thread()}
        </div>
      </div>
    );
  } else if (variant === "C") {
    body = (
      <div className={`shell ${s.c}`}>
        <div className={s.bSide}>
          {heading}
          {audienceSwitch}
          {chips("list")}
          {startOver}
        </div>
        <div className={s.phone}>
          <div className={s.phoneScreen}>
            <ChatHeader dict={dict} name={script.name} />
            {thread()}
          </div>
        </div>
      </div>
    );
  } else {
    body = (
      <div className={`shell ${s.d}`}>
        <Mascot size={88} />
        {heading}
        {audienceSwitch}
        {chips("wrap")}
        {thread(s.dThread)}
        {startOver}
      </div>
    );
  }

  return (
    <section className="section" aria-labelledby="assistant-title" ref={stageRef}>
      {body}
      <div className={s.switcher} role="group" aria-label="Prototype variants">
        <button type="button" onClick={() => step(-1)} aria-label="Previous variant">←</button>
        <span>{variant} · {VARIANTS.find(v => v.key === variant)!.name}</span>
        <button type="button" onClick={() => step(1)} aria-label="Next variant">→</button>
      </div>
    </section>
  );
}
