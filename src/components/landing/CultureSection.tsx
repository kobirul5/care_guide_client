import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { photo } from "./content";

const storyPhotos = [
  "photo-1529156069898-49953e39b3ac",
  "photo-1511632765486-a01980e01a18",
  "photo-1527529482837-4698179dc6ce",
  "photo-1521737711867-e3b97375f902",
  "photo-1511988617509-a57c8a288659",
  "photo-1528605248644-14dd04022da1",
  "photo-1531058020387-3be344556be6",
  "photo-1521737604893-d14cc237f11d",
  "photo-1556761175-b413da4baf72",
  "photo-1522071820081-009f0129c71c",
];

export default function CultureSection() {
  return (
    <section
      aria-labelledby="story-heading"
      className="story-section relative isolate overflow-hidden bg-[#e6e7e9]"
    >
      <div aria-hidden="true" className="story-collage">
        {storyPhotos.map((id, index) => (
          <div className={`story-photo story-photo-${index + 1}`} key={id}>
            <Image
              src={photo(id, 500)}
              alt=""
              fill
              sizes="(max-width: 640px) 25vw, (max-width: 1024px) 18vw, 13vw"
              unoptimized
              className="rounded-lg object-cover sm:rounded-xl"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[720px] w-[calc(100%-2rem)] max-w-6xl items-center justify-center py-20 text-center sm:min-h-[760px] sm:w-[calc(100%-4rem)]">
        <div className="max-w-[590px]">
          <p className="mb-3 flex items-center justify-center gap-2 text-[10px] font-medium text-neutral-500 sm:text-xs">
            <span className="size-1.5 rounded-full bg-[#ff4b1f]" />
            Our Story
          </p>
          <h2
            id="story-heading"
            className="text-[30px] font-semibold leading-[1.08] tracking-[-.045em] text-[#172033] sm:text-4xl lg:text-[42px]"
          >
            Care Guide Culture, Team Events and Company Journey
          </h2>
          <p className="mx-auto mt-4 max-w-md text-xs leading-5 text-neutral-500 sm:mt-5 sm:text-sm sm:leading-6">
            Get a closer look at our team culture, memorable events, and the
            journey behind Care Guide.
          </p>
          <Link
            href="/coming-soon"
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#ff4b1f] py-2 pl-5 pr-2 text-xs font-semibold text-white transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4b1f]"
          >
            Explore Our Journey
            <span className="grid size-7 place-items-center rounded-full bg-white text-[#ff4b1f]">
              <ArrowUpRight size={14} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
