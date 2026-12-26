"use client";
import Link from "next/link";
import { useState } from "react";
import { safariTypes } from "@/data/safaris";
import { Arrow } from "../icons";
import { Photo } from "../Photo";

export function SafariPanels() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="panels max-lg:-mx-5 max-lg:flex max-lg:snap-x max-lg:snap-mandatory max-lg:gap-3 max-lg:overflow-x-auto max-lg:[scrollbar-width:none] max-lg:px-5 max-lg:pb-4 max-lg:[scroll-padding:1.25rem]">
      {safariTypes.map((t, i) => (
        <li key={t.id} className="panel relative overflow-hidden rounded-2xl max-lg:h-[28rem] max-lg:w-[78vw] max-lg:max-w-80 max-lg:shrink-0 max-lg:snap-start" data-open={open === i} onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)}>
          <Link href={`/book/?type=${t.id}#enquire`} className="group block h-full focus-visible:-outline-offset-4">
            <div className="absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:w-[max(100%,34rem)]"><Photo id={t.photo} sizes="(min-width:64rem) 42rem, 78vw" tag={false} /></div>
            <div className="absolute inset-0 bg-[linear-gradient(transparent_35%,rgb(5_7_6/.88))]" />
            <div className="absolute inset-x-0 bottom-0 p-6 lg:px-4 xl:px-6">
              <h3 className="text-3xl lg:text-[clamp(1.1rem,1.75vw,1.875rem)]">{t.name}</h3>
              <div className="panel-more mt-2 lg:h-24 lg:w-80">
                <p className="text-mist">{t.line}</p>
                <span className="mt-4 inline-flex items-center gap-2">Plan this safari <Arrow className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1" /></span>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
