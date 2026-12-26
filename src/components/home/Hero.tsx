"use client";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { hero } from "@/data/home";
import { Photo, imageUrl } from "../Photo";

export function Hero() {
  const clips = hero.clips;
  const count = clips.length || hero.stills.length;
  const [on, setOn] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false); // later slides wait until the page has loaded
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const go = () => setReady(true);
    if (document.readyState === "complete") go();
    else addEventListener("load", go, { once: true });
    return () => removeEventListener("load", go);
  }, []);
  useEffect(() => {
    if (!playing || !ready) return;
    const t = setTimeout(() => setOn((v) => (v + 1) % count), (clips[on]?.seconds ?? 7.5) * 1000);
    return () => clearTimeout(t);
  }, [on, playing, ready, count, clips]);
  useEffect(() => {
    box.current?.querySelectorAll("video").forEach((v, i) => { if (playing && i === on) { if (count > 1) v.currentTime = 0; v.play().catch(() => {}); } else v.pause(); });
  }, [on, playing, ready, count]);

  return (
    <section className="relative h-svh min-h-[36rem]">
      <div ref={box} className="absolute inset-x-0 top-0 h-[112%] [mask-image:linear-gradient(#000_62%,transparent)]">
        {(clips.length ? clips : hero.stills).map((s, i) => (
          <div key={i} className="hero-slide absolute inset-0 overflow-hidden bg-night" data-on={i === on} aria-hidden={i !== on}>
            {typeof s === "string" ? (
              (i === 0 || ready) && <Photo id={s} sizes="100vw" priority={i === 0} tag={false} />
            ) : (
              <>
                <video style={{ "--lift": s.lift, "--fade": s.fade, "--zoom": s.zoom, "--phone": s.focus?.[0], "--wide": s.focus?.[1] } as CSSProperties} muted loop playsInline preload={i === 0 ? "auto" : "none"} poster={i === 0 || ready ? imageUrl(s.still, 960) : undefined} className={`h-full w-full object-cover ${s.portrait ? "object-[var(--phone,60%_50%)] md:absolute md:right-0 md:w-[60%] md:object-[var(--wide,50%_45%)] clip-fade" : "object-[var(--phone,50%_50%)] md:object-[var(--wide,0%_50%)]"} ${s.lift ? "max-md:origin-top-left max-md:-translate-y-(--lift) max-md:scale-[var(--zoom,1)] max-md:[mask-image:linear-gradient(#000_70%,transparent)]" : ""}`}>
                  {(i === 0 || ready) && <>{s.mobile && <source src={asset(s.mobile)} media="(max-width: 767px)" type="video/mp4" />}{s.webm && <source src={asset(s.webm)} type="video/webm" />}<source src={asset(s.mp4)} type="video/mp4" /></>}
                </video>
              </>
            )}
            {/* Shade behind the text. Upright clips need none on wide screens, as the text sits on plain black. */}
            <div className="absolute inset-0 bg-[linear-gradient(rgb(5_7_6/.5),rgb(5_7_6/.5)_65%,rgb(5_7_6/.2))] md:hidden" />
            <div className={`absolute inset-0 bg-[linear-gradient(180deg,rgb(5_7_6/.5),transparent_28%),linear-gradient(15deg,rgb(5_7_6/.7),transparent_60%),linear-gradient(90deg,rgb(5_7_6/.78),transparent_68%)] ${typeof s !== "string" && s.portrait ? "md:hidden" : ""}`} />
          </div>
        ))}
      </div>
      <div className="wrap relative flex h-full flex-col justify-center">
        {!clips.length && <span className="glass absolute right-0 top-24 rounded-full px-3 py-2 text-sm text-mist lg:top-32">Hero clips to come</span>}
        <h1 className="h-xl hero-title max-w-[11ch]">{hero.title}</h1>
        <p className="lede mt-5 max-w-[34ch] !text-paper">{hero.text}</p>
        <div className="mt-8 flex items-center gap-3">
          <Link href="/book/" className="btn btn-book">Book a Safari</Link>
          <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause background" : "Play background"} className="glass grid h-12 w-12 place-items-center rounded-full">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>{playing ? <path d="M7 5h3.200v14H7zM13.800 5H17v14h-3.200z" /> : <path d="M8 5v14l11-7z" />}</svg>
          </button>
        </div>
      </div>
    </section>
  );
}
