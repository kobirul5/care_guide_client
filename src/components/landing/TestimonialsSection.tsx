import Image from "next/image";
import { photo } from "./content";

const testimonials = [
  {
    quote:
      "The consulting support helped us rethink how we make decisions. We now operate with clearer priorities and measurable accountability.",
    name: "Ashley Garcia",
    role: "Founder, Elevate Agency",
    avatar: "photo-1534528741775-53994a69daeb",
  },
  {
    quote:
      "Care Guide understood our needs from day one. Their team brought structure to our operations and gave us room to grow.",
    name: "Ethan Miller",
    role: "HR Director, Nexora Group",
    avatar: "photo-1500648767791-00dcc994a43e",
  },
  {
    quote:
      "A thoughtful, responsive partner. We have seen real improvements in how our teams collaborate and deliver work.",
    name: "Nadia Karim",
    role: "Managing Director, Corelink",
    avatar: "photo-1531123897727-8f129e1688ce",
  },
  {
    quote:
      "Their support helped us move faster without losing focus on the details that matter to our clients.",
    name: "Aaron Lee",
    role: "Founder, DataStack",
    avatar: "photo-1506794778202-cad84cf45f1d",
  },
];

function TestimonialCard({
  quote,
  name,
  role,
  avatar,
}: (typeof testimonials)[number]) {
  return (
    <article className="group/card flex h-55 w-70 shrink-0 flex-col justify-between rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-[0_8px_26px_rgba(23,32,51,0.045)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#ff4b1f]/25 hover:shadow-[0_16px_36px_rgba(23,32,51,0.10)] sm:w-[310px] sm:p-6 md:w-[330px] lg:w-[340px]">
      <div>
        <span
          aria-hidden="true"
          className="font-serif text-4xl leading-none text-neutral-300 transition-colors group-hover/card:text-[#ff4b1f]/65"
        >
          “
        </span>
        <p className="mt-1 text-xs leading-[1.65] text-[#262b35] sm:text-[13px]">
          {quote}
        </p>
      </div>
      <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <Image
            src={photo(avatar, 80)}
            alt=""
            width={36}
            height={36}
            unoptimized
            className="size-9 shrink-0 rounded-full object-cover ring-2 ring-[#f0f1f3]"
          />
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold text-[#172033]">
              — {name}
            </p>
            <p className="mt-0.5 truncate text-[10px] text-neutral-400">
              {role}
            </p>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="ml-2 font-serif text-2xl leading-none text-neutral-300 transition-colors group-hover/card:text-neutral-500"
        >
          ”
        </span>
      </div>
    </article>
  );
}

function TestimonialMarquee({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...testimonials].reverse() : testimonials;

  return (
    <div className="testimonials-marquee">
      <div
        className={`testimonials-track ${reverse ? "testimonials-track--left" : "testimonials-track--right"}`}
      >
        {[0, 1].map((copy) => (
          <div
            className="testimonials-group"
            key={copy}
            aria-hidden={copy === 1}
          >
            {items.map((item) => (
              <TestimonialCard key={item.name} {...item} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="overflow-hidden bg-[#f0f1f3] py-16 sm:py-20"
    >
      <div className="mb-9 px-4 text-center sm:mb-12">
        <p className="mb-3 flex items-center justify-center gap-2 text-[10px] font-medium text-neutral-500">
          <span className="size-1.5 rounded-full bg-[#ff4b1f]" />
          Client Testimonials
        </p>
        <h2
          id="testimonials-heading"
          className="mx-auto max-w-sm text-3xl font-semibold leading-tight tracking-[-.04em] text-[#172033] sm:text-4xl"
        >
          What Our
          <br className="sm:hidden" /> Clients Say
        </h2>
      </div>
      <div className="space-y-4">
        <TestimonialMarquee />
        <TestimonialMarquee reverse />
      </div>
    </section>
  );
}
