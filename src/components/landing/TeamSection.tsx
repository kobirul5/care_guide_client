import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { photo } from "./content";

const people = [
  ["photo-1531123897727-8f129e1688ce", "Amina Rahman", "Operations Advisor"],
  ["photo-1580489944761-15a19d654956", "Nusrat Shova", "Founder & Principal Advisor"],
  ["photo-1500648767791-00dcc994a43e", "Daniel Carter", "Technology Advisor"],
  ["photo-1506794778202-cad84cf45f1d", "Farhan Ahmed", "Growth Advisor"],
];

export default function TeamSection() {
  return (
    <section id="team" className="bg-[#050b1d] px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl"><SectionHeading label="Our Teams" title="Experienced Advisors. Proven Thinkers." description="Experienced advisors committed to delivering clarity, structure, and measurable growth for every organization we work with." light />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{people.map(([image, name, role]) => <article key={name} className="group relative overflow-hidden rounded-xl bg-white/10"><img src={photo(image, 700)} alt={name} className="aspect-[.85/1] w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#ff4b1f] via-[#ff4b1f]/90 to-transparent p-4 pt-14 text-white opacity-0 transition group-hover:opacity-100"><div><h3 className="text-sm font-semibold">{name}</h3><p className="mt-1 text-[10px] text-white/75">{role}</p></div><ArrowUpRight size={18} /></div></article>)}</div>
      </div>
    </section>
  );
}
