import Link from "next/link";
import { instagramUrl, nav, /* policies, */ site, siteName } from "@/data/site";
import { safariTypes } from "@/data/safaris";
import { helloMessage, whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./Logo";

const a = "inline-block py-1.5 text-mist transition-colors duration-300 hover:text-paper";
/** Shown as icons. A contact left empty in site.ts is simply not shown here. */
const contacts = [
  { label: "WhatsApp", href: whatsappLink(helloMessage), icon: <WhatsAppIcon />, out: true },
  { label: `Call ${site.phone}`, href: site.phone && `tel:${site.phone.replace(/[^+\d]/g, "")}`, icon: <PhoneIcon /> },
  { label: `Email ${site.email}`, href: site.email && `mailto:${site.email}`, icon: <MailIcon /> },
  { label: `Instagram, @${site.instagram}`, href: instagramUrl, icon: <InstagramIcon />, out: true },
].filter((c) => c.href);

export function Footer() {
  return (
    <footer className="relative mt-24 px-3 pb-3">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(45%_80%_at_18%_75%,#18251c,transparent),radial-gradient(40%_70%_at_88%_55%,#111b15,transparent)]" />
      <div className="glass rounded-[1.75rem] px-6 py-12 text-center lg:px-14 lg:py-16">
        <Logo variant="full" className="mx-auto w-full max-w-80" />
        <p className="mt-7 text-balance font-serif text-2xl leading-snug">{site.tagline}</p>
        <div className="mx-auto mt-10 grid max-w-md grid-cols-2 divide-x divide-paper/12">
          <nav aria-label="Pages"><ul>{nav.map((n) => <li key={n.href}><Link className={a} href={n.href}>{n.label}</Link></li>)}</ul></nav>
          <nav aria-label="Safaris"><ul>{safariTypes.map((t) => <li key={t.id}><Link className={a} href={`/book/?type=${t.id}#enquire`}>{t.name} safaris</Link></li>)}</ul></nav>
        </div>
        <ul aria-label="Contact" className="mt-10 flex justify-center gap-3">
          {contacts.map((c) => <li key={c.label}><a href={c.href} aria-label={c.label} title={c.label} {...(c.out && { target: "_blank", rel: "noopener" })} className="grid h-12 w-12 place-items-center rounded-full border border-paper/20 text-mist transition-[color,border-color,translate] duration-500 ease-slow hover:-translate-y-1 hover:border-amber/60 hover:text-amber">{c.icon}</a></li>)}
        </ul>
        {/* Policy links, hidden for now. To bring them back, uncomment this list and the "policies" import above.
        <ul className="mt-12 flex flex-wrap justify-center gap-x-7 border-t border-paper/12 pt-6 text-base">
          {policies.map((p) => <li key={p.href}><Link className={a} href={p.href}>{p.label}</Link></li>)}
        </ul>
        */}
        <p className="mt-10 border-t border-paper/12 pt-6 text-base max-sm:px-10 text-mist">© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
        <p className="mt-1 text-base text-mist max-sm:px-10">Designed by Designshi (Devanshi&nbsp;Sharma)</p>
      </div>
    </footer>
  );
}
