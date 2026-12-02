"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { photo, services } from "./content";

function ServicesLink({ featured = false }: { featured?: boolean }) {
  return (
    <Link
      href="/coming-soon"
      className={`inline-flex w-fit items-center gap-2 rounded-full py-1.5 pl-4 pr-1.5 text-[10px] font-medium transition-colors ${
        featured
          ? "bg-[#ff4b1f] text-white hover:bg-[#e94118]"
          : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
      }`}
    >
      View All Services
      <span className="grid size-6 place-items-center rounded-full bg-white text-[#ff4b1f]">
        <ArrowUpRight size={13} />
      </span>
    </Link>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateActiveCard = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards =
          sectionRef.current?.querySelectorAll<HTMLElement>(".service-card");
        if (!cards) return;

        let nextActiveIndex = 0;
        cards.forEach((card, index) => {
          const stickyTop = Number.parseFloat(getComputedStyle(card).top);
          if (card.getBoundingClientRect().top <= stickyTop + 1) {
            // Highlight the next card as the current one reaches its sticky point,
            // so the card coming up from below gets the color first.
            nextActiveIndex = Math.min(index + 1, cards.length - 1);
          }
        });

        setActiveIndex((current) =>
          current === nextActiveIndex ? current : nextActiveIndex,
        );
      });
    };

    updateActiveCard();
    window.addEventListener("scroll", updateActiveCard, { passive: true });
    window.addEventListener("resize", updateActiveCard);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveCard);
      window.removeEventListener("resize", updateActiveCard);
    };
  }, []);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="services-section bg-white px-4 py-16 sm:px-8 sm:py-20 lg:py-24"
      ref={sectionRef}
    >
      <div className="mx-auto max-w-6xl">
        <div className="services-heading">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[10px] font-medium text-neutral-500">
              <span className="size-1.5 rounded-full bg-[#ff4b1f]" />
              Service
            </p>
            <h2
              id="services-heading"
              className="max-w-2xl text-3xl font-semibold leading-[1.05] tracking-[-.045em] text-[#172033] sm:text-4xl"
            >
              Back Office Support &amp; Digital
              <br className="hidden sm:block" /> Technology Capabilities
              <br className="hidden sm:block" /> Under One Team
            </h2>
          </div>
          <div className="services-intro">
            <p className="text-[11px] leading-[1.55] text-neutral-500 sm:text-xs">
              At Care Guide, we help businesses streamline operations, boost
              productivity, and grow through a full range of digital, creative,
              and support services — all delivered with speed, care, and
              precision.
            </p>
            <ServicesLink featured />
          </div>
        </div>

        <div className="services-stack">
          {services.map((service, index) => (
            <article
              key={service.number}
              className={`service-card service-card-${index + 1} ${
                index === activeIndex ? "service-card-active" : ""
              }`}
              aria-labelledby={`service-title-${service.number}`}
            >
              <div className="service-card-image">
                <Image
                  src={photo(service.image, 700)}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 36vw, 320px"
                  unoptimized
                  className="rounded-md object-cover"
                />
              </div>
              <div className="service-card-content">
                <h3
                  id={`service-title-${service.number}`}
                  className="max-w-xs text-sm font-semibold leading-[1.15] tracking-tight text-[#172033] sm:text-base"
                >
                  {service.title}
                </h3>
                <p className="mt-2 max-w-sm text-[10px] leading-[1.5] text-neutral-600 sm:text-xs">
                  {service.description}
                </p>
                <ServicesLink featured={index === activeIndex} />
                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span className="service-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span className="service-card-number" aria-hidden="true">
                {service.number}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
