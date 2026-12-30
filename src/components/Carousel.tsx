"use client";
import { useEffect, useRef, useState } from "react";
import type { Scene } from "@/data/home";
import { Arrow } from "./icons";
import { SceneCard } from "./Scenes";

/** Clips and photos in one row. Swipe, scroll sideways or use the arrows. */
export function Carousel({ scenes, label }: { scenes: Scene[]; label: string }) {
  const row = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState({ start: true, end: false });
  useEffect(() => {
    const el = row.current!;
    const read = () => setAt({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 });
    read();
    el.addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => { el.removeEventListener("scroll", read); removeEventListener("resize", read); };
  }, []);
  const move = (way: number) => {
    const el = row.current!, card = el.children[1] as HTMLElement, step = card.offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    // As many whole cards as fit, less one, so there is always something familiar left on screen.
    el.scrollBy({ left: way * step * Math.max(1, Math.floor(el.clientWidth / step) - 1), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const round = "grid h-12 w-12 place-items-center rounded-full border border-paper/25 transition-colors hover:bg-paper hover:text-night disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-paper";
  return (
    <div role="group" aria-label={label}>
      <ul ref={row} className="carousel flex snap-x gap-3 overflow-x-auto [scrollbar-width:none] lg:gap-5">
        {scenes.map((s, i) => <li key={i} className="w-[clamp(13.5rem,24vw,19rem)] shrink-0 snap-start"><SceneCard scene={s} /></li>)}
      </ul>
      <div className="mt-8 flex justify-center gap-3">
        <button onClick={() => move(-1)} disabled={at.start} aria-label="Previous" className={round}><Arrow className="h-5 w-5 rotate-180" /></button>
        <button onClick={() => move(1)} disabled={at.end} aria-label="Next" className={round}><Arrow className="h-5 w-5" /></button>
      </div>
    </div>
  );
}
