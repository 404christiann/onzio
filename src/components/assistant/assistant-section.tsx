"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { AssistantAudience, AssistantDictionary } from "@/i18n/assistant";
import s from "./assistant.module.css";

// The chat's code loads only when the section is about to scroll into view.
const AssistantStage = dynamic(() => import("./assistant-stage").then(module => module.AssistantStage), { ssr: false });

/**
 * The "Ask Onzio" section: the heading, and the chat below it. The slot the
 * chat loads into has the chat's exact height, so nothing moves when it arrives.
 */
export function AssistantSection({ dict, locked }: { dict: AssistantDictionary; locked?: AssistantAudience }) {
  const slot = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setNear(true);
    }, { rootMargin: "400px 0px" });
    observer.observe(slot.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="ask-onzio" aria-labelledby="ask-onzio-title">
      <div className={`shell ${s.section}`}>
        <h2 className="section-title" id="ask-onzio-title">{dict.heading}</h2>
        <div className={s.slot} data-locked={locked ? true : undefined} ref={slot}>
          {near ? <AssistantStage dict={dict} locked={locked} /> : null}
        </div>
      </div>
    </section>
  );
}
