import Link from "next/link";
import { BookingForm } from "@/components/book/BookingForm";
import { PlacesMap } from "@/components/book/PlacesMap";
import { Seasons } from "@/components/book/Seasons";
import { BookingProvider } from "@/components/book/state";
import { RevealPhoto, Rise } from "@/components/motion";
import { Photo } from "@/components/Photo";
import { customise, faqs, included, safariTypes, safety } from "@/data/safaris";
import { site } from "@/data/site";
import { meta } from "@/lib/seo";

export const metadata = meta("Book a Safari", "Choose a private, group, birding, corporate or school safari, pick a place on the map and send your plan on WhatsApp.", "/book/");
const gap = "pt-28 lg:pt-44";
const faqData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };

export default function Book() {
  return (
    <BookingProvider>
      {site.live && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />}
      <section className="wrap pt-36 lg:pt-48">
        <h1 className="h-xl max-w-[12ch]">Where shall we wait?</h1>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4"><p className="lede max-w-[40ch]">Choose how you want to travel and where. We will plan the rest with you on WhatsApp.</p><a href="#enquire" className="btn btn-book">Go to the form</a></div>
      </section>

      <section className="wrap pt-20 lg:pt-28" aria-label="Safari types">
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
          {safariTypes.map((t, i) => (
            <li key={t.id} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <RevealPhoto className={`rounded-2xl ${i < 2 ? "aspect-[3/2]" : "aspect-[4/3]"}`}><Photo id={t.photo} sizes="(min-width:64rem) 45vw, 92vw" /></RevealPhoto>
              <h2 className="h-md mt-5">{t.name}</h2><p className="mt-2 max-w-[44ch] text-mist">{t.detail}</p>
              <Link href={`/book/?type=${t.id}#enquire`} className="link mt-3 inline-block py-1.5">Plan a {t.name.toLowerCase()} safari</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`wrap ${gap}`}>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">{customise.map((c) => <div key={c.title}><dt className="h-md font-serif">{c.title}</dt><dd className="mt-2 text-mist">{c.text}</dd></div>)}</dl>
      </section>

      <section className={`wrap ${gap}`}><Rise><h2 className="h-lg mb-8 text-center">Places we go</h2></Rise><PlacesMap /></section>

      <section className={`wrap grid gap-10 lg:grid-cols-12 ${gap}`}>
        <Rise className="lg:col-span-5"><h2 className="h-lg max-w-[10ch]">What&apos;s included</h2><p className="lede mt-6 max-w-[38ch]">{included.note}</p></Rise>
        <ul className="lg:col-span-6 lg:col-start-7">{included.items.map((x) => <li key={x} className="h-md border-t border-paper/12 py-4 font-serif">{x}</li>)}</ul>
      </section>

      <section className={`wrap ${gap}`}><Rise><h2 className="h-lg mb-12 text-center">Best time to visit</h2></Rise><Seasons /></section>

      <section id="enquire" className={`wrap ${gap}`}><h2 className="h-lg mb-10 text-center">Tell us your plan</h2><BookingForm /></section>

      <section className={`wrap grid gap-10 lg:grid-cols-12 ${gap}`}>
        <h2 className="h-lg lg:col-span-4">Good to know</h2>
        <div className="lg:col-span-7 lg:col-start-6">
          {faqs.map((f) => <details key={f.q} className="group border-t border-paper/15 last:border-b"><summary className="flex list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden"><h3 className="font-serif text-2xl">{f.q}</h3><svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 transition-transform duration-500 group-open:rotate-45" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M12 4v16M4 12h16" /></svg></summary><p className="max-w-[56ch] pb-6 text-mist">{f.a}</p></details>)}
        </div>
      </section>

      <section className={`wrap grid gap-10 lg:grid-cols-12 ${gap}`}>
        <div className="lg:col-span-4"><h2 className="h-lg max-w-[9ch]">Safety and consent</h2><Link href="/safety-and-consent/" className="link mt-6 inline-block py-2">Read the full guide</Link></div>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">{safety.map((s) => <li key={s} className="border-t border-paper/15 pt-4">{s}</li>)}</ul>
      </section>
    </BookingProvider>
  );
}
