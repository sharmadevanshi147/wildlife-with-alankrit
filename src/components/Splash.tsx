"use client";

import { useEffect, useState } from "react";

import { Logo } from "./Logo";



/* Eight blades that tile the plane around an octagonal opening of radius 1. Scaling the group opens and closes the shutter. */

const N = 8, FAR = 90000;

const V = Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2; return [Math.cos(a), Math.sin(a)]; });

const f = (n: number) => +n.toFixed(4);

const blades = V.map((a, i) => {

  const b = V[(i + 1) % N], c = V[(i + 2) % N];

  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);

  const d1 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], d2 = [(c[0] - b[0]) / L, (c[1] - b[1]) / L];

  return `M${f(b[0])} ${f(b[1])}L${f(b[0] + d1[0] * FAR)} ${f(b[1] + d1[1] * FAR)}L${f(c[0] + (d1[0] + d2[0]) * FAR)} ${f(c[1] + (d1[1] + d2[1]) * FAR)}L${f(c[0] + d2[0] * FAR)} ${f(c[1] + d2[1] * FAR)}L${f(c[0])} ${f(c[1])}Z`;

});

const shades = ["#080b09", "#090d0a", "#0a0f0c", "#0b110d", "#0b100d", "#0a0e0b", "#090c0a", "#070a08"];



export function Splash() {

  const [gone, setGone] = useState(false);

  useEffect(() => {

    if (document.documentElement.dataset.seen) { setGone(true); return; }

    try { sessionStorage.setItem("seen", "1"); } catch {}

    const end = () => { document.documentElement.dataset.seen = "1"; setGone(true); };

    const t = setTimeout(end, 2800);

    const key = (e: KeyboardEvent) => { if (e.key === "Escape" || e.key === "Enter" || e.key === " " || e.key === "Tab") end(); };

    addEventListener("keydown", key);

    addEventListener("wheel", end, { passive: true, once: true });

    addEventListener("touchmove", end, { passive: true, once: true });

    return () => { clearTimeout(t); removeEventListener("keydown", key); removeEventListener("wheel", end); removeEventListener("touchmove", end); };

  }, []);

  if (gone) return null;

  return (

    <div className="splash" onClick={() => { document.documentElement.dataset.seen = "1"; setGone(true); }}>

      <div className="splash-back" />

      <div className="absolute inset-0 grid place-items-center"><div className="splash-logo"><Logo variant="full" className="w-[68vmin] max-w-none" /></div></div>

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" style={{ overflow: "visible" }} aria-hidden>

        <g transform="translate(50 50)">

          <g className="iris" style={{ transformOrigin: "0 0" }}>

            {blades.map((d, i) => <path key={i} d={d} fill={shades[i]} stroke="#1c2720" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}

          </g>

        </g>

      </svg>

    </div>

  );

}
