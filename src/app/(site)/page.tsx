import { Hero } from "@/components/sections/hero";
import { FeaturedTech } from "@/components/sections/featured-tech";
import { Impact } from "@/components/sections/impact";
import { Achievements } from "@/components/sections/achievements";
import { TrainingCta } from "@/components/sections/training-cta";
import { Partners } from "@/components/sections/partners";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedTech />
      <Impact />
      <Achievements />
      <TrainingCta />
      <Partners />
    </>
  );
}
