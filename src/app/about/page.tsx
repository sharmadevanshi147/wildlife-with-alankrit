import { BookStrip } from "@/components/BookStrip";
import { RevealPhoto, Rise } from "@/components/motion";
import { Photo } from "@/components/Photo";
import { Scenes } from "@/components/Scenes";
import { about } from "@/data/about";
import { meta } from "@/lib/seo";

export const metadata = meta("About", "More than ten years of photographing birds and big cats across India: the story behind the camera.", "/about/");
const gap = "pt-28 lg:pt-44";

export default function About() {
  const { service, ladakh, birding, falcons, cats, water, others, cameras, why } = about;
  return (
    <>
      <section className="relative flex h-[92svh] min-h-[34rem] items-end">
        {/* Phones: he stands above the words. Wider: he stands to the right of them. */}
        <div className="about-intro absolute inset-x-0 top-0 bottom-0 md:left-auto md:w-[62%]"><Photo id="about-intro" sizes="(min-width:48rem) 75vw, 270vw" priority tag={false} /></div>
        <div className="wrap relative pb-6 lg:pb-10">
          <h1 className="h-xl max-w-[16ch] text-balance md:max-w-[12ch]">{about.title}</h1>
          <p className="lede mt-6 max-w-[42ch] !text-paper">{about.intro}</p>
        </div>
      </section>

      <section className={`wrap grid gap-12 lg:grid-cols-12 ${gap}`}>
        <Rise className="lg:col-span-5"><h2 className="h-lg max-w-[13ch] text-balance">{service.title}</h2><p className="lede mt-6 max-w-[40ch]">{service.text}</p></Rise>
        <dl className="lg:col-span-6 lg:col-start-7">
          {service.jobs.map((j) => <Rise key={j.place} className="border-t border-paper/15 py-7 last:border-b"><dt className="h-md font-serif">{j.place}</dt><dd className="mt-1 text-mist">{j.learned}</dd></Rise>)}
        </dl>
      </section>

      <section className={gap}>
        <Rise className="wrap grid gap-5 lg:grid-cols-12"><h2 className="h-lg lg:col-span-6">{ladakh.title}</h2><p className="lede max-w-[46ch] lg:col-span-5 lg:col-start-8">{ladakh.text}</p></Rise>
      </section>

      <section className={`wrap ${gap}`}>
        <Rise className="centre"><h2 className="h-lg text-balance">{birding.title}</h2></Rise>
        <RevealPhoto className="mt-14 aspect-[3/2] rounded-2xl lg:aspect-[2/1]"><Photo id="about-flamingos" sizes="92vw" /></RevealPhoto>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {birding.stops.map((s, i) => <Rise key={s.name} delay={i * 0.08} className="border-t border-paper/15 pt-6"><h3 className="h-md">{s.name}</h3><p className="mt-3 max-w-[44ch] text-mist">{s.text}</p></Rise>)}
        </div>
        <div className="mt-14 lg:mt-20"><Scenes rows={birding.clips} /></div>
      </section>

      <section className={`wrap grid items-center gap-12 lg:grid-cols-12 ${gap}`}>
        <Rise className="lg:col-span-4"><h2 className="h-lg text-balance">{falcons.title}</h2><p className="lede mt-6">{falcons.text}</p></Rise>
        <RevealPhoto className="aspect-[3/2] rounded-2xl lg:col-span-8"><Photo id="about-lonavala" sizes="(min-width:64rem) 60vw, 92vw" /></RevealPhoto>
      </section>

      <section className={gap}>
        <div className="relative">
          <RevealPhoto className="h-[80svh] lg:h-svh"><Photo id="about-ranthambore" sizes="100vw" /></RevealPhoto>
          <div className="absolute inset-0 flex items-end bg-[linear-gradient(transparent_20%,rgb(5_7_6/.9))]">
            <Rise className="wrap flex flex-wrap items-end justify-between gap-8 pb-10 lg:pb-16">
              <div><h2 className="h-lg">{cats.title}</h2><p className="lede mt-4 max-w-[42ch]">{cats.text}</p></div>
              <dl className="flex gap-10">{cats.stats.map((s) => <div key={s.label} className="flex flex-col"><dt className="max-w-[12ch] text-mist">{s.label}</dt><dd className="order-first font-serif text-7xl leading-none lg:text-8xl">{s.n}</dd></div>)}</dl>
            </Rise>
          </div>
        </div>
        <div className="wrap mt-6 grid gap-6 md:grid-cols-12">
          <figure className="md:col-span-4"><RevealPhoto className="aspect-[4/5] rounded-2xl md:aspect-auto md:h-[24rem] lg:h-[34rem]"><Photo id="about-jhalana" sizes="(min-width:64rem) 30vw, 92vw" /></RevealPhoto><figcaption className="mt-3 text-mist">At the gate of Jhalana, leopard country</figcaption></figure>
          <figure className="md:col-span-8"><RevealPhoto className="aspect-[3/2] rounded-2xl md:aspect-auto md:h-[24rem] lg:h-[34rem]"><Photo id="about-central" sizes="(min-width:64rem) 60vw, 92vw" /></RevealPhoto><figcaption className="mt-3 text-mist">Central India</figcaption></figure>
        </div>
        <div className="wrap mt-12 lg:mt-16"><Scenes rows={cats.clips} /></div>
      </section>

      <section className={`wrap ${gap}`}>
        <Rise className="centre mb-10 lg:mb-14"><h2 className="h-lg">{water.title}</h2><p className="lede mt-4 max-w-[46ch]">{water.text}</p></Rise>
        <Scenes rows={water.clips} />
      </section>

      <section className={`wrap ${gap}`}>
        <Rise className="centre mb-10 lg:mb-14"><h2 className="h-lg">{others.title}</h2><p className="lede mt-4 max-w-[46ch]">{others.text}</p></Rise>
        <Scenes rows={others.clips} />
      </section>

      <section className={`wrap grid items-center gap-12 lg:grid-cols-12 ${gap}`}>
        <div className="lg:col-span-7">
        <Rise><h2 className="h-lg mb-10 max-w-[14ch]">{cameras.title}</h2></Rise>
        <ul>{cameras.list.map((c) => <li key={c.name}><Rise className="flex flex-wrap items-baseline justify-between gap-x-8 border-t border-paper/15 py-5"><span className="font-serif text-[clamp(1.8rem,1.3rem+2vw,3.2rem)] leading-tight">{c.name}</span><span className="text-mist">{c.note}</span></Rise></li>)}</ul>
        </div>
        <RevealPhoto className="aspect-[4/5] rounded-2xl lg:col-span-5"><Photo id="about-cameras" sizes="(min-width:64rem) 40vw, 92vw" /></RevealPhoto>
      </section>

      <section className={`wrap ${gap}`}>
        <Rise className="centre"><h2 className="h-lg">{why.title}</h2><p className="lede mb-12 mt-5 max-w-[40ch]">{why.text}</p></Rise>
        <div className="grid gap-10 lg:grid-cols-3">{why.list.map((w, i) => <Rise key={w.title} delay={i * 0.08} className="border-t border-paper/15 pt-6"><h3 className="h-md">{w.title}</h3><p className="mt-3 max-w-[36ch] text-mist">{w.text}</p></Rise>)}</div>
      </section>
      <BookStrip />
    </>
  );
}
