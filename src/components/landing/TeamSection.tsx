import Image from "next/image";
import { AtSign, MessageCircle, Share2, X } from "lucide-react";
import { photo } from "./content";

const people = [
  ["photo-1531123897727-8f129e1688ce", "Amina Rahman", "Operations Advisor"],
  [
    "photo-1580489944761-15a19d654956",
    "Nusrat Shova",
    "Founder & Principal Advisor",
  ],
  ["photo-1500648767791-00dcc994a43e", "Daniel Carter", "Technology Advisor"],
  ["photo-1506794778202-cad84cf45f1d", "Farhan Ahmed", "Growth Advisor"],
];

const socialIcons = [AtSign, MessageCircle, Share2, X];

function TeamCard({
  person,
  duplicate,
}: {
  person: (typeof people)[number];
  duplicate: boolean;
}) {
  const [image, name, role] = person;

  return (
    <article
      tabIndex={duplicate ? -1 : 0}
      className="team-card group relative aspect-[.82/1] w-[min(68vw,250px)] shrink-0 overflow-hidden rounded-xl bg-white/10 outline-none sm:w-[min(42vw,270px)] lg:w-[min(24vw,300px)]"
    >
      <Image
        src={photo(image, 700)}
        alt={name}
        fill
        sizes="(max-width: 640px) 68vw, (max-width: 1024px) 42vw, 24vw"
        unoptimized
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-within:scale-[1.04] group-focus:scale-[1.04]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#ff4b1f] via-[#ff4b1f]/75 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 group-focus:opacity-100" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-2 p-4 text-white opacity-0 transition-[transform,opacity] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 sm:p-5">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold sm:text-base">
            {name}
          </h3>
          <p className="mt-1 truncate text-[10px] text-white/80 sm:text-xs">
            {role}
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-4 right-3 flex translate-x-1 flex-col gap-1.5 opacity-0 transition-[transform,opacity] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100 group-focus:translate-x-0 group-focus:opacity-100 sm:bottom-5 sm:right-4"
      >
        {socialIcons.map((Icon, index) => (
          <span
            key={index}
            className="grid size-7 place-items-center rounded-full bg-white text-[#ff4b1f] shadow-sm sm:size-8"
          >
            <Icon aria-hidden="true" size={14} strokeWidth={2.2} />
          </span>
        ))}
      </div>
    </article>
  );
}

function TeamCarousel() {
  return (
    <div className="team-marquee" aria-label="Our team">
      <div className="team-track">
        {[0, 1].map((copy) => (
          <div className="team-card-group" key={copy} aria-hidden={copy === 1}>
            {people.map((person) => (
              <TeamCard
                key={person[1]}
                person={person}
                duplicate={copy === 1}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="overflow-hidden bg-[#050b1d] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto mb-10 grid w-[calc(100%-2rem)] max-w-6xl grid-cols-1 gap-5 sm:mb-12 sm:w-[calc(100%-4rem)] md:grid-cols-[1fr_auto] md:items-end md:gap-10 lg:mb-14">
        <div>
          <p className="mb-3 flex items-center gap-2 text-[10px] font-medium text-neutral-400">
            <span className="size-1.5 rounded-full bg-[#ff4b1f]" />
            Our Teams
          </p>
          <h2
            id="team-heading"
            className="text-3xl font-semibold leading-[1.15] tracking-[-.04em] text-white sm:text-4xl"
          >
            Experienced Advisors
            <br />
            Proven Thinkers
          </h2>
        </div>
        <p className="max-w-xs text-[11px] leading-relaxed text-neutral-400 md:mb-1 md:text-xs">
          Experienced advisors committed to delivering clarity, structure, and
          measurable growth for every organization we work with.
        </p>
      </div>
      <TeamCarousel />
    </section>
  );
}
