"use client";
import { useRef, type ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

const slow = [0.2, 0.7, 0.1, 1] as const;

export function MotionRoot({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Text and small blocks: a short lift that never holds up reading. */
export function Rise({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div data-reveal className={className} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -6% 0px" }} transition={{ duration: 0.65, delay, ease: slow }}>
      {children}
    </m.div>
  );
}

/** Photos: the frame opens slowly while the picture settles, then drifts as you scroll. */
export function RevealPhoto({ children, className = "", drift = true, delay = 0 }: { children: ReactNode; className?: string; drift?: boolean; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], drift ? ["-5%", "5%"] : ["0%", "0%"]);
  return (
    <m.div ref={ref} className={`relative overflow-hidden ${className}`} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.12 }}>
      <m.div data-reveal className="absolute inset-0 overflow-hidden" variants={{ hide: { clipPath: "inset(14% 9% 14% 9% round 6px)", opacity: 0.0 }, show: { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1 } }} transition={{ duration: 1.5, delay, ease: slow }}>
        <m.div data-reveal className={`absolute inset-x-0 ${drift ? "-inset-y-[6%] [--tag:11.5%]" : "inset-y-0"}`} style={{ y }}>
          <m.div data-reveal className="relative h-full w-full" variants={{ hide: { scale: 1.12 }, show: { scale: 1 } }} transition={{ duration: 2.1, delay, ease: slow }}>
            {children}
          </m.div>
        </m.div>
      </m.div>
    </m.div>
  );
}

/** Home background: dawn mist, then deep forest, then a night sky. */
export function Sky() {
  const { scrollYProgress: p } = useScroll();
  const dawn = useTransform(p, [0, 0.3], [1, 0]);
  const forest = useTransform(p, [0.05, 0.32, 0.6, 0.86], [0, 1, 1, 0]);
  const night = useTransform(p, [0.62, 0.9], [0, 1]);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-night">
      <m.div className="absolute inset-0" style={{ opacity: dawn, background: "linear-gradient(180deg,#46564b 0%,#2f3e35 55%,#1d2a22 100%)" }} />
      <m.div className="absolute inset-0" style={{ opacity: forest, background: "radial-gradient(120% 90% at 75% 0%,#1d3024 0%,#101b14 50%,#080d0a 100%)" }} />
      <m.div className="absolute inset-0" style={{ opacity: night }}>
        <svg className="h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1000 700">
          {STARS.map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} opacity={o} fill="#e9efe2" />)}
        </svg>
      </m.div>
    </div>
  );
}
const STARS = (() => {
  let s = 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 90 }, () => [Math.round(r() * 1000), Math.round(r() * 700), +(0.35 + r() ** 5 * 1.1).toFixed(2), +(0.2 + r() * 0.6).toFixed(2)]);
})();
