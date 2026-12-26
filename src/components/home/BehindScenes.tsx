import { behindTheScenes } from "@/data/home";
import { Rise } from "../motion";
import { Scenes } from "../Scenes";

export function BehindScenes() {
  const { title, text, rows } = behindTheScenes;
  if (!rows.length) return null;
  return (
    <section className="wrap pt-32 lg:pt-48">
      <Rise className="mb-10 lg:mb-14"><h2 className="h-lg">{title}</h2><p className="lede mt-4 max-w-[38ch]">{text}</p></Rise>
      <Scenes rows={rows} />
    </section>
  );
}
