"use client";
import { useRef, useState } from "react";
import { MONTHS } from "@/lib/months";
import { Arrow } from "./icons";
import { Photo } from "./Photo";

export const calendarPhoto = (p: number) => (p === 0 ? "calendar-cover" : `calendar-${String(p).padStart(2, "0")}`);
export const calendarLabel = (p: number) => (p === 0 ? "Cover" : MONTHS[p - 1]);
export const roundButton = "grid h-12 w-12 place-items-center rounded-full border border-paper/25 transition-colors hover:bg-paper hover:text-night disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-paper";

type Turn = { page: number; from: number; way: 1 | -1; id: number };

/** Page 0 is the cover, 1 to 12 are the months. `turn` is the page in the air. */
export function useCalendar() {
  const [p, setP] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const id = useRef(0);
  const go = (to: number) => {
    if (to === p) return;
    const way = to > p ? 1 : -1;
    // Forward: the old page lifts off. Back: the new page comes down over the old one.
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTurn({ page: way > 0 ? p : to, from: p, way, id: ++id.current });
    setP(to);
  };
  return { p, turn, go, next: () => (p === 12 ? go(0) : go(p + 1)), done: () => setTurn(null) };
}

/** A standing desk calendar in 3D. A click turns the page over the top. */
export function CalendarMock({ cal, className = "" }: { cal: ReturnType<typeof useCalendar>; className?: string }) {
  const { p, turn, next, done } = cal;
  const flat = turn?.way === -1 ? turn.from : p;
  return (
    <div className={`cal-scene ${className}`}>
      <div className="cal-stand">
        <div aria-hidden className="cal-shadow" />
        <div aria-hidden className="cal-base" />
        <div className="cal-front">
          <div aria-hidden className="cal-leg" />
          <button className="cal-pages" onClick={next} aria-label={p === 12 ? "Back to the cover" : `Turn the page to ${calendarLabel(p + 1)}`}>
            {/* The next month waits underneath, so its photo is ready before the page turns. */}
            {flat < 12 && <Leaf p={flat + 1} />}
            <Leaf p={flat} first={flat === 0} />
            {turn && (
              <span key={turn.id} className={`cal-turn ${turn.way > 0 ? "" : "cal-turn-back"}`} onAnimationEnd={done}>
                <Leaf p={turn.page} /><span className="cal-reverse" />
              </span>
            )}
          </button>
          <svg viewBox="0 0 600 30" className="cal-wire" aria-hidden>{Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${18 + i * 19.3} 27V8a4 4 0 0 1 8 0v13`} fill="none" stroke="#a9b3a8" strokeWidth="1.8" />)}</svg>
        </div>
      </div>
    </div>
  );
}

function Leaf({ p, first = false }: { p: number; first?: boolean }) {
  const blank = p ? (new Date(2027, p - 1, 1).getDay() + 6) % 7 : 0, days = p ? new Date(2027, p, 0).getDate() : 0;
  return (
    <span className="cal-leaf">
      <span className="relative block aspect-[3/2] overflow-hidden"><Photo id={calendarPhoto(p)} sizes="(min-width:64rem) 40rem, 86vw" priority={false} decorative={!first} /></span>
      <span className="block aspect-[3/1.36] px-[5%] py-[2.6%]">
        <span className="block h-full [container-type:size]">
          {p === 0 ? (
            <span className="flex h-full items-end justify-between pb-[2%] font-serif"><span className="text-[9.5cqw] leading-none">Calendar</span><span className="text-[19cqw] leading-[.8]">2027</span></span>
          ) : (
            <span className="flex h-full gap-[4%]">
              <span className="w-[32%] text-left font-serif text-[6.2cqw] leading-none">{calendarLabel(p)}</span>
              <span aria-hidden className="grid flex-1 grid-cols-7 content-between text-center text-[2.6cqw] leading-tight tabular-nums">
                {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="text-night/60">{d}</span>)}
                {Array.from({ length: blank }, (_, i) => <span key={`b${i}`} />)}
                {Array.from({ length: days }, (_, i) => <span key={i}>{i + 1}</span>)}
              </span>
            </span>
          )}
        </span>
      </span>
    </span>
  );
}

export function CalendarSteps({ cal, className = "" }: { cal: ReturnType<typeof useCalendar>; className?: string }) {
  const { p, go } = cal;
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button className={roundButton} aria-label="Previous page" disabled={p === 0} onClick={() => go(p - 1)}><Arrow back /></button>
      <span aria-live="polite" className="min-w-32 text-center font-serif text-xl">{calendarLabel(p)}</span>
      <button className={roundButton} aria-label="Next page" disabled={p === 12} onClick={() => go(p + 1)}><Arrow /></button>
    </div>
  );
}

/** The calendar on the home page, with its own buttons. */
export function CalendarShow() {
  const cal = useCalendar();
  return <><CalendarMock cal={cal} className="mx-auto w-[min(86%,34rem,max(20rem,(100svh-15rem)/1.15))]" /><CalendarSteps cal={cal} className="mt-12 justify-center lg:mt-16" /></>;
}
