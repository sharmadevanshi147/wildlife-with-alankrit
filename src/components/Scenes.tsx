"use client";
import { useRef, useState, type PointerEvent } from "react";
import type { Scene } from "@/data/home";
import { asset } from "@/lib/asset";
import { Rise } from "./motion";
import { Photo } from "./Photo";

/**
 * Clips and photos in rows. A video loads only when someone presses play, or rests the mouse on it.
 * Wide screens: each row lines up at one height. Phones: wide clips fill the width, upright ones share a line.
 */
export function Scenes({ rows }: { rows: Scene[][] }) {
  const upright = rows.flat().filter((s) => shape(s) < 1).length;
  return (
    <div className={`grid grid-flow-dense gap-x-3 gap-y-6 md:flex md:flex-col lg:gap-5 ${["grid-cols-2", "grid-cols-1", "grid-cols-2", "grid-cols-3"][upright] ?? "grid-cols-2"}`}>
      {rows.map((row, r) => (
        <div key={r} className="contents md:flex md:gap-3 lg:gap-5">
          {row.map((s, i) => (
            <div key={i} style={{ flex: `${shape(s)} 1 0%` }} className={`min-w-0 ${shape(s) < 1 ? "" : "col-span-full"}`}><Rise><SceneCard scene={s} /></Rise></div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Width divided by height. */
const shape = (s: Scene) => s.ratio ?? (s.wide ? 16 / 9 : 9 / 16);

export function SceneCard({ scene }: { scene: Scene }) {
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false); // pressed: keeps playing, with controls
  const [peek, setPeek] = useState(false); // playing only while the mouse is over it
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  const enter = (e: PointerEvent) => {
    if (on || !scene.video || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // A short wait, so passing over a clip does not start a download.
    wait.current = setTimeout(() => video.current?.play().then(() => setPeek(true)).catch(() => {}), 120);
  };
  const leave = () => {
    clearTimeout(wait.current);
    if (on || !scene.video) return;
    setPeek(false);
    video.current?.pause();
  };
  return (
    <figure>
      <div onPointerEnter={enter} onPointerLeave={leave} style={{ aspectRatio: shape(scene) }} className="relative overflow-hidden rounded-2xl bg-forest">
        {!scene.photo && !scene.video && (
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 rounded-2xl border border-dashed border-paper/20 px-3 text-center text-base text-mist">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden><path d="M8 5v14l11-7z" /></svg>Coming soon
          </div>
        )}
        {scene.photo && <Photo id={scene.photo} sizes={shape(scene) >= 1 ? "(min-width:48rem) 72vw, 92vw" : "(min-width:48rem) 28vw, 46vw"} />}
        {scene.video && (
          <>
            <video ref={video} src={asset(`/video/${scene.video}.mp4`)} poster={asset(`/video/${scene.video}.webp`)} preload="none" muted loop={!on} playsInline controls={on} controlsList="nodownload noremoteplayback" disablePictureInPicture className="h-full w-full object-cover" />
            {!on && (
              <button aria-label={`Play video${scene.caption ? `: ${scene.caption}` : ""}`} onClick={() => { clearTimeout(wait.current); setOn(true); video.current?.play().catch(() => setOn(false)); }} className="group absolute inset-0 grid place-items-center">
                <span className={`play-dot grid h-14 w-14 place-items-center rounded-full transition-[scale,color,opacity] ${peek ? "opacity-0" : ""} duration-500 ease-slow group-hover:scale-110 group-hover:text-amber`}><svg viewBox="0 0 24 24" className="ml-1 h-5 w-5" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg></span>
              </button>
            )}
          </>
        )}
      </div>
      {scene.caption && <figcaption className="mt-3 text-base leading-snug text-mist">{scene.caption}</figcaption>}
    </figure>
  );
}
