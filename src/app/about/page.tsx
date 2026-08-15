import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description:
    "Discover the Anugraha Textiles story — from our founding in 1963 in Jalahalli to becoming a trusted Bengaluru textile destination serving generations of customers.",
  path: "/about",
  keywords: ["Anugraha Textiles history", "textile store since 1963"],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Our Legacy"
        subtitle="From 1963 to today, a journey built on trust, quality and generations of customers."
        image="/images/about/story.jpg"
        imageAlt="Anugraha Textiles legacy since 1963"
      />

      {/* Our Story */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <SectionHeading label="Our Story" title="The Anugraha Journey" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <FadeIn direction="left">
              <div className="space-y-10">
                <article>
                  <h3 className="font-display text-2xl text-maroon-dark mb-4">
                    Founded in 1963
                  </h3>
                  <div className="space-y-4 text-warm-gray leading-relaxed">
                    <p>
                      Founded in 1963 by Mr. Kunji Mohammed in Jalahalli, we were
                      among the pioneering textile stores in Bangalore.
                    </p>
                    <p>
                      From the beginning, our mission has been to offer
                      high-quality garments sourced from across India at affordable
                      prices.
                    </p>
                  </div>
                </article>

                <article>
                  <h3 className="font-display text-2xl text-maroon-dark mb-4">
                    Expansion and Evolution
                  </h3>
                  <div className="space-y-4 text-warm-gray leading-relaxed">
                    <p>
                      Over the next two decades, we grew by establishing multiple
                      stores under various names throughout Bangalore.
                    </p>
                    <p>
                      In 1986, the Anugraha brand was born, unifying our commitment
                      to excellence under a single identity.
                    </p>
                  </div>
                </article>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.15}>
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-xl sticky top-28">
                <Image
                  src="/images/about/heritage.jpg"
                  alt="Anugraha Textiles heritage in Bengaluru since 1963"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Vision & Philosophy */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <FadeIn>
              <article className="p-8 md:p-10 bg-cream border border-warm-border rounded-sm h-full">
                <p className="text-gold font-medium tracking-[0.2em] uppercase text-xs mb-4">
                  Our Vision
                </p>
                <h3 className="font-display text-2xl md:text-3xl text-maroon-dark leading-snug">
                  To deliver exceptional customer service and superior quality
                  products.
                </h3>
              </article>
            </FadeIn>

            <FadeIn delay={0.1}>
              <article className="p-8 md:p-10 bg-cream border border-warm-border rounded-sm h-full">
                <p className="text-gold font-medium tracking-[0.2em] uppercase text-xs mb-4">
                  Our Philosophy
                </p>
                <div className="space-y-4 text-warm-gray leading-relaxed">
                  <p>
                    Anugraha embodies the principles of minimalism and
                    practicality.
                  </p>
                  <p>
                    Our store setups and operations prioritize functionality over
                    aesthetics, enabling us to pass on cost savings to our customers
                    through competitively priced products.
                  </p>
                </div>
              </article>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Expert Purchasing */}
      <section className="py-20 md:py-28 bg-maroon-dark">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <FadeIn direction="left">
              <div>
                <p className="text-gold font-medium tracking-[0.2em] uppercase text-xs mb-4">
                  Expert Purchasing
                </p>
                <h2 className="font-display text-3xl md:text-4xl text-cream leading-tight mb-6">
                  Experience Behind Every Selection
                </h2>
                <div className="w-16 h-px bg-gold mb-8" />
                <div className="space-y-5 text-cream/80 leading-relaxed">
                  <p>
                    Our seasoned purchasing team is adept at identifying the latest
                    trends and understanding customer needs.
                  </p>
                  <p>
                    With 60 years of industry expertise and insight into buying
                    patterns, we have reduced the common issue of dead stock by
                    over 50%, ensuring our customers reap the benefits.
                  </p>
                  <p>
                    We directly source our inventory from factories nationwide,
                    eliminating middlemen to secure the best prices.
                  </p>
                  <p>
                    Each piece is meticulously selected to match our customers&apos;
                    preferences, preventing unnecessary stock accumulation.
                  </p>
                  <p>
                    Our product lines are refreshed every month to keep our
                    offerings current.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.15}>
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-xl">
                <Image
                  src="/images/about/purchasing.jpg"
                  alt="Expert purchasing team at Anugraha Textiles"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Our Customers */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl text-center">
          <SectionHeading
            label="Our Customers"
            title="Our Strength: Loyal Customers"
          />

          <FadeIn delay={0.15}>
            <div className="space-y-5 text-warm-gray leading-relaxed text-left md:text-center">
              <p>
                Our loyal customers are the cornerstone of our success.
              </p>
              <p>
                Now led by the third generation of our founder&apos;s family,
                Anugraha proudly serves the third generation of our customers as
                well.
              </p>
              <p>
                Our dedication to exceptional service and an extensive product range
                keeps them returning to us time and again.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <blockquote className="mt-12 font-display text-xl md:text-2xl text-maroon-dark italic leading-relaxed">
              Join us at Anugraha, where tradition meets contemporary fashion, and
              quality meets affordability.
            </blockquote>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
