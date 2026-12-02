"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Home", "/#home"],
  ["About Us", "/#about"],
  ["Services", "/#services"],
  ["Our Team", "/#team"],
  ["Blog", "/#journal"],
  ["Contact", "/#contact"],
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8 sm:pt-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/70 bg-white/90 px-4 py-2.5 shadow-[0_12px_40px_rgba(20,28,42,.06)] backdrop-blur-xl sm:px-6">
        <Link
          href="/#home"
          aria-label="Care Guide home"
          className="flex items-center gap-2 font-semibold tracking-tight text-[#172033]"
        >
          <Image
            src="/logo/logo.png"
            alt="Care Guide"
            width={36}
            height={36}
            className="size-8 object-contain"
          />
          <span className="text-sm">Care Guide</span>
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="text-[11px] font-medium text-neutral-600 transition hover:text-[#ff4b1f]"
            >
              {label}
            </Link>
          ))}
        </div>
        <Link
          href="/coming-soon"
          className="hidden rounded-full bg-[#ff4b1f] px-5 py-2.5 text-[11px] font-semibold text-white transition hover:bg-[#e93b12] sm:inline-flex"
        >
          Book a call <span className="ml-2">↗</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-9 place-items-center rounded-full bg-neutral-100 text-neutral-800 lg:hidden"
        >
          {open ? <X size={17} /> : <Menu size={17} />}
        </button>
      </nav>
      {open && (
        <div className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-3xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur-xl lg:hidden">
          {links.map(([label, href]) => (
            <Link
              onClick={() => setOpen(false)}
              key={label}
              href={href}
              className="rounded-xl px-4 py-3 text-sm text-neutral-700 hover:bg-neutral-50"
            >
              {label}
            </Link>
          ))}
          <Link
            onClick={() => setOpen(false)}
            href="/coming-soon"
            className="mt-1 rounded-xl bg-[#ff4b1f] px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Book a call
          </Link>
        </div>
      )}
    </header>
  );
}
