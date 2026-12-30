"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Instagram's own embed, cropped to two rows of three posts. Its white header is 147px tall
 * when narrow and 158px from 482px up. It fades in once loaded, so its white page never flashes.
 */
export function InstagramGrid({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = (ms: number) => { clearTimeout(timer.current); timer.current = setTimeout(() => setShown(true), ms); };
  useEffect(() => {
    // If the load signal is ever missed, show it anyway a few seconds after it scrolls into view.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); if (!timer.current) show(6000); } });
    io.observe(box.current!);
    return () => { io.disconnect(); clearTimeout(timer.current); };
  }, []);
  return (
    <div className="@container mx-auto max-w-5xl">
      <div ref={box} className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-forest">
        <iframe src={src} title={title} loading="lazy" scrolling="no" onLoad={() => show(1200)} className={`absolute inset-x-0 -top-[147px] h-[calc(100%+15rem)] w-full transition-opacity duration-1000 @min-[482px]:-top-[158px] ${shown ? "" : "opacity-0"}`} />
      </div>
    </div>
  );
}
