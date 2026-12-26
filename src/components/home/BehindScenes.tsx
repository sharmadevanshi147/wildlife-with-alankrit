"use client";
import { asset } from "@/lib/asset";
import { useRef, useState } from "react";
import { behindTheScenes, type Scene } from "@/data/home";
import { Rise } from "../motion";
import { Photo } from "../Photo";

/** Clips and photos from the field. A video loads only when someone presses play. */
export function BehindScenes() {
  const { title, text, rows } = behindTheScenes;
  return (
    <section className="wrap pt-32 lg:pt-48">
      <Rise className="mb-10 lg:mb-14"><h2 className="h-lg">{title}</h2><p className="lede mt-4 max-w-[38ch]">{text}</p></Rise>
      {/* Wide screens: each row lines up at one height. Phones: wide clips fill the width, upright ones sit in pairs. */}
      <div className="grid grid-flow-dense grid-cols-2 gap-x-3 gap-y-6 md:flex md:flex-col lg:gap-5">
        {rows.map((row, r) => (
          <div key={r} className="contents md:flex md:gap-3 lg:gap-5">
            {row.map((s) => (
              <div key={s.caption} style={{ flex: `${s.wide ? 16 / 9 : 9 / 16} 1 0%` }} className={`min-w-0 ${s.wide ? "col-span-2" : ""}`}><Rise><SceneCard scene={s} /></Rise></div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function SceneCard({ scene }: { scene: Scene }) {
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  return (
    <figure>
      <div className={`relative overflow-hidden rounded-2xl bg-forest ${scene.wide ? "aspect-video" : "aspect-[9/16]"}`}>
        {scene.photo && <Photo id={scene.photo} sizes="(min-width:48rem) 20vw, 46vw" />}
        {scene.video && (
          <>
            <video ref={video} src={asset(`/video/${scene.video}.mp4`)} poster={asset(`/video/${scene.video}.webp`)} preload="none" muted playsInline controls={on} controlsList="nodownload noremoteplayback" disablePictureInPicture className="h-full w-full object-cover" />
            {!on && (
              <button aria-label={`Play video: ${scene.caption}`} onClick={() => { setOn(true); video.current?.play().catch(() => setOn(false)); }} className="group absolute inset-0 grid place-items-center">
                <span className="glass grid h-14 w-14 place-items-center rounded-full transition-[scale,color] duration-500 ease-slow group-hover:scale-110 group-hover:text-amber"><svg viewBox="0 0 24 24" className="ml-1 h-5 w-5" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg></span>
              </button>
            )}
          </>
        )}
      </div>
      <figcaption className="mt-3 text-base leading-snug text-mist">{scene.caption}</figcaption>
    </figure>
  );
}
