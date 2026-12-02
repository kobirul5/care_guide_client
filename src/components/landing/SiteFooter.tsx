import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const groups = [
  { heading: "Quick Links", links: [["Home", "#home"], ["Our work", "#projects"], ["Service", "#services"], ["About", "#about"]] },
  { heading: "Pages", links: [["Blog", "#journal"], ["Our team", "#team"], ["404", "/unknown-page"], ["Contact", "#contact"]] },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#050b1d] px-4 pb-8 pt-12 text-white sm:px-8 sm:pt-16">
      <div className="mx-auto max-w-6xl"><div className="grid gap-9 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.4fr]">
        <div className="max-w-xs"><Link href="#home" className="flex items-center gap-2 font-semibold"><Image src="/logo/logo.png" alt="" width={36} height={36} className="size-8 rounded-full bg-white object-contain" />Care Guide</Link><p className="mt-4 text-xs leading-5 text-white/50">Care Guide combines digital, creative, and operational solutions to help businesses grow efficiently and confidently.</p><div className="mt-4 flex gap-2">{[["LinkedIn", "in"], ["Instagram", "◎"], ["Facebook", "f"]].map(([label, icon]) => <Link aria-label={label} key={label} href="#contact" className="grid size-8 place-items-center rounded-md bg-white/10 text-xs font-semibold text-white/70 transition hover:bg-[#ff4b1f]">{icon}</Link>)}</div></div>
        {groups.map((group) => <div key={group.heading}><h3 className="text-xs font-semibold">{group.heading}</h3><ul className="mt-4 space-y-3">{group.links.map(([label, href]) => <li key={label}><Link href={href} className="text-xs text-white/50 transition hover:text-white">{label}</Link></li>)}</ul></div>)}
        <div><h3 className="text-xs font-semibold">Get in touch</h3><p className="mt-4 text-xs leading-5 text-white/50">Have questions or need a quote? We’re here to help.</p><form action="mailto:hello@careguidebd.com" className="mt-4 flex rounded-full border border-white/15 bg-white/5 p-1"><input type="email" required placeholder="Enter your email" className="min-w-0 flex-1 bg-transparent px-3 text-xs text-white outline-none placeholder:text-white/35" /><button aria-label="Send email" type="submit" className="grid size-8 shrink-0 place-items-center rounded-full bg-[#ff4b1f] text-white"><ArrowRight size={14} /></button></form><p className="mt-3 text-[10px] text-white/35">© 2026 Care Guide. All rights reserved.</p></div>
      </div><div className="landing-title relative left-1/2 mt-8 w-screen -translate-x-1/2 overflow-hidden"><p className="w-full scale-x-[1.2] whitespace-nowrap text-center text-[clamp(4rem,19vw,18rem)] font-bold leading-[.8] tracking-[-.035em] text-[#ff4b1f] [text-shadow:0_8px_14px_rgba(255,75,31,.35)]">Care Guide</p><span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#050b1d]/60 backdrop-blur-[2px]" /></div></div>
    </footer>
  );
}
