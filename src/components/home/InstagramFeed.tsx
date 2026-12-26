import { PLACEHOLDER, instagramUrl, site } from "@/data/site";
import { Rise } from "../motion";
import { InstagramGrid } from "./InstagramGrid";

/** His six latest posts, straight from Instagram's own embed. New posts appear by themselves. */
export function InstagramFeed() {
  return (
    <section className="wrap grid gap-10 pt-32 lg:grid-cols-12 lg:items-center lg:pt-52">
      <Rise className="lg:col-span-4">
        <h2 className="h-lg">Fresh from the field</h2>
        <p className="lede mt-4 max-w-[34ch]">The latest posts, straight from Instagram.</p>
        <div className="mt-8">{instagramUrl ? <a href={instagramUrl} target="_blank" rel="noopener" className="btn btn-line">Follow @{site.instagram}</a> : <span className="todo">{PLACEHOLDER.instagram}</span>}</div>
      </Rise>
      {instagramUrl && <InstagramGrid src={`${instagramUrl}embed/`} title={`Latest Instagram posts by ${site.instagram}`} />}
    </section>
  );
}
