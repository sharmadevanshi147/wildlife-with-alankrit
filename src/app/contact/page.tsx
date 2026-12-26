import type { ReactNode } from "react";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PLACEHOLDER, instagramUrl, site } from "@/data/site";
import { helloMessage, whatsappLink } from "@/lib/whatsapp";
import { meta } from "@/lib/seo";
export const metadata = meta("Contact", "Ask about safaris, prints or the 2027 calendar on WhatsApp, phone, email or Instagram.", "/contact/");

export default function Contact() {
  const todo = (t: string) => <span className="todo">{t}</span>;
  const rows: [string, ReactNode][] = [
    ["WhatsApp", <a key="w" className="link" href={whatsappLink(helloMessage)} target="_blank" rel="noopener">Start a chat</a>],
    ["Phone", site.phone ? <a key="p" className="link" href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a> : todo(PLACEHOLDER.phone)],
    ["Email", site.email ? <a key="e" className="link" href={`mailto:${site.email}`}>{site.email}</a> : todo(PLACEHOLDER.email)],
    ["Instagram", instagramUrl ? <a key="i" className="link" href={instagramUrl} target="_blank" rel="noopener">@{site.instagram}</a> : todo(PLACEHOLDER.instagram)],
  ];
  return (
    <section className="wrap pt-36 lg:pt-44">
      <h1 className="h-xl">Say hello</h1>
      <p className="lede mt-5 max-w-[44ch]">Ask about a park, a print or the best month to come.</p>
      <div className="glass mt-12 grid rounded-[1.75rem] md:grid-cols-[1fr_1.35fr] lg:mt-14">
        <div className="flex flex-col p-6 sm:p-8 lg:p-12">
          <h2 className="h-md">Reach us directly</h2>
          <dl className="max-sm:[&_a[href^=mailto]]:text-[clamp(0.8rem,4.1vw,1.05rem)] mb-10 mt-7 space-y-6">{rows.map(([k, v]) => <div key={k}><dt className="text-base text-mist">{k}</dt><dd className="mt-1 text-xl">{v}</dd></div>)}</dl>
          <div className="mt-auto border-t border-paper/12 pt-7">
            <p className="text-mist">Ready to plan a full trip?</p>
            <Link href="/book/" className="btn btn-line mt-4">Go to booking</Link>
          </div>
        </div>
        <div className="border-t border-paper/12 p-6 sm:p-8 md:border-l md:border-t-0 lg:p-12"><h2 className="h-md mb-7">Send a message</h2><ContactForm /></div>
      </div>
    </section>
  );
}
