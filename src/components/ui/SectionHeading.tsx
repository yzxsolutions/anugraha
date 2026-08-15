import FadeIn from "./FadeIn";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  label?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  label,
}: SectionHeadingProps) {
  return (
    <FadeIn
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center mx-auto max-w-3xl" : "text-left max-w-2xl"}`}
    >
      {label && (
        <p className="text-gold font-medium tracking-[0.2em] uppercase text-xs md:text-sm mb-4">
          {label}
        </p>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-maroon-dark leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 md:mt-6 text-warm-gray text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-6 h-px w-16 bg-gold ${align === "center" ? "mx-auto" : ""}`}
      />
    </FadeIn>
  );
}
