import SectionHeading from "./SectionHeading";

const quotes = [
  "The consulting support helped us rethink how we make decisions. We now operate with clearer priorities and measurable accountability.",
  "Care Guide understood our needs from day one. Their team brought structure to our operations and gave us room to grow.",
  "A thoughtful, responsive partner. We have seen real improvements in how our teams collaborate and deliver work.",
  "Their support helped us move faster without losing focus on the details that matter to our clients.",
];

export default function TestimonialsSection() {
  return (
    <section className="overflow-hidden bg-[#f0f1f3] px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl"><SectionHeading label="Client Testimonials" title="What Our Clients Say" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{quotes.map((quote, i) => <article key={quote} className={`flex min-h-56 flex-col justify-between rounded-xl bg-white p-5 ${i === 1 ? "lg:translate-y-8" : ""}`}><div><span className="text-3xl leading-none text-neutral-300">“</span><p className="mt-2 text-sm leading-6 text-neutral-600">{quote}</p></div><div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4"><div><p className="text-xs font-semibold text-[#172033]">{["Ashley Garcia", "Ethan Miller", "Nadia Karim", "Aaron Lee"][i]}</p><p className="mt-1 text-[10px] text-neutral-400">Founder, Elevate Agency</p></div><span className="text-neutral-300">×</span></div></article>)}</div>
      </div>
    </section>
  );
}
