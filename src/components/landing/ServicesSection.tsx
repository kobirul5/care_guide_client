import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { photo, services } from "./content";

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Service" title="Back Office Support & Digital Technology Under One Team" description="At Care Guide, we help businesses streamline operations, boost productivity, and grow through a full range of digital, creative, and support services — delivered with care." />
        <div className="space-y-4">
          {services.map((service, index) => <article key={service.number} className={`grid gap-5 rounded-xl border p-3 sm:grid-cols-[minmax(180px, .85fr)_1.3fr_auto] sm:items-center sm:gap-7 sm:p-4 ${index === 0 ? "border-[#ffb59f] bg-[#ffc2b1]" : "border-neutral-200 bg-white"}`}>
            <img src={photo(service.image, 700)} alt="" className="h-48 w-full rounded-lg object-cover sm:h-40" />
            <div className="py-1"><h3 className="max-w-xs text-lg font-semibold leading-tight tracking-tight text-[#172033]">{service.title}</h3><p className="mt-2 max-w-md text-xs leading-5 text-neutral-600">{service.description}</p><Link href="#contact" className={`mt-3 inline-flex items-center gap-2 rounded-full py-2 pl-4 pr-2 text-[11px] font-semibold ${index === 0 ? "bg-[#ff4b1f] text-white" : "bg-neutral-100 text-neutral-600"}`}>View All Services <span className="grid size-6 place-items-center rounded-full bg-white/80 text-[#ff4b1f]"><ArrowUpRight size={13} /></span></Link><div className="mt-4 flex flex-wrap gap-2">{service.tags.map((tag) => <span className="rounded-full border border-neutral-400/40 px-2.5 py-1 text-[9px] text-neutral-600" key={tag}>{tag}</span>)}</div></div>
            <span className={`hidden pr-2 text-5xl font-semibold tracking-tight sm:block ${index === 0 ? "text-[#ff4b1f]/30" : "text-neutral-200"}`}>{service.number}</span>
          </article>)}
        </div>
      </div>
    </section>
  );
}
