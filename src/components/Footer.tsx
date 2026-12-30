import Link from "next/link";
import { designer, instagramUrl, nav, photoNotice, /* policies, */ site, siteName } from "@/data/site";
import { helloMessage, whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./Logo";
import { Photo } from "./Photo";

const a = "inline-block py-2 text-paper/85 transition-colors duration-300 hover:text-amber";
/** Shown as buttons. A contact left empty in site.ts is simply not shown here. */
const contacts = [
  { label: "WhatsApp", text: "WhatsApp", href: whatsappLink(helloMessage), icon: <WhatsAppIcon />, out: true },
  { label: `Call ${site.phone}`, text: site.phone, href: site.phone && `tel:${site.phone.replace(/[^+\d]/g, "")}`, icon: <PhoneIcon /> },
  { label: `Email ${site.email}`, text: "Email", href: site.email && `mailto:${site.email}`, icon: <MailIcon /> },
  { label: `Instagram, @${site.instagram}`, text: "Instagram", href: instagramUrl, icon: <InstagramIcon />, out: true },
].filter((c) => c.href);

export function Footer() {
  return (
    <footer className="relative isolate mt-24 overflow-hidden pt-28 pb-10 text-center lg:pt-36">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Photo id="about-lake" sizes="100vw" decorative tag={false} />
        <div className="absolute inset-0 bg-[linear-gradient(#050706,rgb(6_14_10/.8)_38%,rgb(6_14_10/.72)_60%,rgb(5_9_7/.94))]" />
      </div>
      <div className="wrap">
        <Logo variant="full" className="mx-auto w-full max-w-72 lg:max-w-80" />
        <nav aria-label="Pages" className="mt-9">
          <ul className="mx-auto flex max-w-68 flex-wrap justify-center gap-x-7 gap-y-1 md:max-w-none lg:gap-x-10">{nav.map((n) => <li key={n.href}><Link className={a} href={n.href}>{n.label}</Link></li>)}</ul>
        </nav>
        <ul aria-label="Contact" className="mx-auto mt-7 grid max-w-sm grid-cols-2 gap-3 md:flex md:max-w-none md:justify-center">
          {contacts.map((c) => <li key={c.label}><a href={c.href} aria-label={c.label} {...(c.out && { target: "_blank", rel: "noopener" })} className="glass flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-2 text-[.9rem] [&_svg]:shrink-0 md:text-base transition-colors duration-300 hover:text-amber md:px-5">{c.icon}{c.text}</a></li>)}
        </ul>
        {/* Policy links, hidden for now. To bring them back, uncomment this list and the "policies" import above.
        <ul className="mt-10 flex flex-wrap justify-center gap-x-7 text-base">
          {policies.map((p) => <li key={p.href}><Link className={a} href={p.href}>{p.label}</Link></li>)}
        </ul>
        */}
        <div className="mx-auto mt-14 max-w-3xl border-t border-paper/15 pt-8 max-md:px-6">
          <p className="mx-auto max-w-[58ch] text-balance">{photoNotice}</p>
          <p className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-1 text-base text-mist max-md:px-6">
            <span>© {new Date().getFullYear()} {siteName}</span>
            <a href={designer.url} target="_blank" rel="noopener" className="underline decoration-paper/30 underline-offset-4 transition-colors duration-300 hover:text-amber">Designed by {designer.name}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
