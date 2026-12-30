"use client";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { hero, type HeroClip } from "@/data/home";
import { Photo, imageUrl } from "../Photo";

const FADE = 2.4; // seconds, the same as .hero-slide in globals.css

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
  const next = useCallback(() => { setLast(on); setOn((on + 1) % count); }, [on, count]);
  useEffect(() => { // a clip says itself when it is done, a still waits its time
    if (!run || !ready || clips.length) return;
    const t = setTimeout(next, 7500);
    return () => clearTimeout(t);
  }, [run, ready, next, clips]);

  return (
    <section className="relative h-svh min-h-[36rem]">
      <div ref={box} className="absolute inset-0 isolate">
        {(clips.length ? clips : hero.stills).map((s, i) => {
          // Only the clip on screen, the one leaving and the one coming next exist. The rest take no memory.
          const here = i === on || (ready && (i === last || i === (on + 1) % count));
          return (
            <div key={i} className="hero-slide clip-box absolute inset-0 overflow-hidden bg-canopy" data-on={i === on} aria-hidden={i !== on}>
              {here && (typeof s === "string"
                ? <><Photo id={s} sizes="100vw" priority={i === 0} tag={false} /><Shade /></>
                : <Clip clip={s} on={i === on} run={run} onDone={ready ? next : undefined} />)}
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

function Clip({ clip: s, on, run, onDone }: { clip: HeroClip; on: boolean; run: boolean; onDone?: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (!run) return v.pause();
    if (!on) { // keeps moving while it fades out, so it never freezes on screen
      const t = setTimeout(() => v.pause(), FADE * 1000 + 200);
      return () => clearTimeout(t);
    }
    if (s.rate) v.playbackRate = s.rate;
    v.play().catch(() => {});
  }, [on, run, s.rate]);
  useEffect(() => { // hands over early enough for the fade to finish before the clip does
    const v = video.current;
    if (!v || !on || !run || !onDone) return;
    const rate = s.rate ?? 1;
    let waited = 0;
    const t = setInterval(() => {
      waited += 0.2;
      const end = Math.min((s.seconds ?? 7.5) * rate, (v.duration || 99) - (FADE + 0.3) * rate);
      if (v.currentTime >= end || waited > 16) onDone();
    }, 200);
    return () => clearInterval(t);
  }, [on, run, onDone, s.rate, s.seconds]);

  const w = s.wide;
  const lift = s.whole ? "clip-whole" : s.lift ? "max-md:-top-(--lift) max-md:h-[calc(100%+var(--lift))]" : "";
  const vars = { "--lift": s.lift, "--phone": s.focus?.[0], "--wide": s.focus?.[1], "--left": s.whole } as CSSProperties;
  const film = (
    <video ref={video} muted playsInline preload="auto" poster={s.frame ? undefined : imageUrl(s.still, 1600)} onPlaying={() => setStarted(true)}
      style={{ ...vars, ...(s.frame ? framing(s.frame, s.focus?.[1]) : {}), ...(w ? { "--x": w.x / w.size[0], "--y": w.y, "--t": (w.top ?? 0) / w.size[1], "--soft": `${w.soft * 100}%`, "--h": (w.height ?? w.size[1]) / w.size[1] } : {}) } as CSSProperties}
      className={`relative h-full w-full object-cover object-[var(--phone,50%_50%)] ${s.frame ? "clip-framed" : ""} ${w ? `clip-in ${w.top ? "clip-float" : ""}` : "md:object-[var(--wide,0%_50%)]"} ${lift}`}>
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
