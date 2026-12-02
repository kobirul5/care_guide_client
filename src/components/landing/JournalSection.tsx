import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { journalItems, photo } from "./content";

export default function JournalSection() {
  return (
    <section id="journal" className="bg-[#e6e7e9] px-4 py-20 sm:px-8 sm:py-28"><div className="mx-auto max-w-6xl"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><SectionHeading label="Our Journal" title="Insights That Inspire Growth" /><Link href="#contact" className="mb-10 inline-flex items-center gap-3 self-start rounded-full bg-[#ff4b1f] py-2 pl-5 pr-2 text-xs font-semibold text-white sm:mb-14">Read All Blogs <span className="grid size-7 place-items-center rounded-full bg-white text-[#ff4b1f]"><ArrowUpRight size={14} /></span></Link></div>
      <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{journalItems.map((item) => <Link href="#contact" key={item.title} className="group"><div className="aspect-[1.55/1] overflow-hidden rounded-xl bg-neutral-200"><img src={photo(item.image, 800)} alt="" className="size-full object-cover transition duration-500 group-hover:scale-105" /></div><p className="mt-3 text-[10px] uppercase tracking-wide text-[#ff4b1f]">{item.category}</p><h3 className="mt-1 text-sm font-semibold text-[#172033]">{item.title}</h3><p className="mt-1 text-xs leading-5 text-neutral-500">One fundamental principle that helps businesses create clarity and meaningful growth.</p></Link>)}</div>
    </div></section>
  );
}
