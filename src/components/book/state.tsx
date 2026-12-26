"use client";
import { useSearchParams } from "next/navigation";
import { createContext, Suspense, useContext, useEffect, useState, type ReactNode } from "react";
import { places, regions, type Region } from "@/data/places";
import { safariTypes } from "@/data/safaris";

export type Booking = { name: string; phone: string; type: string; place: string; when: "dates" | "flexible"; from: string; to: string; month: string; adults: string; children: string; ages: string; message: string; consent: boolean };
const empty: Booking = { name: "", phone: "", type: "", place: "", when: "dates", from: "", to: "", month: "", adults: "2", children: "0", ages: "", message: "", consent: false };

type Ctx = { b: Booking; set: (p: Partial<Booking>) => void; region: Region | "all"; setRegion: (r: Region | "all") => void };
const C = createContext<Ctx>(null!);
export const useBooking = () => useContext(C);

export const anyPlace = (r: Region) => `any:${r}`;
export const placeName = (v: string) => (v.startsWith("any:") ? `Open to ideas (${regions.find((r) => anyPlace(r.id) === v)?.name})` : (places.find((p) => p.id === v)?.name ?? "Not sure yet"));

/** Reads choices made on other pages from the link, e.g. /book/?type=birding&month=11 */
function FromLink() {
  const q = useSearchParams();
  const { set, setRegion } = useBooking();
  useEffect(() => {
    const p: Partial<Booking> = {};
    const type = q.get("type"), wish = q.get("wish"), month = Number(q.get("month")), guests = Number(q.get("guests"));
    if (safariTypes.some((t) => t.id === type)) p.type = type!;
    const region = regions.find((r) => r.id === wish);
    if (region) { p.place = anyPlace(region.id); setRegion(region.id); }
    if (q.has("month")) { p.when = "flexible"; p.month = month >= 1 && month <= 12 ? String(month) : ""; }
    if (guests >= 1 && guests <= 60) p.adults = String(guests);
    if (Object.keys(p).length) set(p);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);
  return null;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [b, setB] = useState(empty);
  const [region, setRegion] = useState<Region | "all">("all");
  return (
    <C.Provider value={{ b, set: (p) => setB((v) => ({ ...v, ...p })), region, setRegion }}>
      <Suspense><FromLink /></Suspense>
      {children}
    </C.Provider>
  );
}
