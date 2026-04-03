import { HomePaymentMarqueeSection } from "@/components/home-payment-marquee-section";
import { LandingCtaSection } from "@/components/landing-cta";
import { LandingFaqSection } from "@/components/landing-faq";
import { LandingFeaturesSection } from "@/components/landing-features";
import { LandingHero } from "@/components/landing-hero";
import { LandingHowSection } from "@/components/landing-how";
import { LandingWhySection } from "@/components/landing-why";
import { SocialProofSection } from "@/components/social-proof-section";

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <LandingHero />
      <LandingWhySection />
      <LandingFeaturesSection />
      <LandingHowSection />
      <HomePaymentMarqueeSection />
      <SocialProofSection />
      <LandingFaqSection />
      <LandingCtaSection />
    </main>
  );
}
