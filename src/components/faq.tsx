import type { Dictionary } from "@/i18n";
import styles from "./faq.module.css";

// Native <details>: every question works without JavaScript.
export function Faq({ dict }: { dict: Dictionary["faq"] }) {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="shell section-narrow">
        <h2 className={`section-title ${styles.title}`} id="faq-title">{dict.title}</h2>
        <div className={styles.list}>
          {dict.items.map((item) => (
            <details className={styles.item} key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
