import type { Metadata } from "next";
import { Phone, MapPin } from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/ui/ContactForm";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import { siteConfig, stores } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact Anugraha Textiles Bengaluru at anugrahatextiles.com. Call us, visit our stores, or send us a message. We'd love to hear from you.",
  path: "/contact",
  keywords: ["contact Anugraha Textiles", "Anugraha Textiles phone number"],
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="We'd Love to Hear From You"
        subtitle="Have a question about our collections, stores or services? Get in touch with the Anugraha team."
        image="/images/hero/hero-fabric.jpg"
        imageAlt="Contact Anugraha Textiles Bengaluru"
      />

      <section className="py-20 md:py-28 bg-cream">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
            <FadeIn>
              <article className="bg-white border border-warm-border rounded-sm p-8 h-full shadow-sm hover:shadow-md transition-shadow duration-500">
                <div className="w-12 h-12 flex items-center justify-center bg-maroon/5 rounded-sm mb-6">
                  <Phone size={24} className="text-maroon" />
                </div>
                <h3 className="font-display text-xl text-maroon-dark mb-4">
                  Call Us
                </h3>
                <ul className="space-y-3">
                  {stores.map((store) => (
                    <li key={store.id}>
                      <a
                        href={`tel:${store.phoneTel}`}
                        className="text-warm-gray hover:text-maroon text-sm transition-colors block"
                      >
                        {store.phone}
                      </a>
                      <p className="text-xs text-warm-gray/60 mt-0.5">
                        {store.name.split("—")[1]?.trim() || store.name}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>

            <FadeIn delay={0.1}>
              <article className="bg-white border border-warm-border rounded-sm p-8 h-full shadow-sm hover:shadow-md transition-shadow duration-500">
                <div className="w-12 h-12 flex items-center justify-center bg-maroon/5 rounded-sm mb-6">
                  <MapPin size={24} className="text-maroon" />
                </div>
                <h3 className="font-display text-xl text-maroon-dark mb-4">
                  Visit Us
                </h3>
                <p className="text-warm-gray text-sm leading-relaxed mb-6">
                  Experience our collections in person at one of our Bengaluru
                  stores.
                </p>
                <Button href="/stores" variant="outline" size="md">
                  Find Our Stores
                </Button>
              </article>
            </FadeIn>

            <FadeIn delay={0.2}>
              <article className="bg-white border border-warm-border rounded-sm p-8 h-full shadow-sm hover:shadow-md transition-shadow duration-500">
                <div className="w-12 h-12 flex items-center justify-center bg-maroon/5 rounded-sm mb-6">
                  <InstagramIcon size={24} className="text-maroon" />
                </div>
                <h3 className="font-display text-xl text-maroon-dark mb-4">
                  Instagram
                </h3>
                <p className="text-warm-gray text-sm leading-relaxed mb-2">
                  Follow us for the latest collections and store updates.
                </p>
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-maroon font-medium hover:text-maroon-dark transition-colors"
                >
                  {siteConfig.instagram.handle}
                </a>
              </article>
            </FadeIn>
          </div>

          {/* Contact Form */}
          <div className="max-w-3xl mx-auto">
            <FadeIn>
              <div className="text-center mb-10">
                <h2 className="font-display text-3xl md:text-4xl text-maroon-dark mb-4">
                  Send Us a Message
                </h2>
                <p className="text-warm-gray">
                  Fill out the form below and our team will get back to you.
                </p>
              </div>
            </FadeIn>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
