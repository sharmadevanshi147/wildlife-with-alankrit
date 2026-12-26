"use client";
import { useState, type FormEvent } from "react";
import { places, regions } from "@/data/places";
import { safariTypes } from "@/data/safaris";
import { whatsappLink } from "@/lib/whatsapp";
import { MONTHS } from "@/lib/months";
import { Field, focusFirstError } from "../Field";
import { WhatsAppIcon } from "../icons";
import { MessagePreview } from "../MessagePreview";
import { anyPlace, placeName, useBooking, type Booking } from "./state";

const day = (s: string) => new Date(`${s}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };

function compose(b: Booking) {
  const dates = b.when === "flexible" ? (b.month ? `Flexible, around ${MONTHS[+b.month - 1]}` : "Flexible, whenever is best") : b.from ? (b.to && b.to !== b.from ? `${day(b.from)} to ${day(b.to)}` : day(b.from)) : "…";
  const kids = Number(b.children);
  return [
    "Hello, I would like to book a safari.", "",
    `Name: ${b.name.trim() || "…"}`, `Phone: ${b.phone.trim() || "…"}`,
    `Safari: ${safariTypes.find((t) => t.id === b.type)?.name ?? "…"}`, `Place: ${placeName(b.place)}`, `Dates: ${dates}`,
    `Guests: ${b.adults || "…"} adult${b.adults === "1" ? "" : "s"}${kids ? `, ${kids} ${kids === 1 ? "child" : "children"} (ages ${b.ages.trim() || "…"})` : ""}`,
    ...(b.message.trim() ? ["", b.message.trim()] : []),
  ].join("\n");
}
function check(b: Booking) {
  const e: Partial<Record<keyof Booking, string>> = {};
  if (!b.name.trim()) e.name = "Please add your name.";
  if (b.phone.replace(/\D/g, "").length < 10) e.phone = "Please add a phone number with at least 10 digits.";
  if (!b.type) e.type = "Please choose a safari type.";
  if (b.when === "dates") {
    if (!b.from) e.from = "Please pick a start date, or choose flexible dates.";
    else if (b.from < today()) e.from = "This date has passed.";
    if (b.to && b.from && b.to < b.from) e.to = "The end date is before the start date.";
  }
  const adults = Number(b.adults), kids = Number(b.children);
  if (!Number.isInteger(adults) || adults < 1) e.adults = "At least one adult is needed.";
  if (!Number.isInteger(kids) || kids < 0) e.children = "Please enter 0 or more.";
  if (kids > 0) {
    const ages = b.ages.match(/\d+/g)?.map(Number) ?? [];
    if (!ages.length) e.ages = "Please add the children's ages.";
    else if (ages.some((a) => a > 17)) e.ages = "Please count anyone aged 18 or over as an adult.";
    else if (b.type === "school" && ages.some((a) => a < 10)) e.ages = "School safaris are for students aged 10 and over.";
  }
  if (!b.consent) e.consent = "Please tick this box to continue.";
  return e;
}

export function BookingForm() {
  const { b, set } = useBooking();
  const [tried, setTried] = useState(false);
  const [opened, setOpened] = useState(false);
  const e = tried ? check(b) : {};
  const text = compose(b);
  const bind = (k: keyof Booking) => ({ name: k, value: b[k] as string, onChange: (ev: { target: { value: string } }) => set({ [k]: ev.target.value }) });
  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setTried(true);
    if (Object.keys(check(b)).length) { focusFirstError(ev.currentTarget); return; }
    window.open(whatsappLink(text), "_blank", "noopener");
    setOpened(true);
  };
  return (
    <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
      <form noValidate onSubmit={submit} className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field label="Name" error={e.name}><input {...bind("name")} autoComplete="name" /></Field>
        <Field label="Phone" error={e.phone}><input {...bind("phone")} type="tel" autoComplete="tel" /></Field>
        <Field label="Safari type" error={e.type}><select {...bind("type")}><option value="">Choose one</option>{safariTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></Field>
        <Field label="Place"><select {...bind("place")}><option value="">Not sure yet</option>{regions.map((r) => <optgroup key={r.id} label={r.name}><option value={anyPlace(r.id)}>Open to ideas</option>{places.filter((p) => p.region === r.id).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</optgroup>)}</select></Field>
        <fieldset className="sm:col-span-2">
          <legend className="mb-2">Dates</legend>
          <div className="mb-4 flex flex-wrap gap-2">
            <button type="button" className="chip" aria-pressed={b.when === "dates"} onClick={() => set({ when: "dates" })}>I have dates</button>
            <button type="button" className="chip" aria-pressed={b.when === "flexible"} onClick={() => set({ when: "flexible" })}>I am flexible</button>
          </div>
          {b.when === "dates" ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="From" error={e.from}><input {...bind("from")} type="date" /></Field>
              <Field label="To (optional)" error={e.to}><input {...bind("to")} type="date" min={b.from || undefined} /></Field>
            </div>
          ) : (
            <Field label="Around"><select {...bind("month")}><option value="">Whenever is best</option>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select></Field>
          )}
        </fieldset>
        <Field label="Adults" error={e.adults}><input {...bind("adults")} type="number" inputMode="numeric" min={1} /></Field>
        <Field label="Children" error={e.children}><input {...bind("children")} type="number" inputMode="numeric" min={0} /></Field>
        {Number(b.children) > 0 && <Field className="sm:col-span-2" label="Children's ages" hint={b.type === "school" ? "School safaris are for ages 10 and over. An age range is fine." : "For example: 8, 12"} error={e.ages}><input {...bind("ages")} /></Field>}
        <Field className="sm:col-span-2" label="Message (optional)"><textarea {...bind("message")} rows={4} /></Field>
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer gap-4">
            <input type="checkbox" checked={b.consent} onChange={(ev) => set({ consent: ev.target.checked })} aria-invalid={!!e.consent} aria-describedby={e.consent ? "consent-error" : undefined} className="mt-1 h-6 w-6 shrink-0 accent-[#8fa586]" />
            <span className="max-w-[52ch] text-mist">I agree to share these details on WhatsApp so you can plan my safari. If I have added children&apos;s ages, I am their parent, guardian or teacher.</span>
          </label>
          {e.consent && <p id="consent-error" className="mt-2 text-base text-[#f5ab9f]">{e.consent}</p>}
        </div>
        <div className="sm:col-span-2">
          <button className="btn btn-book w-full sm:w-auto"><WhatsAppIcon /> Continue on WhatsApp</button>
          <p role="status" className="mt-4 text-mist">{opened && <>WhatsApp should now be open in a new tab. If not, <a className="link text-paper" href={whatsappLink(text)} target="_blank" rel="noopener">open it here</a>.</>}</p>
        </div>
      </form>
      <aside className="max-lg:hidden"><div className="sticky top-32"><MessagePreview text={text} /></div></aside>
    </div>
  );
}
