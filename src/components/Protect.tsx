"use client";
import { useEffect } from "react";

/** The photos and videos belong to the photographer: no right-click menu, no dragging. Long-press is handled in globals.css. */
export function Protect() {
  useEffect(() => {
    const media = "img, video, canvas";
    const stop = (e: MouseEvent) => {
      const control = (e.target as Element).closest?.("a, button, input, textarea, select");
      if (control && !control.querySelector(media)) return; // text links and form fields keep their menu
      if (document.elementsFromPoint(e.clientX, e.clientY).some((el) => el.matches(media))) e.preventDefault();
    };
    const drag = (e: DragEvent) => { const t = e.target as Element; if (t.matches?.(media) || t.querySelector?.(media)) e.preventDefault(); };
    document.addEventListener("contextmenu", stop);
    document.addEventListener("dragstart", drag);
    return () => { document.removeEventListener("contextmenu", stop); document.removeEventListener("dragstart", drag); };
  }, []);
  return null;
}
