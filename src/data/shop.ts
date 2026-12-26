import images from "./images.generated.json";
import photos from "./photos.json";

export type Category = "big-cats" | "birds" | "reptiles" | "landscapes";
export const categories: { id: Category; name: string }[] = [
  { id: "big-cats", name: "Big cats" },
  { id: "birds", name: "Birds" },
  { id: "reptiles", name: "Reptiles" },
  { id: "landscapes", name: "Landscapes" },
];

/** Set price to a number in rupees, e.g. 4500. null shows "Price on WhatsApp". */
export const printSizes: { size: string; price: number | null }[] = [
  { size: "12 × 18 in", price: null },
  { size: "16 × 24 in", price: null },
  { size: "24 × 36 in", price: null },
];

export const calendar = {
  /** e.g. "12 × 18 in". While empty, the size is not shown. */
  size: "",
  price: null as number | null,
};

export type Print = { id: string; title: string; category: Category; ratio: number };
type Row = { alt: string; category?: string; ratio: string };

/** Prints come from the "print-" photos in photos.json. "alt" is the title. One without a real photo yet is not shown. */
export const prints: Print[] = Object.entries(photos as Record<string, Row>)
  .filter(([id]) => id.startsWith("print-") && !(images as Record<string, { placeholder: boolean }>)[id].placeholder)
  .map(([id, p]) => {
    const [w, h] = p.ratio.split(":").map(Number);
    return { id, title: p.alt, category: p.category as Category, ratio: w / h };
  });

export const rupees = (n: number | null, empty = "Price on WhatsApp") => (n === null ? empty : `₹ ${n.toLocaleString("en-IN")}`);
