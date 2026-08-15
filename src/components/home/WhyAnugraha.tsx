import {
  Clock,
  Factory,
  Sparkles,
  Search,
  Heart,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { features } from "@/lib/data";

const iconMap = {
  clock: Clock,
  factory: Factory,
  sparkles: Sparkles,
  search: Search,
  heart: Heart,
};

export default function WhyAnugraha() {
  return (
    <section className="py-14 sm:py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Why Anugraha"
          title="Trusted by Bengaluru for Over Six Decades"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <FadeIn key={feature.title} delay={index * 0.08}>
                <article className="group h-full p-8 bg-cream border border-warm-border rounded-sm hover:border-gold/50 hover:shadow-lg transition-all duration-500">
                  <div className="w-12 h-12 flex items-center justify-center bg-maroon/5 rounded-sm mb-6 group-hover:bg-maroon group-hover:text-cream transition-all duration-500">
                    <Icon size={24} className="text-maroon group-hover:text-cream transition-colors duration-500" />
                  </div>
                  <h3 className="font-display text-xl text-maroon-dark mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-warm-gray text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
