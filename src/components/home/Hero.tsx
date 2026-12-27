"use client";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { hero, type HeroClip } from "@/data/home";
import { Photo, imageUrl } from "../Photo";

/** Where a picture sits when it covers the hero: its size, the part to show, and which side to keep. */
const framing = (f: number[], at = "0% 50%") => {
  const [px, py] = at.split(" ").map((n) => parseFloat(n) / 100);
  return { "--fw": f[0], "--fh": f[1], "--cx": f[2], "--cy": f[3], "--cw": f[4], "--ch": f[5], "--px": px, "--py": py };
};

export function Hero() {
  const clips = hero.clips;
  const count = clips.length || hero.stills.length;
  const [on, setOn] = useState(0);
  const [last, setLast] = useState(-1); // still fading out
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false); // later slides wait until the page has loaded
  const [seen, setSeen] = useState(true); // the hero rests while it is scrolled away
  const box = useRef<HTMLDivElement>(null);
  const run = playing && seen;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const go = () => setReady(true);
    if (document.readyState === "complete") go();
    else addEventListener("load", go, { once: true });
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    if (box.current) io.observe(box.current);
    return () => { removeEventListener("load", go); io.disconnect(); };
  }, []);
  useEffect(() => {
    if (!run || !ready) return;
    const t = setTimeout(() => { setLast(on); setOn((on + 1) % count); }, (clips[on]?.seconds ?? 7.5) * 1000);
    return () => clearTimeout(t);
  }, [on, run, ready, count, clips]);

  return (
    <section className="relative h-svh min-h-[36rem]">
      <div ref={box} className="absolute inset-x-0 top-0 h-[112%] [mask-image:linear-gradient(#000_62%,transparent)]">
        {(clips.length ? clips : hero.stills).map((s, i) => {
          // Only the clip on screen, the one leaving and the one coming next exist. The rest take no memory.
          const here = i === on || (ready && (i === last || i === (on + 1) % count));
          return (
            <div key={i} className="hero-slide clip-box absolute inset-0 overflow-hidden bg-canopy" data-on={i === on} aria-hidden={i !== on}>
              {here && (typeof s === "string"
                ? <><Photo id={s} sizes="100vw" priority={i === 0} tag={false} /><Shade /></>
                : <Clip clip={s} on={i === on} run={run} />)}
            </div>
          );
        })}
      </div>
      <div className="wrap relative flex h-full flex-col justify-center">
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

function Clip({ clip: s, on, run }: { clip: HeroClip; on: boolean; run: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (!on || !run) return v.pause();
    if (s.rate) v.playbackRate = s.rate;
    v.play().catch(() => {});
  }, [on, run, s.rate]);

  const w = s.wide;
  const lift = s.lift ? "max-md:-translate-y-(--lift) max-md:[mask-image:linear-gradient(#000_70%,transparent)]" : "";
  const vars = { "--lift": s.lift, "--phone": s.focus?.[0], "--wide": s.focus?.[1] } as CSSProperties;
  const film = (
    <video ref={video} muted loop playsInline preload="auto" poster={s.frame ? undefined : imageUrl(s.still, 1600)} onPlaying={() => setStarted(true)}
      style={{ ...vars, ...(s.frame ? framing(s.frame, s.focus?.[1]) : {}), ...(w ? { "--x": w.x / w.size[0], "--y": w.y } : {}) } as CSSProperties}
      className={`relative h-full w-full object-cover object-[var(--phone,50%_50%)] ${s.frame ? "clip-framed" : ""} ${w ? "clip-in" : "md:object-[var(--wide,0%_50%)]"} ${lift}`}>
      {s.mobile && <source src={asset(s.mobile)} media="(max-width: 767px)" type="video/mp4" />}
      <source src={asset(s.mp4)} type="video/mp4" />
    </video>
  );
  return (
    <>
      {/* A framed clip shows its still from here, because the still is already cropped. It goes once the clip plays. */}
      {s.frame && !started && <img src={imageUrl(s.still, 1600)} alt="" style={{ ...vars, animation: "none" }} className={`absolute inset-0 h-full w-full object-cover object-[var(--phone,50%_50%)] md:object-[var(--wide,0%_50%)] ${lift}`} />}
      {w ? (
        <div className="clip-wide absolute inset-0" style={framing([...w.size, 0, 0, ...w.size], s.focus?.[1] ?? "100% 50%") as CSSProperties}>
          <picture><source media="(min-width: 48rem)" srcSet={imageUrl(w.photo, 1600)} /><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="" style={{ animation: "none" }} className="absolute inset-0 h-full w-full max-md:hidden" /></picture>
          {film}
        </div>
      ) : film}
      <Shade colour={w?.shade} />
    </>
  );
}

/** Shade behind the text, in the clip's own dark tone, so it never turns muddy. */
function Shade({ colour = "8 18 12" }: { colour?: string }) {
  return (
    <div aria-hidden style={{ "--shade": colour } as CSSProperties}>
      <div className="absolute inset-0 bg-[linear-gradient(rgb(8_18_12/.5),rgb(8_18_12/.5)_65%,rgb(8_18_12/.2))] md:hidden" />
      <div className="hero-shade absolute inset-0" />
    </div>
  );
}
