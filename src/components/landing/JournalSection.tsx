import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { journalItems, photo } from "./content";

export default function JournalSection() {
  return (
    <section id="journal" className="bg-[#e6e7e9] px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            label="Our Journal"
            title="Insights That Inspire Growth"
          />
          <Link
            href="/coming-soon"
            className="mb-10 inline-flex items-center gap-3 self-start rounded-full bg-[#ff4b1f] py-2 pl-5 pr-2 text-xs font-semibold text-white sm:mb-14"
          >
            Read All Blogs{" "}
            <span className="grid size-7 place-items-center rounded-full bg-white text-[#ff4b1f]">
              <ArrowUpRight size={14} />
            </span>
          </Link>
        </div>
        <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {journalItems.map((item) => (
            <article key={item.title}>
              <div className="relative aspect-[1.45/1] overflow-hidden rounded-2xl bg-neutral-200">
                <Image
                  src={photo(item.image, 800)}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-tight tracking-[-.025em] text-[#141b2c] sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#5d6270]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
