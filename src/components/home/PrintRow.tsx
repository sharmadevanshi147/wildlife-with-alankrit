"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Print } from "@/data/shop";
import { Framed } from "../Framed";

const SPEED = 38; // pixels a second

/** Framed prints that keep moving. Drag or swipe to push them along; a click opens that print in the gallery. */
export function PrintRow({ prints, children }: { prints: Print[]; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null), row = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(true);
  const s = useRef({ x: 0, hold: false, focus: false, playing: true, moved: 0 }).current;
  useEffect(() => { s.playing = playing; }, [playing, s]);

  useEffect(() => {
    const el = box.current!, ul = row.current!, off = new AbortController(), o = { signal: off.signal };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    let raf = 0, last = 0, seen = false, down: { px: number; x: number } | null = null;
    const paint = () => { const half = ul.scrollWidth / 2; s.x = ((s.x % half) + half) % half; ul.style.transform = `translate3d(${-s.x}px,0,0)`; };
    const tick = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05); last = t;
      if (s.playing && !s.hold && !s.focus && !down) { s.x += SPEED * dt; paint(); }
      raf = seen ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }, { rootMargin: "100px" });
    io.observe(el);
    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") s.hold = true; }, o);
    el.addEventListener("pointerleave", () => { s.hold = false; }, o);
    el.addEventListener("pointerdown", (e) => { if (e.button) return; down = { px: e.clientX, x: s.x }; s.moved = 0; }, o);
    addEventListener("pointermove", (e) => { if (!down) return; const d = e.clientX - down.px; s.moved = Math.max(s.moved, Math.abs(d)); if (s.moved > 6) { s.x = down.x - d; paint(); } }, o);
    const up = () => { down = null; };
    addEventListener("pointerup", up, o); addEventListener("pointercancel", up, o);
    // Keyboard: stop, and bring the focused print into view.
    ul.addEventListener("focusin", (e) => {
      if (!(e.target as Element).matches(":focus-visible")) return;
      s.focus = true; const r = (e.target as Element).getBoundingClientRect();
      if (r.left < 24 || r.right > innerWidth - 24) { s.x += r.left - (innerWidth - r.width) / 2; paint(); }
    }, o);
    ul.addEventListener("focusout", () => { s.focus = false; }, o);
    return () => { off.abort(); io.disconnect(); cancelAnimationFrame(raf); };
  }, [s]);

  return (
    <div>
      <div ref={box} className="touch-pan-y cursor-grab select-none overflow-x-clip active:cursor-grabbing [--h:clamp(13rem,28vw,23rem)] [--mount:clamp(0.25rem,0.5vw,0.5rem)]">
        <ul ref={row} className="flex w-max items-center will-change-transform">
          {[0, 1].map((copy) => prints.map((p) => (
            <li key={`${copy}${p.id}`} aria-hidden={copy === 1} className="shrink-0 pr-[clamp(1rem,2.4vw,2.25rem)]">
              <Link href={`/prints/?print=${p.id}`} tabIndex={copy ? -1 : undefined} draggable={false} aria-label={`See ${p.title} in the gallery`} onClick={(e) => { if (s.moved > 6) e.preventDefault(); }}
                className="block transition-transform duration-700 ease-slow hover:-translate-y-2" style={{ width: `calc(var(--h) * ${p.ratio.toFixed(4)} + 2 * var(--mount) + 14px)` }}>
                <Framed id={p.id} ratio={p.ratio} sizes="(min-width:64rem) 30rem, 70vw" />
              </Link>
            </li>
          )))}
        </ul>
      </div>
      <div className="wrap mt-10 flex items-center justify-center gap-3">
        {children}
        <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Stop the prints moving" : "Start the prints moving"} className="glass grid h-11 w-11 place-items-center rounded-full">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>{playing ? <path d="M7 5h3.200v14H7zM13.800 5H17v14h-3.200z" /> : <path d="M8 5v14l11-7z" />}</svg>
        </button>
      </div>
    </div>
  );
}
