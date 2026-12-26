"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function SmoothScroll() {
  const ref = useRef<Lenis | null>(null);
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -100 } });
    ref.current = lenis;
    return () => { lenis.destroy(); ref.current = null; };
  }, []);
  // Start a new page at the top, but leave the first load alone: the visitor may already be scrolling.
  const last = useRef(path);
  useEffect(() => {
    if (last.current === path) return;
    last.current = path;
    if (!location.hash) ref.current?.scrollTo(0, { immediate: true, force: true });
  }, [path]);
  return null;
}
