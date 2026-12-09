"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { CostsPicture, RegistrationPicture, WebsitePicture } from "@/components/stageshow/section-demos";
import type { Dictionary } from "@/i18n";
import styles from "./faq.module.css";

type FaqDict = Dictionary["faq"];

// `indices` point into the dictionary's FAQ items.
const topics = [
  { id: "costs", icon: "cash", indices: [0, 1, 3] },
  { id: "website", icon: "desktop", indices: [2, 5] },
  { id: "registrations", icon: "clipboard-text", indices: [4, 6] },
] as const;

const pictures = { costs: CostsPicture, website: WebsitePicture, registrations: RegistrationPicture };

export function Faq({ dict }: { dict: FaqDict }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedTopic = topics[selectedIndex];
  const Picture = pictures[selectedTopic.id];

  return (
    <section className={styles.section} id="faq" aria-labelledby="faq-title">
      <div className={styles.inner}>
        <div className={styles.sidebar}>
          <h2 id="faq-title">{dict.title}</h2>
          <p>{dict.intro}</p>
          <div className={styles.topics} role="group" aria-label={dict.topicsLabel}>
            {topics.map((topic, index) => (
              <button
                key={topic.id}
                type="button"
                aria-pressed={index === selectedIndex}
                aria-controls="faq-topic-questions"
                onClick={() => setSelectedIndex(index)}
              >
                <span
                  className={styles.icon}
                  aria-hidden="true"
                  style={{ "--faq-icon": `url('/icons/faq/${topic.icon}.svg')` } as CSSProperties}
                />
                {dict.topics[topic.id].label}
              </button>
            ))}
          </div>
          <Picture key={selectedTopic.id} label={dict.pictures[selectedTopic.id]} />
        </div>
        <div className={styles.content} id="faq-topic-questions" key={selectedTopic.id}>
          <h3>{dict.topics[selectedTopic.id].title}</h3>
          <Accordion items={dict.items} indices={selectedTopic.indices} />
          <p className={styles.hint}>{dict.hint}</p>
        </div>
      </div>
    </section>
  );
}

/**
 * One question open at a time. The list flows in once it is in view (and again
 * on each topic, since a topic mounts a fresh list): pills arrive from
 * alternating sides, blurred, and settle. Opening grows the pill, fades the
 * answer in and turns the + into an x.
 */
function Accordion({ items, indices }: { items: FaqDict["items"]; indices: readonly number[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const [entered, setEntered] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();

  useEffect(() => {
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      // A frame after mount, so the starting positions paint before they move.
      frame = requestAnimationFrame(() => setEntered(true));
      observer.disconnect();
    }, { threshold: 0.2 });
    observer.observe(list.current!);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <ul className={styles.list} ref={list} data-in={entered || undefined}>
      {indices.map((itemIndex, i) => {
        const item = items[itemIndex];
        const isOpen = open === i;
        return (
          <li key={item.question} className={styles.item} data-open={isOpen || undefined} style={{ "--i": i } as CSSProperties}>
            <h4 className={styles.heading}>
              <button
                type="button"
                id={`${id}-q${i}`}
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.question}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h4>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} className={styles.panel} inert={!isOpen}>
              <div className={styles.panelInner}><p>{item.answer}</p></div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
