import { Hero } from "@/components/sections/hero";
import { FeaturedTech } from "@/components/sections/featured-tech";
import { Impact } from "@/components/sections/impact";
import { Achievements } from "@/components/sections/achievements";
import { TrainingCta } from "@/components/sections/training-cta";
import { Partners } from "@/components/sections/partners";
import { getSiteSettings } from "@/lib/settings";
import { getPartners } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, partners] = await Promise.all([getSiteSettings(), getPartners()]);

  return (
    <>
      <Hero
        eyebrow={settings.heroEyebrow}
        line1={settings.heroLine1}
        line2={settings.heroLine2}
        line3={settings.heroLine3}
        subtitle={settings.heroSubtitle}
        ctaPrimary={settings.heroCtaPrimary}
        ctaPrimaryHref={settings.heroCtaPrimaryHref}
        ctaSecondary={settings.heroCtaSecondary}
        ctaSecondaryHref={settings.heroCtaSecondaryHref}
      />
      <FeaturedTech />
      <Impact />
      <Achievements />
      <TrainingCta />
      <Partners partners={partners} />
    </>
  );
}
