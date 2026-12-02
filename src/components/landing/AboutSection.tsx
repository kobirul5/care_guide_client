import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { photo } from "./content";

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#e6e7e9] px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="About us"
          title="A Reliable Partner for Operations, Technology & Digital Growth"
          description="At Care Guide, we help businesses streamline operations, boost productivity, and grow through a full range of digital, creative, and support services — all delivered with speed, care, and precision."
        />
        <div className="grid gap-5 lg:grid-cols-[1fr_1.05fr_1fr] lg:items-stretch">
          <div className="flex flex-col justify-between rounded-2xl bg-white/40 p-6 sm:p-8">
            <div>
              <h3 className="text-lg font-semibold text-[#172033]">
                Business Impact
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-neutral-500">
                We have been serving in Dhaka, Bangladesh since 2022.
              </p>
              <Link
                href="/coming-soon"
                className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#ff4b1f] py-2 pl-5 pr-2 text-xs font-semibold text-white"
              >
                Learn more{" "}
                <span className="grid size-7 place-items-center rounded-full bg-white text-[#ff4b1f]">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </div>
            <div className="mt-8 flex gap-10">
              <div>
                <strong className="block text-3xl text-[#172033]">3+</strong>
                <span className="text-xs text-neutral-500">
                  Years of Industry
                  <br />
                  Experience
                </span>
              </div>
              <div>
                <strong className="block text-3xl text-[#172033]">150+</strong>
                <span className="text-xs text-neutral-500">
                  Successful Client
                  <br />
                  Engagements
                </span>
              </div>
            </div>
          </div>
          <Image
            src={photo("photo-1521737604893-d14cc237f11d", 900)}
            alt="Care Guide colleagues working together"
            width={900}
            height={600}
            sizes="(max-width: 1024px) 100vw, 35vw"
            className="h-72 w-full rounded-2xl object-cover lg:h-full"
          />
          <div className="rounded-2xl bg-white p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-[#172033]">
              Company at a Glance
            </h3>
            <ul className="mt-5 divide-y divide-neutral-100">
              {[
                "Established: 2022",
                "Headquarters: Dhaka, Bangladesh",
                "Focus: Business Support & Digital Technology",
                "Approach: People, Process & Technology",
                "Core Values: Quality, Integrity & Innovation",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 py-3 text-xs leading-5 text-neutral-600"
                >
                  <Check size={15} className="mt-0.5 shrink-0 text-[#ff4b1f]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
