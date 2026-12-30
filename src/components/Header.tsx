"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { nav, siteName } from "@/data/site";
import { Close } from "./icons";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => { menu.current?.close(); }, [path]);
  const current = (href: string) => (path === href || `${path}/` === href ? "page" : undefined);
  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50 px-3 lg:top-5">
        <div className="bar glass mx-auto flex max-w-[72rem] items-center justify-between gap-4 rounded-full py-1.5 pl-4 pr-1.5 sm:pl-6">
          <Link href="/" aria-label={`${siteName}, home`} className="flex min-h-11 min-w-0 items-center"><Logo className="bar-logo w-36 sm:w-52" /></Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={current(n.href)} className="bar-link block rounded-full text-mist transition-colors duration-300 hover:text-paper aria-[current=page]:bg-paper/10 aria-[current=page]:text-paper">{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex shrink-0 items-center gap-1">
            <Link href="/book/" className="btn btn-book !min-h-11 !px-4 text-base sm:!px-5">Book a Safari</Link>
            <button onClick={() => menu.current?.showModal()} aria-label="Open menu" className="grid h-11 w-11 place-items-center rounded-full lg:hidden">
              <svg viewBox="0 0 24 24" className="h-6 w-6" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M4 9h16M4 15h16" /></svg>
            </button>
          </div>
        </div>
      </header>
      <dialog ref={menu} data-lenis-prevent aria-label="Menu" className="h-dvh w-screen bg-night/90 backdrop-blur-xl">
        <div className="flex min-h-full flex-col justify-between p-6">
          <div className="flex items-center justify-between"><Logo className="w-52" />
            <button onClick={() => menu.current?.close()} aria-label="Close menu" className="grid h-12 w-12 place-items-center rounded-full border border-paper/20"><Close /></button>
          </div>
          <ul className="py-8">
            {nav.map((n) => <li key={n.href}><Link href={n.href} onClick={() => menu.current?.close()} aria-current={current(n.href)} className="menu-link"><span>{n.label}</span></Link></li>)}
          </ul>
          <Link href="/book/" onClick={() => menu.current?.close()} className="btn btn-book w-full">Book a Safari</Link>
        </div>
      </dialog>
    </>
  );
}
