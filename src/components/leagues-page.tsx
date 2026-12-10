import { AssistantSection } from "@/components/assistant/assistant-section";
import { BookCallButton } from "@/components/booking/book-call-button";
import { ContactSection } from "@/components/contact-section";
import { LeagueSection } from "@/components/leagues/league-section";
import { SitePage } from "@/components/site-page";
import { getDictionary, type Locale } from "@/i18n";
import { getAssistantDictionary } from "@/i18n/assistant";
import styles from "./leagues-page.module.css";

/**
 * The Leagues page, the landing page for the League Sites reel. Six sections in
 * the reel's order, one reel clip frame each (placeholders until the clips are
 * exported), then the contact form for visitors who would rather write. Every
 * call to action is "Book a call"; the page has its own form, so the call falls
 * back to #contact here.
 * The league hub is the first feature section: its first 40% in view is the
 * page's ViewContent ("leagues_features").
 */
export function LeaguesPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = dict.leagues;
  const placeholder = dict.reelSlot.placeholder;

  return (
    <SitePage locale={locale} path="/leagues" contactHref="#contact">
      <LeagueSection
        id="hook"
        tone="white"
        level={1}
        size="display"
        headline={copy.hook.headline}
        body={copy.hook.body}
        action={<BookCallButton className="button button-primary" label={copy.hook.cta} fallbackHref="#contact" />}
        slot="hook"
        slotLabel={copy.hook.name}
        slotPlaceholder={placeholder}
        orientation="landscape"
      />
      <AssistantSection dict={getAssistantDictionary(locale)} locked="league" />
      <LeagueSection
        id="league-hub"
        tone="muted"
        flip
        eyebrow={copy.hub.name}
        headline={copy.hub.headline}
        body={copy.hub.body}
        slot="league-hub"
        slotLabel={copy.hub.name}
        slotPlaceholder={placeholder}
        orientation="landscape"
        viewContent="leagues_features"
      />
      <LeagueSection
        id="setup"
        tone="white"
        eyebrow={copy.setup.name}
        headline={copy.setup.headline}
        body={copy.setup.body}
        slot="setup"
        slotLabel={copy.setup.name}
        slotPlaceholder={placeholder}
        orientation="portrait"
      />
      <LeagueSection
        id="announcements"
        tone="muted"
        flip
        eyebrow={copy.announcements.name}
        headline={copy.announcements.headline}
        body={copy.announcements.body}
        slot="announcements"
        slotLabel={copy.announcements.name}
        slotPlaceholder={placeholder}
        orientation="landscape"
      />
      <LeagueSection
        id="assistant"
        tone="white"
        eyebrow={copy.assistant.name}
        headline={copy.assistant.headline}
        body={copy.assistant.body}
        extra={<p className={styles.example}>{copy.assistant.example}</p>}
        slot="assistant"
        slotLabel={copy.assistant.name}
        slotPlaceholder={placeholder}
        orientation="portrait"
      />
      <LeagueSection
        id="close"
        tone="muted"
        flip
        size="display"
        headline={copy.close.headline}
        body={copy.close.body}
        action={<BookCallButton className={styles.closeLink} label={copy.close.cta} fallbackHref="#contact" />}
        slot="end-card"
        slotLabel={copy.close.name}
        slotPlaceholder={placeholder}
        orientation="landscape"
      />

      <ContactSection locale={locale} title={copy.contact.title} intro={copy.contact.intro} defaultInterest="league-portal" />
    </SitePage>
  );
}
