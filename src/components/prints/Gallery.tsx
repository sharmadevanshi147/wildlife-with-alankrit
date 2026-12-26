"use client";
import { useEffect, useRef, useState } from "react";
import { categories as all, prints, type Category } from "@/data/shop";
import { Arrow, Close } from "../icons";
import { imageUrl, isPlaceholder, Photo } from "../Photo";
import { PrintOrder } from "./PrintOrder";
import type { Museum } from "./scene";
import { Viewer } from "./Viewer";

const categories = all.filter((c) => prints.some((p) => p.category === c.id));

export function Gallery() {
  const [view, setView] = useState<number | null>(null);
  return (
    <>
      <Walk openFull={setView} />
      <Grid open={setView} />
      <Viewer list={prints} index={view} setIndex={setView} />
    </>
  );
}

function Walk({ openFull }: { openFull: (i: number) => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const museum = useRef<Museum | null>(null);
  const [state, setState] = useState<"wait" | "on" | "off">("wait");
  const [i, setI] = useState(0);
  const [near, setNear] = useState(false);
  const back = useRef<HTMLButtonElement>(null);
  const p = prints[i];

  useEffect(() => {
    // A link such as /prints/?print=print-cat-2 opens at that print, up close, with the order options.
    const want = prints.findIndex((x) => x.id === new URLSearchParams(location.search).get("print"));
    const flat = () => { setState("off"); if (want >= 0) openFull(want); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { flat(); return; }
    let dead = false;
    import("./scene").then(({ Museum }) => {
      if (dead || !stage.current) return;
      museum.current = new Museum(stage.current, prints.map((x) => ({ id: x.id, ratio: x.ratio, url: imageUrl(x.id, 960) })), { onFocus: setI, onPick: () => setNear(true) });
      setState("on");
      if (want >= 0) { museum.current.jump(want); setNear(true); }
    }).catch(() => !dead && flat()); // no WebGL: the grid below has everything
    return () => { dead = true; museum.current?.dispose(); museum.current = null; };
  }, [openFull]);
  useEffect(() => { museum.current?.closer(near); if (near) back.current?.focus({ preventScroll: true }); }, [near]);

  const round = "glass grid h-12 w-12 place-items-center rounded-full";
  if (state === "off") return <div className="wrap pt-36 lg:pt-48"><h1 className="h-xl">The gallery</h1></div>;
  return (
    <section aria-label="Gallery walk" className="relative h-svh min-h-[36rem] overflow-hidden bg-night"
      onKeyDown={(e) => { if ((e.target as HTMLElement).tagName === "INPUT") return; if (e.key === "ArrowRight") museum.current?.go(1); if (e.key === "ArrowLeft") museum.current?.go(-1); if (e.key === "Escape") setNear(false); }}>
      {state === "wait" && <p role="status" className="absolute inset-0 grid place-items-center text-mist">Opening the gallery</p>}
      <div ref={stage} className={`absolute inset-0 cursor-grab touch-pan-y select-none transition-opacity duration-[1600ms] active:cursor-grabbing ${state === "on" ? "" : "opacity-0"}`} />
      <div className={`pointer-events-none absolute inset-x-0 top-24 transition-opacity duration-500 lg:top-32 ${near ? "opacity-0" : ""}`}>
        <div className="wrap flex flex-wrap items-start justify-between gap-4">
          <h1 className="h-lg">The gallery</h1>
          <div role="group" aria-label="Walk to a wing" className="pointer-events-auto flex flex-wrap gap-2 max-sm:hidden" inert={near}>
            {categories.map((c) => <button key={c.id} className="chip not-aria-pressed:bg-night/40" aria-pressed={p.category === c.id} onClick={() => museum.current?.toIndex(prints.findIndex((x) => x.category === c.id))}>{c.name}</button>)}
          </div>
        </div>
      </div>

      <div className={`pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgb(5_7_6/.7))] pb-7 pt-24 transition-opacity duration-500 lg:pb-10 ${near ? "opacity-0" : ""}`} inert={near}>
        <div className="wrap flex items-center justify-between gap-6">
          <p aria-live="polite" className="h-md font-serif">{p.title}</p>
          <div className="pointer-events-auto flex gap-2">
            <button aria-label="Previous print" className={round} onClick={() => museum.current?.go(-1)}><Arrow back /></button>
            <button aria-label="Next print" className={round} onClick={() => museum.current?.go(1)}><Arrow /></button>
          </div>
        </div>
        <div className="wrap mt-3 flex items-center gap-x-6 pr-16"><button className="link pointer-events-auto py-2" onClick={() => setNear(true)}>Step closer</button><a className="link pointer-events-auto py-2" href="#all-photos">See every photo</a></div>
      </div>

      <div inert={!near} className={`glass absolute inset-x-3 bottom-3 rounded-3xl p-6 transition-[opacity,translate] duration-700 ease-slow max-lg:max-h-[52%] max-lg:overflow-y-auto lg:inset-x-auto lg:bottom-auto lg:right-14 lg:top-1/2 lg:w-[22rem] lg:-translate-y-1/2 lg:p-8 ${near ? "" : "translate-y-6 opacity-0"}`}>
        <div className="flex items-start justify-between gap-4">
          <h2 className="h-md">{p.title}</h2>
          <button ref={back} aria-label="Step back" onClick={() => setNear(false)} className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-paper/10"><Close /></button>
        </div>
        {isPlaceholder(p.id) && <p className="mb-2 mt-1 text-base text-mist">Photo to come</p>}
        <PrintOrder key={p.id} print={p} name="walk-size" />
        <div className="mt-4 flex items-center justify-between max-lg:pr-14">
          <button className="link py-2" onClick={() => openFull(i)}>Full screen</button>
          <div className="flex gap-1"><button aria-label="Previous print" onClick={() => museum.current?.go(-1)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-paper/10"><Arrow back /></button><button aria-label="Next print" onClick={() => museum.current?.go(1)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-paper/10"><Arrow /></button></div>
        </div>
      </div>
    </section>
  );
}

function Grid({ open }: { open: (i: number) => void }) {
  const [cat, setCat] = useState<Category | "all">("all");
  return (
    <section id="all-photos" className="wrap pt-24 lg:pt-36">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 className="h-lg">Every photo</h2>
        <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
          <button className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>All</button>
          {categories.map((c) => <button key={c.id} className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.name}</button>)}
        </div>
      </div>
      <ul className="gap-3 [column-count:2] lg:gap-4 lg:[column-count:4]">
        {prints.map((p, i) => (cat === "all" || p.category === cat) && (
          <li key={p.id} className="page mb-3 break-inside-avoid lg:mb-4">
            <button onClick={() => open(i)} className="group relative block w-full overflow-hidden rounded-xl text-left" style={{ aspectRatio: p.ratio }} aria-label={`Open ${p.title}`}>
              <div className="h-full w-full transition-transform duration-[1400ms] ease-slow group-hover:scale-[1.045]"><Photo id={p.id} sizes="(min-width:64rem) 24vw, 48vw" decorative /></div>
              <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgb(5_7_6/.85))] p-3 pt-10 text-base leading-snug lg:p-4 lg:pt-12">{p.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
