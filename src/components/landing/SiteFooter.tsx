import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

const groups = [
  {
    heading: "Quick Links",
    links: [
      ["Home", "#home"],
      ["Our work", "#projects"],
      ["Service", "#services"],
      ["About", "#about"],
    ],
  },
  {
    heading: "Pages",
    links: [
      ["Blog", "#journal"],
      ["Blog details", "#journal"],
      ["404", "/unknown-page"],
      ["Contact", "#contact"],
    ],
  },
];

const socials = [
  ["LinkedIn", "in"],
  ["Instagram", "◎"],
  ["Facebook", "f"],
];

export default function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-[#080d1d] pt-10 text-white sm:pt-12">
      <div className="mx-auto grid w-full max-w-[calc(72rem+6rem)] grid-cols-1 gap-8 px-4 pb-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.15fr_.8fr_.8fr_1.35fr] lg:gap-0 lg:px-12">
        <div className="max-w-[220px] lg:pr-7">
          <Link
            href="#home"
            aria-label="Care Guide home"
            className="inline-flex"
          >
            <Image
              src="/logo/logo.png"
              alt="Care Guide"
              width={28}
              height={28}
              className="size-7 object-contain"
            />
          </Link>
          <p className="mt-2 max-w-[180px] text-[10px] leading-[1.45] text-white/65">
            Care Guide combines digital, creative, and operational solutions to
            help businesses grow efficiently and confidently.
          </p>
          <div className="mt-1.5 flex gap-1.5 text-[7px] font-extrabold leading-none">
            <span className="flex h-5 items-center gap-1 border border-white/35 bg-white px-1 text-[#172033]">
              <span className="text-[10px]">CG</span>
              <span>MEMBER</span>
            </span>
            <span className="flex h-5 flex-col justify-center border border-white/35 bg-white px-1 text-[#172033]">
              <span className="text-[9px] tracking-tight">BASIS</span>
              <span className="text-[5px]">MEMBER</span>
            </span>
          </div>
          <div className="mt-3 flex gap-1.5">
            {socials.map(([label, icon]) => (
              <Link
                key={label}
                href="/coming-soon"
                aria-label={label}
                className="grid size-6 place-items-center rounded bg-white/25 text-[11px] font-semibold text-white transition hover:bg-[#ff4b1f]"
              >
                {icon}
              </Link>
            ))}
            <Link
              href="/coming-soon"
              aria-label="Email Care Guide"
              className="grid size-6 place-items-center rounded bg-white/25 text-white transition hover:bg-[#ff4b1f]"
            >
              <Mail size={12} />
            </Link>
          </div>
        </div>

        {groups.map((group) => (
          <div
            key={group.heading}
            className="lg:border-l lg:border-white/10 lg:pl-5"
          >
            <h3 className="text-[10px] font-semibold uppercase tracking-wide text-white">
              {group.heading}
            </h3>
            <ul className="mt-2.5 space-y-1.5">
              {group.links.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-[10px] text-white/65 transition hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="lg:border-l lg:border-white/10 lg:pl-5">
          <h3 className="text-[10px] font-semibold uppercase tracking-wide text-white">
            Get in Touch
          </h3>
          <p className="mt-2.5 max-w-[230px] text-[10px] leading-[1.45] text-white/65">
            Have questions or need a quote? We’re here to help.
          </p>
          <form
            action="/coming-soon"
            className="mt-3 flex h-8 max-w-[260px] items-center rounded-full bg-white/20 p-1"
          >
            <input
              type="email"
              required
              aria-label="Your email"
              placeholder="Enter your email"
              className="min-w-0 flex-1 bg-transparent px-2 text-[9px] text-white outline-none placeholder:text-white/70"
            />
            <button
              type="submit"
              className="inline-flex h-6 shrink-0 items-center gap-1 rounded-full bg-[#ff4b1f] px-2 text-[8px] font-semibold text-white transition hover:bg-[#e93b12]"
            >
              Get A Quote{" "}
              <span className="grid size-4 place-items-center rounded-full bg-white text-[#ff4b1f]">
                <ArrowRight size={10} />
              </span>
            </button>
          </form>
          <p className="mt-3 text-[8px] text-white/40">
            © 2026 Care Guide. All Rights Reserved.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[calc(72rem+6rem)] px-4 sm:px-8 lg:px-12">
        <div
          className="landing-title relative h-[88px] w-full overflow-hidden sm:h-28 md:h-36"
          aria-label="Care Guide"
        >
          <svg
            className="absolute inset-0 size-full"
            viewBox="0 0 1600 300"
            preserveAspectRatio="none"
            role="img"
            aria-labelledby="footer-wordmark-title"
          >
            <title id="footer-wordmark-title">Care Guide</title>
            <defs>
              <filter
                id="footer-wordmark-glow"
                x="-10%"
                y="-20%"
                width="120%"
                height="150%"
              >
                <feGaussianBlur stdDeviation="13" />
              </filter>
            </defs>
            <text
              x="8"
              y="250"
              textLength="1584"
              lengthAdjust="spacingAndGlyphs"
              fill="#ff4b1f"
              opacity=".58"
              fontFamily="Bricolage Grotesque, sans-serif"
              fontSize="260"
              fontWeight="700"
              filter="url(#footer-wordmark-glow)"
            >
              Care Guide
            </text>
            <text
              x="8"
              y="235"
              textLength="1584"
              lengthAdjust="spacingAndGlyphs"
              fill="#ff4b1f"
              fontFamily="Bricolage Grotesque, sans-serif"
              fontSize="260"
              fontWeight="700"
            >
              Care Guide
            </text>
          </svg>
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#080d1d]/80 backdrop-blur-[3px]" />
        </div>
      </div>
    </footer>
  );
}
