import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { photo } from "./content";

const moments = ["photo-1529156069898-49953e39b3ac", "photo-1511632765486-a01980e01a18", "photo-1527529482837-4698179dc6ce", "photo-1521737711867-e3b97375f902", "photo-1511988617509-a57c8a288659", "photo-1528605248644-14dd04022da1"];

export default function CultureSection() {
  return (
    <section className="overflow-hidden bg-[#e6e7e9] py-20 sm:py-28">
      <div className="grid grid-cols-3 gap-2 px-2 sm:grid-cols-6 sm:gap-3 sm:px-8">{moments.map((id, i) => <img key={id + i} src={photo(id, 400)} alt="Care Guide team moment" className={`h-24 w-full rounded-lg object-cover sm:h-36 ${i % 3 === 1 ? "mt-6 sm:mt-10" : ""}`} />)}</div>
      <div className="mx-auto mt-12 max-w-xl px-4 text-center"><p className="mb-3 text-xs font-medium uppercase tracking-[.15em] text-neutral-500"><span className="mr-2 text-[#ff4b1f]">●</span>Our Story</p><h2 className="text-3xl font-semibold leading-tight tracking-[-.04em] text-[#172033] sm:text-4xl">Care Guide Culture, Team Events and Company Journey</h2><p className="mx-auto mt-4 max-w-md text-sm leading-6 text-neutral-500">Get a closer look at our team culture, memorable events, and the journey behind Care Guide.</p><Link href="#contact" className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#ff4b1f] py-2 pl-5 pr-2 text-xs font-semibold text-white">Explore Our Journey <span className="grid size-7 place-items-center rounded-full bg-white text-[#ff4b1f]"><ArrowUpRight size={14} /></span></Link></div>
    </section>
  );
}
