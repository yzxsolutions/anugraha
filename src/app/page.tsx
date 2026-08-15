import Hero from "@/components/home/Hero";
import HeritageSection from "@/components/home/HeritageSection";
import WhyAnugraha from "@/components/home/WhyAnugraha";
import QualityValue from "@/components/home/QualityValue";
import CollectionsPreview from "@/components/home/CollectionsPreview";
import StorePreview from "@/components/home/StorePreview";
import InstagramSection from "@/components/home/InstagramSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HeritageSection />
      <WhyAnugraha />
      <QualityValue />
      <CollectionsPreview />
      <StorePreview />
      <InstagramSection />
    </>
  );
}
