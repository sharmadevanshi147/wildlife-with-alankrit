"use client";
import { useState } from "react";
import { calendar, rupees } from "@/data/shop";
import { MONTHS } from "@/lib/months";
import { whatsappLink } from "@/lib/whatsapp";
import { Arrow, WhatsAppIcon } from "./icons";
import { Photo } from "./Photo";

const photo = (p: number) => (p === 0 ? "calendar-cover" : `calendar-${String(p).padStart(2, "0")}`);
const label = (p: number) => (p === 0 ? "Cover" : MONTHS[p - 1]);

export function Calendar() {
  const [p, set] = useState(0);
  const first = p ? (new Date(2027, p - 1, 1).getDay() + 6) % 7 : 0, days = p ? new Date(2027, p, 0).getDate() : 0;
  const round = "grid h-12 w-12 place-items-center rounded-full border border-paper/25 transition-colors hover:bg-paper hover:text-night disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-paper";
  return (
    <>
      <section className="wrap grid items-center gap-12 pt-32 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:pt-40">
        <div className="relative">
          <div aria-hidden className="absolute -inset-x-10 -top-16 bottom-0 bg-[radial-gradient(60%_55%_at_50%_35%,rgb(190_208_180/.16),transparent)]" />
          <div className="relative mx-auto max-w-[44rem] drop-shadow-[0_40px_50px_rgb(0_0_0/.7)] lg:max-w-[calc((100svh-13rem)/1.13)]">
            <svg viewBox="0 0 600 22" className="relative z-10 -mb-2 w-full" aria-hidden>{Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${20 + i * 19.3} 21V7a3.500 3.500 0 0 1 7 0v10`} fill="none" stroke="#8c978c" strokeWidth="1.6" />)}</svg>
            <div className="overflow-hidden rounded-b-md bg-[#efefe7] text-night">
              <div key={p} className="cal-leaf bg-[#efefe7]">
                <div className="relative aspect-[3/2] overflow-hidden"><Photo id={photo(p)} sizes="(min-width:64rem) 44rem, 92vw" priority={p === 0} /></div>
                <div className="aspect-[3/1.36] px-[5%] py-[2.6%]">
                  {p === 0 ? (
                    <div className="[container-type:size] h-full"><div className="flex h-full items-end justify-between pb-[2%] font-serif"><span className="text-[9.5cqw] leading-none">Calendar</span><span className="text-[19cqw] leading-[.8]">2027</span></div></div>
                  ) : (
                    <div className="[container-type:size] h-full"><div className="flex h-full gap-[4%]">
                      <p className="w-[32%] font-serif text-[6.2cqw] leading-none">{label(p)}</p>
                      <div aria-hidden className="grid flex-1 grid-cols-7 content-between text-center text-[clamp(.68rem,1.5vw,1rem)] leading-tight tabular-nums">
                        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="text-night/60">{d}</span>)}
                        {Array.from({ length: first }, (_, i) => <span key={`b${i}`} />)}
                        {Array.from({ length: days }, (_, i) => <span key={i}>{i + 1}</span>)}
                      </div>
                    </div></div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10">
          <h1 className="h-xl max-w-[7ch]">Calendar 2027</h1>
          <p className="lede mt-5 max-w-[34ch]">A year of early mornings. Turn the pages and see each month.</p>
          <div className="mt-7 flex items-center gap-3">
            <button className={round} aria-label="Previous page" disabled={p === 0} onClick={() => set(p - 1)}><Arrow back /></button>
            <button className={round} aria-label="Next page" disabled={p === 12} onClick={() => set(p + 1)}><Arrow /></button>
            <span aria-live="polite" className="ml-2 font-serif text-xl">{label(p)}</span>
          </div>
          <dl className="mt-9 max-w-sm">
            <div className="flex justify-between border-t border-paper/15 py-4"><dt>Size</dt><dd className={calendar.size.includes("to be added") ? "todo" : ""}>{calendar.size}</dd></div>
            <div className="flex justify-between border-y border-paper/15 py-4"><dt>Price</dt><dd className={calendar.price === null ? "todo" : ""}>{rupees(calendar.price)}</dd></div>
          </dl>
          <a className="btn btn-solid mt-7" target="_blank" rel="noopener" href={whatsappLink(`Hello, I would like to order the 2027 calendar.${calendar.price !== null ? `\nPrice: ${rupees(calendar.price)}` : ""}\nCopies: 1`)}><WhatsAppIcon /> Order on WhatsApp</a>
        </div>
      </section>
      <section className="wrap pt-24 lg:pt-36">
        <h2 className="h-lg mb-10">All twelve months</h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-4">
          {MONTHS.map((m, i) => <li key={m}><button onClick={() => { set(i + 1); window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }} className="group w-full text-left"><span className="relative block aspect-[3/2] overflow-hidden rounded-xl"><span className="block h-full w-full transition-transform duration-[1400ms] ease-slow group-hover:scale-[1.045]"><Photo id={photo(i + 1)} sizes="(min-width:64rem) 24vw, 48vw" decorative /></span></span><span className="mt-2 block">{m}</span></button></li>)}
        </ul>
      </section>
    </>
  );
}
