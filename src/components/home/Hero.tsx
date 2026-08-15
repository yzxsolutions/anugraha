import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { siteConfig } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-saree.jpg"
          alt="Indian textile and fashion collection at Anugraha Textiles Bengaluru"
          fill
          priority
          className="object-cover object-[center_25%] sm:object-[center_30%] md:object-center scale-105"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-dark/92 via-maroon-dark/75 to-maroon-dark/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/60 via-transparent to-maroon-dark/30" />
      </div>

      <div className="relative w-full container mx-auto px-4 sm:px-6 lg:px-8 pt-[5.5rem] pb-12 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20">
        <div className="max-w-3xl">
          <FadeIn delay={0.1}>
            <p className="text-gold font-medium tracking-[0.15em] sm:tracking-[0.25em] uppercase text-[0.65rem] sm:text-xs md:text-sm mb-4 sm:mb-6">
              Established {siteConfig.founded} | Anugraha Since{" "}
              {siteConfig.brandEstablished}
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="font-display text-[2rem] leading-[1.15] sm:text-4xl md:text-5xl lg:text-7xl text-cream mb-4 sm:mb-6">
              60+ Years of Trust.
              <br />
              <span className="text-gold-light italic">
                A Legacy of Quality & Value.
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-cream/90 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed mb-8 sm:mb-10 max-w-2xl">
              From our beginnings in Bengaluru to serving generations of
              customers, Anugraha Textiles continues to bring quality garments,
              contemporary fashion and exceptional value under one trusted name.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <Button
                href="/collections"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto justify-center"
              >
                Explore Collections
                <ArrowRight size={18} />
              </Button>
              <Button
                href="/stores"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto justify-center border-cream text-cream hover:bg-cream hover:text-maroon-dark"
              >
                Visit Our Stores
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
        <FadeIn delay={0.6}>
          <div className="w-px h-16 bg-gradient-to-b from-gold to-transparent animate-pulse" />
        </FadeIn>
      </div>
    </section>
  );
}
