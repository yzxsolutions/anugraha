import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";

export default function QualityValue() {
  return (
    <section className="py-14 sm:py-20 md:py-28 bg-maroon-dark overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 items-stretch">
          <FadeIn direction="left" className="relative">
            <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-[560px] rounded-sm lg:rounded-r-none overflow-hidden">
              <Image
                src="/images/about/quality-value.jpg"
                alt="Quality textiles and fabrics at Anugraha Textiles"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>

          <FadeIn
            direction="right"
            delay={0.15}
            className="flex items-center bg-maroon-dark lg:pl-10 xl:pl-16 py-8 sm:py-12 lg:py-16"
          >
            <div className="max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
              <p className="text-gold font-medium tracking-[0.2em] uppercase text-xs mb-4">
                Our Philosophy
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-cream leading-tight mb-6">
                Better Sourcing.
                <br />
                Better Value.
              </h2>
              <div className="w-16 h-px bg-gold mb-8" />
              <div className="space-y-5 text-cream/80 leading-relaxed">
                <p>
                  Our approach is simple. We focus on practical operations,
                  intelligent purchasing and direct sourcing so that our
                  customers receive quality products at competitive prices.
                </p>
                <p>
                  We eliminate unnecessary middlemen wherever possible and
                  carefully select every product based on quality, demand and
                  customer preferences.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
