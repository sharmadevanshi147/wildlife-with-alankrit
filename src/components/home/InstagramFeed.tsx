import { PLACEHOLDER, instagramUrl, site } from "@/data/site";
import { Rise } from "../motion";

/** His six latest posts, straight from Instagram's own embed. New posts appear by themselves. */
export function InstagramFeed() {
  return (
    <section className="wrap grid gap-10 pt-32 lg:grid-cols-12 lg:items-center lg:pt-52">
      <Rise className="lg:col-span-4">
        <h2 className="h-lg">Fresh from the field</h2>
        <p className="lede mt-4 max-w-[34ch]">The latest posts, straight from Instagram.</p>
        <div className="mt-8">{instagramUrl ? <a href={instagramUrl} target="_blank" rel="noopener" className="btn btn-line">Follow @{site.instagram}</a> : <span className="todo">{PLACEHOLDER.instagram}</span>}</div>
      </Rise>
      {instagramUrl && (
        <div className="@container lg:col-span-8">
          {/* Two rows of three square posts, plus Instagram's own header and footer. */}
          <iframe src={`${instagramUrl}embed/`} title={`Latest Instagram posts by ${site.instagram}`} loading="lazy" scrolling="no" className="block h-[calc(66.67cqw+15rem)] w-full rounded-2xl border border-paper/12 bg-white" />
        </div>
      )}
    </section>
  );
}
