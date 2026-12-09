"use client";

import Image from "next/image";
import { BookCallButton } from "@/components/booking/book-call-button";
import { CentralIcon } from "@/components/icons/central/icon";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { homeHref, homeSectionHref, localePath, type Dictionary, type Locale, type SitePath } from "@/i18n";
import { languageSwitch } from "@/lib/tracking/posthog-only";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

// Teams and Leagues are pages; Pricing and FAQ are sections of the homepage.
// Every link to another page is a plain <a> (not next/link) so the destination
// does a full load and fires its own PageView.
const links = [
  { key: "teams", page: "/teams" },
  { key: "leagues", page: "/leagues" },
  { key: "pricing", section: "pricing" },
  { key: "faq", section: "faq" },
] as const satisfies ReadonlyArray<{ key: keyof Dictionary["header"]["links"]; page?: SitePath; section?: string }>;

type NavLink = (typeof links)[number];

const sectionIds: string[] = links.flatMap((link) => ("section" in link ? [link.section] : []));

export function SiteHeader({ dict, locale, path, switchHref, switchLabel, switchLang, contactHref }: {
  dict: Dictionary["header"];
  locale: Locale;
  /** The page being rendered. It decides which link is current. */
  path: SitePath;
  switchHref: string;
  switchLabel: string;
  switchLang: Locale;
  /** Where "Book a call" goes when the cal.com modal is unavailable. */
  contactHref: string;
}) {
  // Only the homepage has sections to follow; elsewhere the current page decides.
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const pendingSection = useRef<string | null>(null);
  const pendingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHome = path === "/";

  const isCurrentPage = (link: NavLink) => "page" in link && link.page === path;
  const isCurrentSection = (link: NavLink) => isHome && "section" in link && link.section === activeSection;
  const activeIndex = links.findIndex((link) => isCurrentPage(link) || isCurrentSection(link));
  const currentOf = (link: NavLink): "page" | "location" | undefined =>
    isCurrentPage(link) ? "page" : isCurrentSection(link) ? "location" : undefined;
  const hrefOf = (link: NavLink) => ("page" in link ? localePath(locale, link.page) : homeSectionHref(locale, path, link.section));

  const closeMenu = useCallback(() => {
    if (mobileMenuRef.current?.matches(":popover-open")) mobileMenuRef.current.hidePopover();
  }, []);

  const selectSection = useCallback((id: string) => {
    closeMenu();
    pendingSection.current = id;
    setActiveSection(id);
    if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
    // Keep the clicked destination selected while native anchor scrolling runs.
    pendingTimeout.current = setTimeout(() => {
      pendingSection.current = null;
      pendingTimeout.current = null;
    }, 1500);
  }, [closeMenu]);

  useEffect(() => {
    if (!isHome) return;
    const sections = sectionIds
      .map((id) => ({ id, element: document.getElementById(id) }))
      .filter((section) => section.element !== null);
    let frame = 0;

    const updateActive = () => {
      frame = 0;
      if (pendingSection.current) return;
      const readingLine = (headerRef.current?.getBoundingClientRect().bottom ?? 88) + 120;
      // A section is current while the reading line is inside it, so the
      // indicator hides above Pricing and below FAQ (the contact form).
      let current: string | null = null;
      for (const section of sections) {
        const rect = section.element!.getBoundingClientRect();
        if (rect.top <= readingLine && rect.bottom > readingLine) current = section.id;
      }
      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateActive);
    };
    const releasePending = () => {
      pendingSection.current = null;
      if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
      pendingTimeout.current = null;
      scheduleUpdate();
    };
    const followHash = () => {
      const id = window.location.hash.slice(1);
      if (sectionIds.includes(id)) selectSection(id);
    };

    updateActive();
    followHash();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", followHash);
    window.addEventListener("scrollend", releasePending);
    window.addEventListener("wheel", releasePending, { passive: true });
    window.addEventListener("touchstart", releasePending, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", followHash);
      window.removeEventListener("scrollend", releasePending);
      window.removeEventListener("wheel", releasePending);
      window.removeEventListener("touchstart", releasePending);
    };
  }, [isHome, selectSection]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 821px)");
    const closeOnDesktop = () => {
      if (desktop.matches) closeMenu();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [closeMenu]);

  const navLinkProps = (link: NavLink) => ({
    href: hrefOf(link),
    "aria-current": currentOf(link),
    onClick: isHome && "section" in link ? () => selectSection(link.section) : undefined,
  });

  return (
    <header className="site-header" ref={headerRef}>
      <nav className="shell nav" aria-label={dict.primaryNavLabel}>
        <a className="wordmark" href={homeHref(locale, path)} aria-label={dict.homeLabel}>
          <Image className="wordmark-image" src="/onzio-logo.png" alt="" width={500} height={500} loading="eager" unoptimized />
        </a>

        <div
          className="nav-pill-links"
          style={{ "--active-index": Math.max(activeIndex, 0), "--nav-link-count": links.length } as CSSProperties}
        >
          <span className={`nav-pill-indicator${activeIndex < 0 ? " is-hidden" : ""}`} aria-hidden="true" />
          {links.map((link) => (
            <a key={link.key} {...navLinkProps(link)}>{dict.links[link.key]}</a>
          ))}
        </div>

        <div className="nav-actions">
          <TrackedLink className="lang-switch" href={switchHref} hrefLang={switchLang} lang={switchLang} event={languageSwitch(locale, switchLang)}>{switchLabel}</TrackedLink>
          <BookCallButton className="button button-primary button-small" label={dict.bookCall} fallbackHref={contactHref} />
          <button
            className="nav-toggle"
            type="button"
            popoverTarget="mobile-navigation"
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? dict.closeNavLabel : dict.openNavLabel}
          >
            <CentralIcon name={isMenuOpen ? "close" : "menu"} width={22} height={22} />
          </button>
        </div>
      </nav>
      <div
        className="nav-mobile-menu"
        id="mobile-navigation"
        ref={mobileMenuRef}
        popover="auto"
        onToggle={(event) => setIsMenuOpen(event.currentTarget.matches(":popover-open"))}
      >
        <nav aria-label={dict.mobileNavLabel}>
          {links.map((link) => (
            <a key={link.key} {...navLinkProps(link)}>{dict.links[link.key]}</a>
          ))}
          <TrackedLink href={switchHref} hrefLang={switchLang} lang={switchLang} event={languageSwitch(locale, switchLang)}>{switchLabel}</TrackedLink>
          <BookCallButton className="button button-primary" label={dict.bookCall} fallbackHref={contactHref} onClick={closeMenu} />
        </nav>
      </div>
    </header>
  );
}
