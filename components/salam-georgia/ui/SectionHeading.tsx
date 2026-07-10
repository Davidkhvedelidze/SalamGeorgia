interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#9b6d35]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#2c2118] sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}
