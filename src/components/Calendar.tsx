"use client";
import { calendar, rupees } from "@/data/shop";
import { MONTHS } from "@/lib/months";
import { whatsappLink } from "@/lib/whatsapp";
import { CalendarMock, CalendarSteps, calendarPhoto, useCalendar } from "./CalendarMock";
import { WhatsAppIcon } from "./icons";
import { Photo } from "./Photo";

export function Calendar() {
  const cal = useCalendar();
  return (
    <>
      <section className="wrap grid items-center gap-12 pt-32 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:pt-40">
        <div className="relative">
          <div aria-hidden className="absolute -inset-x-10 -top-16 bottom-0 bg-[radial-gradient(60%_55%_at_50%_35%,rgb(190_208_180/.16),transparent)]" />
          <CalendarMock cal={cal} className="mx-auto w-[88%] max-w-[36rem] lg:max-w-[min(36rem,calc((100svh-15rem)/1.15))]" />
        </div>
        <div className="relative z-10">
          <h1 className="h-xl max-w-[7ch]">Calendar 2027</h1>
          <p className="lede mt-5 max-w-[34ch]">A year of early mornings. Turn the pages and see each month.</p>
          <CalendarSteps cal={cal} className="mt-7" />
          <dl className="mt-9 max-w-sm">
            {calendar.size && <div className="flex justify-between border-t border-paper/15 py-4"><dt>Size</dt><dd>{calendar.size}</dd></div>}
            <div className="flex justify-between border-y border-paper/15 py-4"><dt>Price</dt><dd>{rupees(calendar.price)}</dd></div>
          </dl>
          <a className="btn btn-solid mt-7" target="_blank" rel="noopener" href={whatsappLink(`Hello, I would like to order the 2027 calendar.${calendar.price !== null ? `\nPrice: ${rupees(calendar.price)}` : ""}\nCopies: 1`)}><WhatsAppIcon /> Order on WhatsApp</a>
        </div>
      </section>
      <section className="wrap pt-24 lg:pt-36">
        <h2 className="h-lg mb-10 text-center">All twelve months</h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-4">
          {MONTHS.map((m, i) => <li key={m}><button onClick={() => { cal.go(i + 1); window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }} className="group w-full text-left"><span className="relative block aspect-[3/2] overflow-hidden rounded-xl"><span className="block h-full w-full transition-transform duration-[1400ms] ease-slow group-hover:scale-[1.045]"><Photo id={calendarPhoto(i + 1)} sizes="(min-width:64rem) 24vw, 48vw" decorative /></span></span><span className="mt-2 block">{m}</span></button></li>)}
        </ul>
      </section>
    </>
  );
}
