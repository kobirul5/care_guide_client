import Image from "next/image";
import { photo } from "./content";

const steps = [
  [
    "01",
    "Understand Your Needs",
    "We take time to understand your business goals, challenges, and requirements before recommending the right solutions.",
  ],
  [
    "02",
    "Build the Right Approach",
    "We bring together skilled professionals, efficient processes, and the right technology to support your business.",
  ],
  [
    "03",
    "Deliver with Consistency",
    "We focus on reliable execution, clear communication, and continuous improvements as your business grows.",
  ],
  [
    "04",
    "Grow Through Partnership",
    "We build lasting business relationships through dependable support, adaptable solutions, and a shared commitment to long-term growth.",
  ],
];

function StepContent({ step }: { step: (typeof steps)[number] }) {
  const [number, title, description] = step;

  return (
    <>
      <p className="text-[10px] font-semibold text-[#ff4b1f] sm:text-[10px] md:text-xs">
        ({number})
      </p>
      <h3 className="mt-1 text-xs font-semibold leading-[1.15] text-[#172033] sm:text-[10px] md:text-sm">
        {title}
      </h3>
      <p className="mt-2 text-[10px] leading-[1.4] text-neutral-600 sm:text-[8px] md:text-xs">
        {description}
      </p>
    </>
  );
}

export default function ApproachSection() {
  return (
    <section
      aria-labelledby="approach-heading"
      className="approach-section bg-[#e6e7e9] px-4 pt-10 pb-10 sm:px-8 sm:pt-10 sm:pb-12"
    >
      <div className="approach-editorial mx-auto max-w-6xl">
        <div className="approach-column approach-column-1">
          <div className="approach-title">
            <p className="mb-2 flex items-center gap-2 text-[10px] font-medium text-neutral-500">
              <span className="size-1.5 rounded-full bg-[#ff4b1f]" />
              Why Care Guide Bd
            </p>
            <h2
              id="approach-heading"
              className="w-full text-2xl font-semibold leading-[1.08] tracking-[-.045em] text-[#172033] sm:text-[clamp(1.4rem,3vw,2.25rem)]"
            >
              Your Growth Deserves a
              <br />
              Reliable Partner.
            </h2>
          </div>
          <div className="approach-landscape">
            <Image
              src={photo("photo-1470252649378-9c29740c9fa8", 600)}
              alt="A calm landscape at sunrise"
              fill
              sizes="(max-width: 767px) 100vw, 18vw"
              unoptimized
              className="rounded-md object-cover"
            />
          </div>
        </div>

        <div className="approach-column approach-column-2">
          <article className="approach-step">
            <StepContent step={steps[0]} />
          </article>
        </div>

        <div className="approach-column approach-column-3">
          <article className="approach-step">
            <StepContent step={steps[1]} />
          </article>
        </div>

        <div className="approach-column approach-column-4">
          <article className="approach-step">
            <StepContent step={steps[2]} />
          </article>
        </div>

        <div className="approach-column approach-column-5">
          <p className="approach-description text-[10px] leading-[1.45] text-neutral-500 sm:text-[8px] md:text-xs">
            We bring together skilled professionals, innovative technology, and
            dependable support to help businesses simplify operations, improve
            efficiency, and grow with confidence.
          </p>
          <article className="approach-step">
            <StepContent step={steps[3]} />
          </article>
        </div>
      </div>

      <div className="approach-reel">
        <Image
          src="/home/care_guide_bd/Container.png"
          alt="Care Guide team celebrating a company milestone"
          fill
          sizes="(max-width: 767px) 100vw, 1120px"
          unoptimized
          className="rounded-xl object-cover"
        />
      </div>
    </section>
  );
}
