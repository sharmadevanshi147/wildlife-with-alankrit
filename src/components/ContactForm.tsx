"use client";
import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { Field, focusFirstError } from "./Field";
import { WhatsAppIcon } from "./icons";

const topics = ["A safari", "Prints", "Calendar 2027", "Something else"];
export function ContactForm() {
  const [v, set] = useState({ name: "", topic: topics[0], message: "" });
  const [tried, setTried] = useState(false);
  const [opened, setOpened] = useState(false);
  const errors = { name: v.name.trim() ? "" : "Please add your name.", message: v.message.trim() ? "" : "Please write a short message." };
  const text = `Hello, my name is ${v.name.trim()}.\nI am writing about: ${v.topic}\n\n${v.message.trim()}`;
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setTried(true);
    if (errors.name || errors.message) { focusFirstError(e.currentTarget); return; }
    window.open(whatsappLink(text), "_blank", "noopener"); setOpened(true);
  };
  return (
    <form noValidate onSubmit={submit} className="grid gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
      <Field label="Name" error={tried ? errors.name : ""}><input value={v.name} onChange={(e) => set({ ...v, name: e.target.value })} autoComplete="name" /></Field>
      <Field label="About"><select value={v.topic} onChange={(e) => set({ ...v, topic: e.target.value })}>{topics.map((t) => <option key={t}>{t}</option>)}</select></Field>
      </div>
      <Field label="Message" error={tried ? errors.message : ""}><textarea rows={5} value={v.message} onChange={(e) => set({ ...v, message: e.target.value })} /></Field>
      <div><button className="btn btn-solid w-full sm:w-auto"><WhatsAppIcon /> Continue on WhatsApp</button>
      <p role="status" className="mt-4 text-mist">{opened ? <>WhatsApp should now be open in a new tab. If not, <a className="link text-paper" href={whatsappLink(text)} target="_blank" rel="noopener">open it here</a>.</> : "Your message opens in WhatsApp. Nothing is sent until you press send there."}</p></div>
    </form>
  );
}
