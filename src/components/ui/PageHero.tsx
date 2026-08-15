import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
}

export default function PageHero({
  title,
  subtitle,
  image = "/images/hero/hero-main.jpg",
  imageAlt = "Anugraha Textiles Bengaluru",
}: PageHeroProps) {
  return (
    <section className="relative min-h-[42vh] sm:min-h-[48vh] flex items-center overflow-hidden pt-[4.5rem] md:pt-24">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          className="object-cover object-[center_30%] sm:object-center scale-105"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-maroon-dark/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/50 to-transparent" />
      </div>

      <div className="relative w-full container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 text-center">
        <FadeIn>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-cream leading-tight mb-3 sm:mb-4 px-2">
            {title}
          </h1>
          {subtitle && (
            <p className="text-cream/85 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed px-2">
              {subtitle}
            </p>
          )}
          <div className="mt-5 sm:mt-6 h-px w-16 bg-gold mx-auto" />
        </FadeIn>
      </div>
    </section>
  );
}
