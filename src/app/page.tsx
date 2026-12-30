import Link from "next/link";
import { CalendarShow } from "@/components/CalendarMock";
import { BookStrip } from "@/components/BookStrip";
import { BehindScenes } from "@/components/home/BehindScenes";
import { Hero } from "@/components/home/Hero";
import { InstagramFeed } from "@/components/home/InstagramFeed";
import { PrintRow } from "@/components/home/PrintRow";
import { SafariPanels } from "@/components/home/SafariPanels";
import { RevealPhoto, Rise, Sky } from "@/components/motion";
import { Photo } from "@/components/Photo";
import { Signature } from "@/components/Signature";
import { aboutTeaser, safariIntro, testimonials } from "@/data/home";
import { prints } from "@/data/shop";
import { Splash } from "@/components/Splash";
import { siteName } from "@/data/site";
import { meta } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

const home = meta("Wildlife safaris in India", "Private, group, birding, corporate and school wildlife safaris across India. Plan yours on WhatsApp.", "/");
export const metadata = { ...home, title: { absolute: `${siteName} | Wildlife safaris in India` } };

export default function Home() {
  // Cats and birds take turns along the row.
  const [cats, others] = [prints.filter((p) => p.category === "big-cats"), prints.filter((p) => p.category !== "big-cats")];
  const wall = Array.from({ length: Math.max(cats.length, others.length) }, (_, i) => [cats[i], others[i]]).flat().filter(Boolean);
  return (
    <>
      <Sky />
      <Splash />
      <Hero />

      <section className="wrap pt-32 lg:pt-48">
        <Rise className="centre mb-10 lg:mb-14"><h2 className="h-lg">{aboutTeaser.title}</h2></Rise>
        <div className="grid items-center gap-12 md:grid-cols-12">
        <RevealPhoto className="aspect-[4/5] rounded-2xl md:col-span-5"><Photo id="portrait" sizes="(min-width:64rem) 38vw, 92vw" /></RevealPhoto>
        <Rise className="md:col-span-7 lg:col-span-6 lg:col-start-7">
          {aboutTeaser.text.map((t) => <p key={t} className="lede mb-6 max-w-[46ch]">{t}</p>)}
          <div className="mt-8"><Signature /></div>
          <Link href="/about/" className="link mt-9 inline-block py-2">Read the full story</Link>
        </Rise>
        </div>
      </section>

      <section className="wrap pt-32 lg:pt-48">
        <Rise className="centre mb-10 lg:mb-14"><h2 className="h-lg text-balance">{safariIntro.title}</h2><p className="lede mt-4 max-w-[46ch] text-balance">{safariIntro.text}</p></Rise>
        <SafariPanels />
      </section>

      <BehindScenes />

      <section className="pt-36 lg:pt-56">
        <Rise className="wrap centre mb-10 lg:mb-14">
          <h2 className="h-lg">Prints for your wall</h2>
          <p className="lede mt-4 max-w-[34ch] text-balance">Pick one to see it on the gallery wall, then choose your size.</p>
        </Rise>
        <PrintRow prints={wall}><Link href="/prints/" className="btn btn-line">Enter the gallery</Link></PrintRow>
      </section>

      <section className="wrap pt-32 lg:pt-52">
        <Rise className="centre mb-10 lg:mb-14">
          <h2 className="h-lg">Calendar 2027</h2>
          <p className="lede mt-4 max-w-[36ch] text-balance">Twelve months, twelve mornings in the wild.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={whatsappLink("Hello, I would like to buy the 2027 calendar.\nCopies: 1")} target="_blank" rel="noopener" className="btn btn-solid"><WhatsAppIcon /> Buy the calendar</a>
            <Link href="/calendar-2027/" className="btn btn-line">Look inside</Link>
          </div>
        </Rise>
        <Rise><CalendarShow /></Rise>
      </section>

      {testimonials.length > 0 && (
        <section className="wrap pt-32 lg:pt-48">
          <h2 className="h-lg mb-12 text-center">From our guests</h2>
          <div className="grid gap-12 lg:grid-cols-2">
            {testimonials.map((t) => <figure key={t.name}><blockquote className="h-md font-serif">“{t.quote}”</blockquote><figcaption className="mt-5 text-mist">{t.name}, {t.trip}</figcaption></figure>)}
          </div>
        </section>
      )}

      <InstagramFeed />

      <BookStrip />
    </>
  );
}
