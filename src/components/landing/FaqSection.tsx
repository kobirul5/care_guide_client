"use client";

import { useState } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const faqs = [
  ["How does Care Guide help businesses grow?", "We assess your goals and operations, then bring the right people, processes, and digital tools together to help you grow sustainably."],
  ["What support does Care Guide provide?", "Our services include back-office operations, web and technology services, AI automation, digital marketing, and creative production."],
  ["Can I choose only the services I need?", "Yes. We shape a flexible plan around your priorities, team, and stage of growth."],
  ["Where is the Care Guide team based?", "Our team is based in Dhaka, Bangladesh, and supports clients across different markets."],
];

export default function FaqSection() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-white px-4 py-20 sm:px-8 sm:py-28"><div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-[.8fr_1.2fr]">
      <div className="flex flex-col justify-between rounded-2xl bg-[#e6e7e9] p-6 sm:p-9"><div><p className="mb-3 text-xs font-medium uppercase tracking-[.15em] text-neutral-500"><span className="mr-2 text-[#ff4b1f]">●</span>FAQ</p><h2 className="text-3xl font-semibold leading-tight tracking-[-.04em] text-[#172033]">Frequently Asked Questions</h2></div><p className="mt-10 text-sm leading-6 text-neutral-500">Trusted business support and technology services to help your team move forward.</p></div>
      <div className="space-y-2">{faqs.map(([question, answer], i) => <div key={question} className={`overflow-hidden rounded-xl ${active === i ? "bg-[#ff4b1f] text-white" : "bg-[#f0f1f3] text-[#172033]"}`}><button type="button" onClick={() => setActive(active === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium"><span>{question}</span><span className={`grid size-7 shrink-0 place-items-center rounded-md ${active === i ? "bg-white/20" : "bg-white"}`}><ChevronDown size={15} className={active === i ? "rotate-180" : ""} /></span></button>{active === i && <p className="max-w-xl px-5 pb-5 text-xs leading-5 text-white/85">{answer}</p>}</div>)}
        <div className="mt-3 flex flex-col gap-4 rounded-xl bg-[#e6e7e9] p-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-semibold text-[#172033]">Still have questions?</p><p className="mt-1 text-[11px] text-neutral-500">Can’t find the answer you’re looking for? We’re here to help.</p></div><Link href="#contact" className="inline-flex items-center gap-3 self-start rounded-full bg-[#ff4b1f] py-2 pl-4 pr-2 text-[11px] font-semibold text-white">Talk To An Expert <span className="grid size-6 place-items-center rounded-full bg-white text-[#ff4b1f]"><ArrowUpRight size={13} /></span></Link></div>
      </div>
    </div></section>
  );
}
