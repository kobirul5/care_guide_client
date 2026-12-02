import { photo } from "./content";
import Image from "next/image";

export default function FounderSection() {
  return (
    <section className="bg-white px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <Image
            src="/home/guide.png"
            alt="Care Guide founder Nusrat Shova"
            width={570}
            height={677}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="aspect-[.84/1] w-full rounded-xl object-cover object-top"
          />
          <div className="flex h-full flex-col justify-between">
            <h2 className="text-3xl font-semibold leading-[1.06] tracking-[-0.05em] text-[#172033] sm:text-4xl">
              “At Care Guide, we help businesses grow smarter and stronger by
              transforming their operations into scalable and impactful
              solutions.”
            </h2>
            <div className="mt-12">
              <p className="max-w-md text-sm leading-6 text-neutral-500">
                “Through innovative strategies, cross-functional expertise, and
                forward-thinking technology, we simplify complexity, enhance
                brand value, and unlock new opportunities for long-term
                success.”
              </p>
              <div className="mt-4 flex items-center gap-3">
                <Image
                  src={photo("photo-1580489944761-15a19d654956", 80)}
                  alt="Nusrat Shova"
                  width={80}
                  height={80}
                  className="size-9 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs font-semibold text-[#172033]">
                    Nusrat Shova
                  </p>
                  <p className="text-[10px] uppercase tracking-wide text-neutral-400">
                    Founder & CEO
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-8 sm:grid-cols-4">
          {[
            ["3+", "Years Experience"],
            ["99%", "Client Satisfaction Rate"],
            ["55+", "Expert Team Members"],
            ["1K", "Monthly Tasks Delivered"],
          ].map(([value, label]) => (
            <div key={label}>
              <strong className="text-3xl font-semibold tracking-tight text-[#172033] sm:text-5xl">
                {value}
              </strong>
              <p className="mt-2 text-xs font-medium text-neutral-600">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
