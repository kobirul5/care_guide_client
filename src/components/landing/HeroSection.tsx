import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import { photo } from "./content";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="bg-[#f0f1f3] px-4 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 text-[11px] text-neutral-500">
            <span className="flex -space-x-1.5">
              {[
                "photo-1534528741775-53994a69daeb",
                "photo-1500648767791-00dcc994a43e",
                "photo-1535713875002-d1d0cf377fde",
              ].map((id) => (
                <span
                  key={id}
                  className="size-6 rounded-full border-2 border-[#f0f1f3] bg-cover bg-center"
                  style={{ backgroundImage: `url(${photo(id, 64)})` }}
                />
              ))}
            </span>
            <Star size={12} fill="#ff4b1f" stroke="#ff4b1f" />{" "}
            <span className="font-semibold text-neutral-800">4.9</span> Rating
            from 80+ Reviews
          </div>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.055em] text-[#141c30] sm:text-6xl md:text-[68px]">
            Back Office Support &amp;
            <br />
            <span className="text-[#ff4b1f]">Digital Technology</span>
            <br />
            Partner in Bangladesh
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-neutral-500">
            Care Guide helps businesses grow with reliable back-office support,
            technology, AI automation, and digital solutions.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/coming-soon"
              className="inline-flex items-center gap-3 rounded-full bg-[#ff4b1f] py-2 pl-5 pr-2 text-xs font-semibold text-white transition hover:bg-[#e93b12]"
            >
              Start a Project{" "}
              <span className="grid size-7 place-items-center rounded-full bg-white text-[#ff4b1f]">
                <ArrowUpRight size={15} />
              </span>
            </Link>
            <Link
              href="/coming-soon"
              className="rounded-full border border-neutral-300 px-5 py-3 text-xs font-medium text-neutral-700 transition hover:border-neutral-700"
            >
              View works
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-[1.7fr_1fr]">
          <div className="relative aspect-[780/460] overflow-hidden rounded-2xl bg-neutral-300">
            <Image
              src="/home/hero/Large%20Image.png"
              alt="Care Guide team collaborating with a client"
              fill
              sizes="(max-width: 768px) 100vw, 62vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[430/460] overflow-hidden rounded-2xl bg-neutral-300">
            <Image
              src="/home/hero/Stat%20and%20Image%20Container.png"
              alt="Care Guide team planning with a client; 95 percent client retention rate"
              fill
              sizes="(max-width: 768px) 100vw, 38vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[190px] text-sm font-semibold leading-tight text-[#172033]">
            Trusted Support for
            <br />
            Growing Businesses
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold text-neutral-400">
            <span>✣ Dropluxe</span>
            <span>◈ Corelink</span>
            <span>◉ DataStack</span>
            <span>✳ BlazeCore</span>
            <span>◎</span>
          </div>
        </div>
      </div>
    </section>
  );
}
