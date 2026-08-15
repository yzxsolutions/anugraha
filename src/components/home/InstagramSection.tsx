import Image from "next/image";
import InstagramIcon from "@/components/ui/InstagramIcon";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { siteConfig, instagramImages } from "@/lib/data";

export default function InstagramSection() {
  return (
    <section className="py-14 sm:py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Social"
          title="Follow Anugraha"
          subtitle="Discover our latest collections, fashion updates and store moments on Instagram."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-10">
          {instagramImages.map((image, index) => (
            <FadeIn key={image} delay={index * 0.05}>
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-sm block"
              >
                <Image
                  src={image}
                  alt={`Anugraha Textiles Instagram post ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 16vw"
                />
                <div className="absolute inset-0 bg-maroon-dark/0 group-hover:bg-maroon-dark/40 transition-colors duration-500 flex items-center justify-center">
                  <InstagramIcon
                    size={28}
                    className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                </div>
              </a>
            </FadeIn>
          ))}
        </div>

        <div className="text-center">
          <p className="text-maroon font-medium mb-4">
            {siteConfig.instagram.handle}
          </p>
          <Button href={siteConfig.instagram.url} variant="primary" size="lg" external>
            <InstagramIcon size={18} />
            Follow Us on Instagram
          </Button>
        </div>
      </div>
    </section>
  );
}
