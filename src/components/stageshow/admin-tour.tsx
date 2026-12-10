"use client";

// One stage, one scene: staff add a match in the admin and it appears on the
// team's site. State changes only at beats; every tween is a CSS transition on
// transform or opacity. The tour plays once, when the stage is mostly in view,
// then holds its last frame. It waits while it is off screen or in a hidden
// tab. One button pauses it, resumes it and, at the end, replays it. With
// reduced motion nothing plays: the stage shows the result as a still.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Phone } from "@/stageshow/kit/phone";
import { AdminWindow, SiteScreen, type Layout } from "./admin-screens";
import { BEATS, INITIAL, POSTER, stateAt, type TourState } from "./tour-script";
// The stage's base rules (.ss-stage: its position, top-left scale origin and type baseline).
import "@/stageshow/kit/stage.css";
import "./onzio-look.css";
import "./admin-tour.css";

const SIZE: Record<Layout, { w: number; h: number; phone: number }> = {
  wide: { w: 1120, h: 640, phone: 280 },
  compact: { w: 380, h: 720, phone: 300 },
};
const COMPACT = "(max-width: 680px)";
const REST: Record<Layout, { x: number; y: number }> = { wide: { x: 640, y: 560 }, compact: { x: 300, y: 640 } };

type Cursor = { x: number; y: number; duration: number; presses: number };
type Phase = "idle" | "playing" | "paused" | "ended";

