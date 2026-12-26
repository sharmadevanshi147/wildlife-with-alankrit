import { Gallery } from "@/components/prints/Gallery";
import { Rise } from "@/components/motion";
import { printSizes, rupees } from "@/data/shop";
import { meta } from "@/lib/seo";
export const metadata = meta("Prints", "Walk through a gallery of big cats, birds, reptiles and landscapes, and order a print on WhatsApp.", "/prints/");
export default function Prints() {
  return (
    <>
      <Gallery />
      <section className="wrap grid gap-12 pt-28 lg:grid-cols-12 lg:pt-44">
        <Rise className="lg:col-span-5"><h2 className="h-lg max-w-[11ch]">Take one home</h2><p className="lede mt-6 max-w-[38ch]">Open any photo, pick a size and send the order on WhatsApp. We confirm the price and delivery before you pay.</p><a href="#all-photos" className="btn btn-line mt-8">Choose a photo</a></Rise>
        <dl className="lg:col-span-6 lg:col-start-7">{printSizes.map((s) => <div key={s.size} className="flex flex-wrap items-baseline justify-between gap-4 border-t border-paper/15 py-6 last:border-b"><dt className="h-md font-serif">{s.size}</dt><dd className={s.price === null ? "text-mist" : ""}>{rupees(s.price)}</dd></div>)}</dl>
      </section>
    </>
  );
}
