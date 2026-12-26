"use client";
import { useEffect, useRef } from "react";
import type { Print } from "@/data/shop";
import { Arrow, Close } from "../icons";
import { Photo } from "../Photo";
import { PrintOrder } from "./PrintOrder";

/** Full-screen photo viewer. Arrow keys move, Escape closes. */
export function Viewer({ list, index, setIndex }: { list: Print[]; index: number | null; setIndex: (i: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  useEffect(() => { const d = ref.current!; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  const p = index === null ? null : list[index];
  const go = (d: number) => index !== null && setIndex((index + d + list.length) % list.length);
  const round = "glass grid h-12 w-12 place-items-center rounded-full";
  return (
    <dialog ref={ref} data-lenis-prevent onClose={() => setIndex(null)} aria-label={p?.title ?? "Photo"} className="h-dvh w-screen overflow-y-auto bg-night"
      onKeyDown={(e) => { if ((e.target as HTMLElement).tagName === "INPUT") return; if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
      {p && (
        <div className="grid min-h-full lg:h-full lg:grid-cols-[1fr_22rem]">
          <div key={p.id} className="page relative h-[62dvh] p-4 lg:h-dvh lg:p-10"><div className="relative h-full"><Photo id={p.id} sizes="100vw" fit="contain" /></div></div>
          <div className="flex flex-col justify-end p-6 lg:p-8">
            <h2 className="h-md mb-5">{p.title}</h2>
            <PrintOrder key={p.id} print={p} name="viewer-size" />
          </div>
          <div className="fixed left-4 top-4 flex gap-2">
            <button onClick={() => setIndex(null)} aria-label="Close" className={round}><Close /></button>
            <button onClick={() => go(-1)} aria-label="Previous photo" className={round}><Arrow back /></button>
            <button onClick={() => go(1)} aria-label="Next photo" className={round}><Arrow /></button>
          </div>
        </div>
      )}
    </dialog>
  );
}
