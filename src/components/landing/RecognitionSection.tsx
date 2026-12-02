import SectionHeading from "./SectionHeading";
import Image from "next/image";

const awards = [
  ["LinkedIn Platform", "Mobile App Winner", "Mar 2025"],
  ["Adobe Platform", "Digital Vanguard — 1st Winner", "Jan 2025"],
  ["Adobe Platform", "Digital Vanguard — 1st Winner", "Jan 2024"],
  ["LinkedIn Platform", "Mobile App Winner", "Mar 2023"],
  ["Microsoft Platform", "Website 2023 — 1st Winner", "Mar 2023"],
];

export default function RecognitionSection() {
  return (
    <section className="bg-[#050b1d] px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Our Award"
          title="Excellence and Recognition Awarded"
          description="We bring together skilled professionals, innovative technology, and dependable support to help businesses simplify operations and grow with confidence."
          light
        />
        <div className="grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative aspect-[1.25/1]">
            <Image
              src="/home/award/award_main.png"
              alt="Nusrat Shova receiving the Iconic Women Award 2026"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="rounded-xl object-cover"
            />
            <div className="absolute -bottom-5 -left-4 size-24 overflow-hidden rounded-xl border-4 border-[#050b1d] bg-[#e6e7e9]">
              <Image
                src="/home/award/award_second.png"
                alt="Award trophy"
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <div className="mb-3 grid grid-cols-3 gap-4 px-3 text-[10px] font-semibold text-white/60">
              <span>Platform:</span>
              <span>Award Title:</span>
              <span>Date:</span>
            </div>
            <div className="space-y-2">
              {awards.map(([platform, title, date], i) => (
                <div
                  key={title + date}
                  className={`grid grid-cols-3 gap-3 rounded-lg px-3 py-3 text-[10px] sm:px-4 sm:text-xs ${i === 1 ? "bg-[#ff4b1f] text-white" : "bg-white/10 text-white/55"}`}
                >
                  <span>{platform}</span>
                  <span>{title}</span>
                  <span className="text-right">{date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
