"use client";
import { asset } from "@/lib/asset";
import { animate, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { places, project, regions, type Place, type Region } from "@/data/places";
import { useBooking } from "./state";

const RATIO = 696 / 612;
const pts = places.map((p) => ({ ...p, ...project(p.lat, p.lon) }));
type View = { x: number; y: number; w: number };
const ALL: View = { x: -14, y: -8, w: 640 };
const viewOf = (r: Region | "all"): View => {
  if (r === "all") return ALL;
  const g = pts.filter((p) => p.region === r), xs = g.map((p) => p.x), ys = g.map((p) => p.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const w = Math.max((x1 - x0) * 2, ((y1 - y0) / RATIO) * 1.55);
  return { w, x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - (w * RATIO) / 2 };
};
const LEFT = new Set(["bhandup", "belapur", "uran", "jhalana", "ranthambore", "satpura", "sattal", "nainital", "pench", "wai", "mandal"]);

export function PlacesMap() {
  const { b, set, region, setRegion } = useBooking();
  const [view, setView] = useState<View>(ALL);
  const now = useRef(view); now.current = view;
  const [hot, setHot] = useState("");
  const still = useReducedMotion();
  const target = useMemo(() => viewOf(region), [region]);
  useEffect(() => {
    if (still) { setView(target); return; }
    const a = now.current;
    const run = animate(0, 1, { duration: 1.1, ease: [0.6, 0, 0.15, 1], onUpdate: (t) => {
      const w = a.w * (target.w / a.w) ** t, k = Math.abs(target.w - a.w) < 1e-6 ? t : (w - a.w) / (target.w - a.w);
      setView({ w, x: a.x + (target.x - a.x) * k, y: a.y + (target.y - a.y) * k });
    } });
    return () => run.stop();
  }, [target, still]);

  const pos = (p: { x: number; y: number }) => ({ left: `${((p.x - view.x) / view.w) * 100}%`, top: `${((p.y - view.y) / (view.w * RATIO)) * 100}%` });
  const chosen = places.find((p) => p.id === b.place);
  const pick = (p: Place) => set({ place: p.id });
  const shown = regions.filter((r) => region === "all" || r.id === region);

  return (
    <div>
      <div role="group" aria-label="Filter places" className="mb-8 flex flex-wrap gap-2">
        <button className="chip" aria-pressed={region === "all"} onClick={() => setRegion("all")}>All places</button>
        {regions.map((r) => <button key={r.id} className="chip" aria-pressed={region === r.id} onClick={() => setRegion(r.id)}>{r.name}</button>)}
      </div>
      <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <div className="relative mx-auto w-full overflow-hidden rounded-3xl bg-[radial-gradient(80%_70%_at_45%_45%,#14201a,#090e0b)] lg:max-w-[calc((100svh-12rem)/1.137)]" style={{ aspectRatio: 612 / 696 }}>
            <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.w * RATIO}`} className="absolute inset-0 h-full w-full" aria-hidden>
              <use href={asset("/india.svg#india")} fill="#233329" stroke="#6b8270" strokeWidth="1" />
            </svg>
            {pts.map((p) => {
              const solo = p.region === "big-cats" || p.region === "himalaya";
              const visible = region === p.region || (region === "all" && solo);
              const active = b.place === p.id || hot === p.id;
              const named = active || region === p.region;
              const left = LEFT.has(p.id);
              return (
                <button key={p.id} tabIndex={visible ? 0 : -1} aria-hidden={!visible} aria-label={`${p.name}, ${p.state}`} aria-pressed={b.place === p.id} style={pos(p)}
                  onClick={() => pick(p)} onMouseEnter={() => setHot(p.id)} onMouseLeave={() => setHot("")} onFocus={() => setHot(p.id)} onBlur={() => setHot("")}
                  className={`absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-opacity duration-500 ${visible ? "" : "pointer-events-none opacity-0"} ${active ? "z-20" : "z-10"}`}>
                  <span className={`block rounded-full transition-all duration-300 ${active ? "h-4 w-4 bg-paper ring-4 ring-paper/25" : "h-2.5 w-2.5 bg-[#b9cdb0]"}`} />
                  <span className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-sm transition-opacity duration-300 ${left ? "right-6" : "left-6"} ${active ? "bg-paper text-night" : "text-paper [text-shadow:0_0_6px_#0c130f,0_0_3px_#0c130f]"} ${named ? "" : "opacity-0"}`}>{p.name.replace(/ \(.*/, "")}</span>
                </button>
              );
            })}
            {(["kumaon", "mumbai", "pune"] as const).map((r) => {
              const g = pts.filter((p) => p.region === r);
              const c = { x: g.reduce((s, p) => s + p.x, 0) / g.length + { kumaon: 12, mumbai: -7, pune: 9 }[r], y: g.reduce((s, p) => s + p.y, 0) / g.length };
              const on = region === "all";
              return <button key={r} tabIndex={on ? 0 : -1} aria-hidden={!on} aria-label={`Show ${g.length} places: ${regions.find((x) => x.id === r)!.name}`} onClick={() => setRegion(r)} style={pos(c)} className={`absolute z-10 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#b9cdb0] bg-forest/80 text-sm transition-opacity duration-300 ${on ? "" : "pointer-events-none opacity-0"}`}>{g.length}</button>;
            })}
          </div>
          <p className="mt-3 text-sm text-mist/80">Map outline: <a className="link" href="https://mapsvg.com/maps/india" target="_blank" rel="noopener">MapSVG</a>, CC BY 4.0. Pins are approximate.</p>
        </div>
        <div className="space-y-12">
          {shown.map((r) => (
            <section key={r.id}>
              <h3 className="h-md">{r.name}</h3><p className="mt-1 text-mist">{r.line}</p>
              <ul className="mt-4">
                {places.filter((p) => p.region === r.id).map((p) => {
                  const on = chosen?.id === p.id;
                  return (
                    <li key={p.id} className="border-t border-paper/12" onMouseEnter={() => setHot(p.id)} onMouseLeave={() => setHot("")}>
                      <button aria-pressed={on} onClick={() => pick(p)} className="flex w-full items-baseline justify-between gap-4 py-3 text-left transition-colors hover:text-paper">
                        <span className={on ? "text-paper" : ""}>{p.name}</span><span className="shrink-0 text-base text-mist/80">{p.state}</span>
                      </button>
                      <div className={`grid transition-[grid-template-rows] duration-500 ease-slow ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} inert={!on}>
                        <div className="overflow-hidden"><div className="flex flex-wrap items-center justify-between gap-4 pb-5"><p className="max-w-[30ch] text-mist">{p.note}</p><a href="#enquire" className="btn btn-book">Book this place</a></div></div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
