import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#08090c] bg-cover bg-center px-4 py-24 text-center sm:px-8 sm:py-32"
      style={{ backgroundImage: "url('/home/Stronger_Future.png')" }}
    >
      <div className="absolute inset-0 -z-10 bg-black/10" />
      <div className="relative mx-auto max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[.18em] text-white/50">
          Let’s build something meaningful
        </p>
        <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-.05em] text-white sm:text-6xl">
          Ready to build a smarter,
          <br />
          stronger <span className="text-[#ff4b1f]">future</span> for your
          business?
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-white/55">
          Partner with Care Guide for reliable business support, creative
          solutions, and innovative technology that help your business move
          forward.
        </p>
        <Link
          href="/coming-soon"
          className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#ff4b1f] py-2 pl-5 pr-2 text-xs font-semibold text-white"
        >
          Start a Project{" "}
          <span className="grid size-7 place-items-center rounded-full bg-white text-[#ff4b1f]">
            <ArrowUpRight size={14} />
          </span>
        </Link>
      </div>
    </section>
  );
}
