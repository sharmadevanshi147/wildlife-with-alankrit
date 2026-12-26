import { basePath } from "@/lib/asset";
import images from "@/data/images.generated.json";
import photos from "@/data/photos.json";

type Entry = { width: number; height: number; widths: number[]; blur: string; placeholder: boolean };
export const imageData = images as Record<string, Entry>;
const info = photos as Record<string, { alt: string; focus?: string }>;

export const isPlaceholder = (id: string) => imageData[id].placeholder;
export const photoAlt = (id: string) => (isPlaceholder(id) ? `Placeholder image. ${info[id].alt}: photo to come` : info[id].alt);
/** The smallest file that is at least this wide. */
export const imageUrl = (id: string, min: number) => {
  const w = imageData[id].widths;
  return `${basePath}/img/${id}-${w.find((x) => x >= min) ?? w[w.length - 1]}.webp`;
};

type Props = { id: string; sizes: string; className?: string; priority?: boolean; decorative?: boolean; tag?: boolean; fit?: "cover" | "contain" };

export function Photo({ id, sizes, className = "", priority, decorative, tag = true, fit = "cover" }: Props) {
  const im = imageData[id];
  const set = (ext: string) => im.widths.map((w) => `${basePath}/img/${id}-${w}.${ext} ${w}w`).join(", ");
  return (
    <>
      <picture className="contents">
        <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
        <img
          src={`${basePath}/img/${id}-${im.widths[Math.min(1, im.widths.length - 1)]}.webp`}
          srcSet={set("webp")}
          sizes={sizes}
          width={im.width}
          height={im.height}
          alt={decorative ? "" : photoAlt(id)}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          draggable={false}
          className={className || "h-full w-full"}
          style={{ objectFit: fit, objectPosition: info[id].focus, ...(fit === "cover" ? { backgroundImage: `url(${im.blur})`, backgroundSize: "cover" } : {}) }}
        />
      </picture>
      {tag && im.placeholder && <PhotoTag />}
    </>
  );
}

export function PhotoTag() {
  return (
    <span aria-hidden className="pointer-events-none absolute right-3 top-[var(--tag,0.75rem)] z-10 rounded-full bg-night/60 px-2.5 py-1 text-xs leading-none text-mist">
      Photo to come
    </span>
  );
}
