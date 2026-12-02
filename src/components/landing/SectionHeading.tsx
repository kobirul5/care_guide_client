type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  light?: boolean;
};

export default function SectionHeading({
  label,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p
          className={`mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] ${light ? "text-white/55" : "text-neutral-500"}`}
        >
          <span className="size-1.5 rounded-full bg-[#ff4b1f]" />
          {label}
        </p>
        <h2
          className={`text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-4xl md:text-5xl ${light ? "text-white" : "text-[#131b2e]"}`}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={`max-w-sm text-sm leading-6 ${light ? "text-white/55" : "text-neutral-500"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
