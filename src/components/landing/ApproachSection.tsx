import { photo } from "./content";
import SectionHeading from "./SectionHeading";

const steps = [
  ["01", "Understand Your Needs", "We take time to understand your business goals, challenges, and requirements before recommending the right solutions."],
  ["02", "Build the Right Approach", "We bring together skilled professionals, efficient processes, and the right technology to support your business."],
  ["03", "Deliver with Consistency", "We focus on reliable execution, clear communication, and continuous improvement as your business grows."],
  ["04", "Grow Through Partnership", "We build lasting business relationships through dependable support and shared commitment to long-term growth."],
];

export default function ApproachSection() {
  return (
    <section className="bg-[#e6e7e9] px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Why Care Guide BD" title="Your Growth Deserves a Reliable Partner." description="We bring together skilled professionals, innovative technology, and dependable support to help businesses simplify operations, improve efficiency, and grow with confidence." />
        <div className="grid gap-4 md:grid-cols-4">
          {steps.map(([number, title, description], i) => <article key={number} className="border-l border-neutral-300 pl-4 md:min-h-56">
            {i === 0 && <img src={photo("photo-1470252649378-9c29740c9fa8", 450)} alt="A calm landscape at sunrise" className="mb-5 h-28 w-full rounded-lg object-cover" />}
            <p className="text-[10px] font-semibold text-[#ff4b1f]">({number})</p><h3 className="mt-1 text-sm font-semibold leading-tight text-[#172033]">{title}</h3><p className="mt-2 text-xs leading-5 text-neutral-500">{description}</p>
          </article>)}
        </div>
        <div className="relative mt-14 overflow-hidden rounded-2xl bg-neutral-900">
          <img src={photo("photo-1511632765486-a01980e01a18", 1600)} alt="Care Guide team celebrating a milestone" className="h-[300px] w-full object-cover sm:h-[480px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-wide text-[#ff4b1f]"><span className="size-1.5 rounded-full bg-[#ff4b1f]" /> Studio reel <span className="text-neutral-400">·</span> 01:24 <span>▶</span></div>
        </div>
      </div>
    </section>
  );
}
