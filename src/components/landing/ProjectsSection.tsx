import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { projectItems } from "./content";

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#050b1d] px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Project"
          title="Explore Our Work & Digital Solutions."
          light
        />
        <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {projectItems.map((project) => (
            <Link href="/coming-soon" key={project.title} className="group">
              <div className="relative aspect-[1.35/1] overflow-hidden rounded-lg border border-white/15 bg-white/10 p-2.5 transition group-hover:border-[#ff4b1f]">
                <div className="relative size-full overflow-hidden rounded-md bg-[#e7e8ea]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="size-full object-cover transition-[transform,filter] duration-500 ease-out group-hover:scale-105 group-hover:blur-[2px] group-focus-visible:scale-105 group-focus-visible:blur-[2px] group-active:scale-105 group-active:blur-[2px]"
                  />
                </div>
                <span className="pointer-events-none absolute inset-2.5 rounded-md bg-black/10 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100" />
                <span className="pointer-events-none absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 scale-75 place-items-center rounded-full bg-[#ff4b1f] text-white opacity-0 shadow-xl transition-[opacity,transform] duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 group-active:scale-100 group-active:opacity-100">
                  <ArrowUpRight size={22} />
                </span>
              </div>
              <div className="mt-3 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-white/45">
                    Care Guide <span className="mx-1 text-[#ff4b1f]">·</span>
                    {project.type}
                  </p>
                </div>
                <ArrowUpRight
                  size={15}
                  className="mt-1 text-white/40 transition group-hover:text-[#ff4b1f]"
                />
              </div>
              <p className="mt-2 max-w-sm text-[11px] leading-5 text-white/45">
                Thoughtful digital experiences that help ambitious businesses
                move forward.
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
