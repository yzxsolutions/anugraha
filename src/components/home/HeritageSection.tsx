import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { timeline } from "@/lib/data";

export default function HeritageSection() {
  return (
    <section className="py-14 sm:py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Heritage"
          title="A Legacy Built Over Generations"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 md:mb-20">
          <FadeIn direction="left">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-xl">
              <Image
                src="/images/about/heritage.jpg"
                alt="Anugraha Textiles heritage and tradition since 1963"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.15}>
            <div className="space-y-5 text-warm-gray leading-relaxed">
              <p>
                Founded in 1963 by Mr. Kunji Mohammed in Jalahalli, we were among
                the pioneering textile stores in Bangalore. From the beginning,
                our mission has been to offer high-quality garments sourced from
                across India at affordable prices.
              </p>
              <p>
                Over the next two decades, we grew by establishing multiple
                stores under various names throughout Bangalore. In 1986, the
                Anugraha brand was born, unifying our commitment to excellence
                under a single identity.
              </p>
              <p>
                Today, Anugraha continues to serve customers across generations,
                combining decades of experience with contemporary fashion and
                evolving customer preferences.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-warm-border -translate-y-1/2" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {timeline.map((item, index) => (
              <FadeIn key={item.year} delay={index * 0.15}>
                <div className="relative bg-white border border-warm-border rounded-sm p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-500">
                  <div className="hidden md:block absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-gold rounded-full border-4 border-cream" />
                  <p className="font-display text-3xl md:text-4xl text-maroon mb-3">
                    {item.year}
                  </p>
                  <h3 className="font-medium text-charcoal mb-2">{item.title}</h3>
                  <p className="text-warm-gray text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
