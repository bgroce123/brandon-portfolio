"use client";

const brands = [
  "Adobe",
  "Wix Studio",
  "Awwwards",
  "Salesforce",
  "Disney",
  "Hilton",
  "GEICO",
  "Dribbble",
  "LottieFiles",
  "Rive",
  "Base44",
  "CES",
];

export default function BrandsMarquee() {
  return (
    <div className="relative border-y border-[var(--line)] py-8 overflow-hidden">
      <div className="flex w-max animate-marquee">
        {[...brands, ...brands].map((b, i) => (
          <span
            key={i}
            className="font-display text-2xl md:text-3xl tracking-tight text-ink-dim/70 mx-8 md:mx-12 whitespace-nowrap"
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}
