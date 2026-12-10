"use client";

// PROTOTYPE, not for main. Four ways to show the /teams hero with the Rose City
// homepage video playing, on the real /teams route, switched with ?variant=A..D
// (or the arrow keys, or the bar at the bottom). The clips in
// public/video/prototype are cut from a phone recording of the Rose City site.
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import page from "./teams-page.module.css";
import p from "./teams-hero-prototype.module.css";

const VARIANTS = [
  { key: "A", name: "Window and phone, both playing" },
  { key: "B", name: "Video behind the headline" },
  { key: "C", name: "Centered, one wide window" },
  { key: "D", name: "One large phone" },
] as const;
type Key = (typeof VARIANTS)[number]["key"];

type Props = {
  title: string;
  copy: string;
  note: string;
  desktopAlt: string;
  phoneAlt: string;
  /** The Book a call button. */
  action: ReactNode;
  /** "Rose City FC · UPSL Premier SoCal North · Pasadena." and its link. */
  caption: ReactNode;
};

/** A muted loop. It stays on its poster when the visitor asks for reduced motion. */
function Clip({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pause();
  }, []);
  return <video ref={ref} className={className} src={src} poster={poster} aria-label={label} autoPlay muted loop playsInline preload="metadata" />;
}

/** Rose City's homepage in a browser window: the real header from the capture, the hero video playing under it. */
function LiveWindow({ alt, sizes }: { alt: string; sizes: string }) {
  return (
    <div className={p.window}>
      <div className={p.bar} aria-hidden="true">
        <span className={p.dots}><i /><i /><i /></span>
        <span className={p.url}>rosecityfutbolclub.com</span>
      </div>
      <div className={p.site}>
        <Image className={p.still} src="/images/rose-city/home-desktop-top.webp" alt={alt} width={1280} height={715} sizes={sizes} loading="eager" fetchPriority="high" />
        <Clip className={p.siteClip} src="/video/prototype/rose-city-hero.mp4" poster="/video/prototype/rose-city-hero.jpg" label={alt} />
        <span className={p.shop} aria-hidden="true">SHOP</span>
        <span className={p.meet} aria-hidden="true">MEET THE TEAM</span>
      </div>
    </div>
  );
}

/** The same homepage on a phone: the recording itself, status bar and all. */
function LivePhone({ alt, className }: { alt: string; className?: string }) {
  return (
    <div className={`${p.phone} ${className ?? ""}`}>
      <Clip className={p.phoneClip} src="/video/prototype/rose-city-phone.mp4" poster="/video/prototype/rose-city-phone.jpg" label={alt} />
    </div>
  );
}

export function TeamsHeroPrototype({ title, copy, note, desktopAlt, phoneAlt, action, caption }: Props) {
  const [variant, setVariant] = useState<Key>("A");

  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get("variant")?.toUpperCase();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- prototype: the URL is only known in the browser
    if (VARIANTS.some(v => v.key === fromUrl)) setVariant(fromUrl as Key);
  }, []);

  const step = (by: number) => setVariant(current => {
    const next = VARIANTS[(VARIANTS.findIndex(v => v.key === current) + by + VARIANTS.length) % VARIANTS.length].key;
    const url = new URL(location.href);
    url.searchParams.set("variant", next);
    history.replaceState(null, "", url);
    return next;
  });

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest("input, textarea, [contenteditable]")) return;
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const text = (
    <>
      <h1 className={page.heroTitle} id="teams-hero-title">{title}</h1>
      <p className="section-copy">{copy}</p>
      {action}
      <p className={page.small}>{note}</p>
    </>
  );

  return (
    <>
      {variant === "A" ? (
        <section className={`section ${p.clip}`} aria-labelledby="teams-hero-title">
          <div className={`shell ${p.a}`}>
            <div className={p.copy}>{text}</div>
            <figure className={p.aFigure}>
              <div className={p.aVisual}>
                <LiveWindow alt={desktopAlt} sizes="(max-width: 820px) 92vw, 760px" />
                <LivePhone alt={phoneAlt} className={p.aPhone} />
              </div>
              <figcaption className={page.small}>{caption}</figcaption>
            </figure>
          </div>
        </section>
      ) : null}

      {variant === "B" ? (
        <section className={p.b} aria-labelledby="teams-hero-title">
          <Clip className={p.bClip} src="/video/prototype/rose-city-hero.mp4" poster="/video/prototype/rose-city-hero.jpg" label={desktopAlt} />
          <div className={`shell ${p.bInner}`}>
            <div className={p.bCopy}>{text}</div>
            <p className={`${page.small} ${p.bCaption}`}>{caption}</p>
          </div>
        </section>
      ) : null}

      {variant === "C" ? (
        <section className={`section ${p.c}`} aria-labelledby="teams-hero-title">
          <div className={`shell ${p.cInner}`}>
            {text}
            <p className={page.small}>{caption}</p>
            <div className={p.cWindow}><LiveWindow alt={desktopAlt} sizes="(max-width: 1100px) 92vw, 1040px" /></div>
          </div>
        </section>
      ) : null}

      {variant === "D" ? (
        <section className={`section ${p.d}`} aria-labelledby="teams-hero-title">
          <div className={`shell ${p.dInner}`}>
            <div className={p.copy}>
              {text}
              <p className={page.small}>{caption}</p>
            </div>
            <div className={p.dStage}><LivePhone alt={phoneAlt} className={p.dPhone} /></div>
          </div>
        </section>
      ) : null}

      <div className={p.switcher} role="group" aria-label="Prototype variants">
        <button type="button" onClick={() => step(-1)} aria-label="Previous variant">←</button>
        <span>{variant} · {VARIANTS.find(v => v.key === variant)!.name}</span>
        <button type="button" onClick={() => step(1)} aria-label="Next variant">→</button>
      </div>
    </>
  );
}
