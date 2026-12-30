import { behindTheScenes } from "@/data/home";
import { Rise } from "../motion";
import { Carousel } from "../Carousel";

export function BehindScenes() {
  const { title, text, rows } = behindTheScenes;
  if (!rows.length) return null;
  return (
    <section className="pt-32 lg:pt-48">
      <Rise className="wrap centre mb-10 lg:mb-14"><h2 className="h-lg">{title}</h2><p className="lede mt-4 max-w-[38ch] text-balance">{text}</p></Rise>
      <Rise><Carousel scenes={rows.flat()} label={title} /></Rise>
    </section>
  );
}
