import { site, siteName } from "@/data/site";

/** "full" includes the tagline. "nav" leaves it out, as it would be too small to read. */
export function Logo({ variant = "nav", className = "" }: { variant?: "full" | "nav"; className?: string }) {
  const full = variant === "full";
  const src = full ? site.logo : site.logoNav;
  if (!src) return <span className="whitespace-nowrap font-serif text-xl leading-none">{siteName}</span>;
  return <img src={src} alt={siteName} width={full ? 1300 : 720} height={full ? 320 : 122} fetchPriority="high" className={`h-auto ${className}`} />;
}
