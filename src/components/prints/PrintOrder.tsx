"use client";
import { useState } from "react";
import { printSizes, rupees, type Print } from "@/data/shop";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "../icons";

export function PrintOrder({ print, name }: { print: Print; name: string }) {
  const [i, set] = useState(0);
  const s = printSizes[i];
  const text = `Hello, I would like to order a print.\n\nPhoto: ${print.title}\nSize: ${s.size}${s.price !== null ? `\nPrice: ${rupees(s.price)}` : ""}`;
  return (
    <div>
      <fieldset>
        <legend className="sr-only">Print size</legend>
        {printSizes.map((p, n) => (
          <label key={p.size} className="flex min-h-12 cursor-pointer items-center gap-3 border-b border-paper/12 py-1.5">
            <input type="radio" name={name} checked={i === n} onChange={() => set(n)} className="h-5 w-5 accent-[#a9c19d]" />
            <span className="flex-1">{p.size}</span><span className={p.price === null ? "text-sm text-mist" : ""}>{rupees(p.price)}</span>
          </label>
        ))}
      </fieldset>
      <a href={whatsappLink(text)} target="_blank" rel="noopener" className="btn btn-solid mt-5 w-full"><WhatsAppIcon /> Order on WhatsApp</a>
    </div>
  );
}