export function AdminTour({ labels }: { labels: { stageLabel: string; play: string; pause: string; replay: string } }) {
  const fitRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout>("wide");
  const [scale, setScale] = useState(0);
  const [ready, setReady] = useState(false);
  const [still, setStill] = useState(false);
  const [s, setS] = useState<TourState>(INITIAL);
  const [cursor, setCursor] = useState<Cursor>({ ...REST.wide, duration: 0, presses: 0 });
  const [phase, setPhaseState] = useState<Phase>("idle");
  const [seeking, setSeeking] = useState(false);

  // Playback lives in refs so timers never read a stale render.
  const env = useRef({ phase: "idle" as Phase, inView: false, hidden: false, still: false });
  const clock = useRef({ elapsed: 0, startedAt: 0, timers: [] as number[] });
  const layoutRef = useRef<Layout>("wide");
  const scaleRef = useRef(1);

  const setPhase = useCallback((next: Phase) => { env.current.phase = next; setPhaseState(next); }, []);

  const place = useCallback((target: string, fx: number, fy: number) => {
    const stage = stageRef.current;
    const el = stage?.querySelector<HTMLElement>(`[data-target="${target}"]`);
    if (!stage || !el) return REST[layoutRef.current];
    const a = stage.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    const k = scaleRef.current || 1;
    return { x: (b.left - a.left) / k + (b.width / k) * fx, y: (b.top - a.top) / k + (b.height / k) * fy };
  }, []);

  /** Starts or stops the beat timers so they match the phase and whether anyone can see the stage. */
  const sync = useCallback(() => {
    const c = clock.current;
    const e = env.current;
    const should = e.phase === "playing" && e.inView && !e.hidden && !e.still;
    const busy = c.timers.length > 0;
    if (!should && busy) {
      c.timers.forEach(clearTimeout);
      c.timers = [];
      c.elapsed += performance.now() - c.startedAt;
    }
    if (!should || busy) return;
    c.startedAt = performance.now();
    for (const { at, action } of BEATS) {
      if (at < c.elapsed) continue;
      c.timers.push(window.setTimeout(() => {
        if (action.kind === "set") setS(prev => ({ ...prev, ...action.patch }));
        else if (action.kind === "move") setCursor(cur => ({ ...cur, ...place(action.target, action.fx, action.fy), duration: action.duration }));
        else if (action.kind === "press") setCursor(cur => ({ ...cur, presses: cur.presses + 1 }));
        else { c.timers = []; setPhase("ended"); }
      }, at - c.elapsed));
    }
  }, [place, setPhase]);

  /** Back to the first frame, timers cleared. */
  const rewind = useCallback((state: TourState) => {
    const c = clock.current;
    c.timers.forEach(clearTimeout);
    c.timers = [];
    c.elapsed = 0;
    setS(state);
    setCursor(cur => ({ ...REST[layoutRef.current], duration: 0, presses: cur.presses }));
  }, []);

  // Layout and scale, measured before paint. The box's height comes from CSS
  // (aspect-ratio per breakpoint), so measuring never moves the page.
  useLayoutEffect(() => {
    const fit = fitRef.current!;
    const media = matchMedia(COMPACT);
    const measure = () => {
      const next: Layout = media.matches ? "compact" : "wide";
      if (next !== layoutRef.current) {
        layoutRef.current = next;
        setLayout(next);
        setCursor(cur => ({ ...REST[next], duration: 0, presses: cur.presses }));
      }
      const k = fit.clientWidth / SIZE[next].w;
      scaleRef.current = k;
      setScale(k);
    };
    measure();
    // Transitions switch on a frame after the first layout is painted.
    let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => setReady(true)); });
    const observer = new ResizeObserver(measure);
    observer.observe(fit);
    media.addEventListener("change", measure);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); media.removeEventListener("change", measure); };
  }, []);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotion = () => {
      env.current.still = motion.matches;
      setStill(motion.matches);
      if (motion.matches) { rewind(POSTER); setPhase("ended"); }
      else sync();
    };
    applyMotion();
    motion.addEventListener("change", applyMotion);

    const observer = new IntersectionObserver(([entry]) => {
      const e = env.current;
      e.inView = entry.intersectionRatio >= 0.25;
      if (entry.intersectionRatio >= 0.6 && e.phase === "idle" && !e.still) setPhase("playing");
      sync();
    }, { threshold: [0, 0.25, 0.6] });
    observer.observe(fitRef.current!);

    // ?tour-test: no autoplay; tests step through beats with window.__tour.seek(ms).
    if (new URLSearchParams(location.search).has("tour-test")) {
      env.current.still = true;
      const frame = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      (window as unknown as { __tour: unknown }).__tour = {
        beats: BEATS.map(({ at, action }) => ({ at, kind: action.kind, target: action.kind === "move" ? action.target : null })),
        async seek(ms: number) {
          setSeeking(true);
          const { state, move } = stateAt(ms);
          setS(state);
          await frame();
          const to = move ? place(move.target, move.fx, move.fy) : REST[layoutRef.current];
          setCursor(cur => ({ ...cur, ...to, duration: 0 }));
          await frame();
        },
      };
    }

    const visibility = () => { env.current.hidden = document.hidden; sync(); };
    document.addEventListener("visibilitychange", visibility);
    const { timers } = clock.current;
    return () => {
      motion.removeEventListener("change", applyMotion);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      timers.forEach(clearTimeout);
    };
  }, [place, rewind, setPhase, sync]);

  const toggle = () => {
    if (phase === "ended") rewind(INITIAL);
    setPhase(phase === "playing" ? "paused" : "playing");
    sync();
  };

  const size = SIZE[layout];
  return (
    <div className="at">
      <div className="at-fit onzio-look" ref={fitRef}>
        <div
          ref={stageRef}
          className="ss-stage at-stage"
          data-layout={layout}
          data-view={s.view}
          data-still={still || undefined}
          data-ready={ready || undefined}
          data-seeking={seeking || undefined}
          role="img"
          aria-label={labels.stageLabel}
          style={{ width: size.w, height: size.h, transform: `scale(${scale || 1})`, visibility: scale ? "visible" : "hidden" }}
        >
          <div className="at-admin" lang="en"><AdminWindow s={s} layout={layout} /></div>
          <div className="at-phone" lang="en">
            <Phone width={size.phone} frame="pro"><SiteScreen s={s} /></Phone>
          </div>
          <TourCursor cursor={cursor} shown={s.cursorShown && (!still || seeking)} />
        </div>
      </div>
      <button type="button" className="button button-secondary at-control" onClick={toggle}>
        {phase === "playing" ? labels.pause : phase === "ended" ? labels.replay : labels.play}
      </button>
    </div>
  );
}

const ARROW = "M9.9292 21.3826C10.2862 22.2551 11.5417 22.1943 11.8126 21.2913L13.8452 14.5157C13.9418 14.1938 14.1937 13.9418 14.5157 13.8453L21.2913 11.8126C22.1943 11.5417 22.2551 10.2862 21.3825 9.92922L4.20705 2.90287C3.38638 2.56714 2.56714 3.38638 2.90287 4.20705L9.9292 21.3826Z";

/** icons.download's cursor-simple. X and Y ease on different curves, so a straight move bows like a hand's. */
function TourCursor({ cursor, shown }: { cursor: Cursor; shown: boolean }) {
  const d = `${cursor.duration}ms`;
  return (
    <div className="cur-x" data-shown={shown || undefined} style={{ transform: `translateX(${cursor.x}px)`, transitionDuration: d }} aria-hidden="true">
      <div className="cur-y" style={{ transform: `translateY(${cursor.y}px)`, transitionDuration: d }}>
        {cursor.presses ? <span key={cursor.presses} className="cur-ripple" /> : null}
        <svg key={`p${cursor.presses}`} className="cur-arrow" data-pressed={cursor.presses > 0 || undefined} width="26" height="26" viewBox="0 0 24 24">
          <path d={ARROW} fill="#101317" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" paintOrder="stroke" />
        </svg>
      </div>
    </div>
  );
}
