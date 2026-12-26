import Link from "next/link";
import { closing } from "@/data/home";
import { RevealPhoto, Rise } from "./motion";
import { Photo } from "./Photo";

export function BookStrip() {
  return (
    <section className="relative mt-28 lg:mt-40">
      <RevealPhoto className="h-[88svh] min-h-[34rem]"><Photo id="closing" sizes="100vw" decorative tag={false} /></RevealPhoto>
      <div className="absolute inset-0 grid justify-items-center pt-[max(5rem,13svh)] bg-[radial-gradient(60%_45%_at_50%_30%,rgb(5_7_6/.5),transparent),linear-gradient(#050706,transparent_25%,transparent_75%,#050706)] text-center">
        <Rise className="wrap">
          <h2 className="h-lg mx-auto max-w-[17ch]">{closing.title}</h2>
          <Link href="/book/" className="btn btn-book mt-9">Book a Safari</Link>
        </Rise>
      </div>
    </section>
  );
}
