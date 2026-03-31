export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroStarfield from "@/components/ReactBitsHeroStarfield";
import ParallaxFeatureSection from "@/components/ParallaxFeatureSection";
import CTAParallaxBand from "@/components/CTAParallaxBand";
import TiltCard from "@/components/TiltCard";
import SEOHead from "@/components/SEOHead";

export default function ServicesPage() {
  return (
    <main className="bg-background text-foreground">
      <SEOHead title="Lumina Studios — Services" description="A tight offering. A premium finish." />
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroStarfield headline="A tight offering. A premium finish." subheadline="Choose the engagement that matches your launch." imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577685/site-images/automotive/19499409.jpg" primaryCta={{ label: "See pricing ranges", href: "/pricing" }} secondaryCta={{ label: "Talk to us", href: "/contact" }} />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-28 bg-muted" delay={0.1}>
        <ParallaxFeatureSection headline="What you get" subheadline="Clear deliverables, clear ownership." />
        <div className="mx-auto max-w-7xl px-6 mt-10 grid md:grid-cols-3 gap-6 perspective-1000">
          <TiltCard className="preserve-3d card-hover" />
          <TiltCard className="preserve-3d card-hover" />
          <TiltCard className="preserve-3d card-hover" />
        </div>
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up" delay={0.2}>
        <CTAParallaxBand headline="If it needs to feel premium, we can help." primaryCta={{ label: "Contact Lumina", href: "/contact" }} secondaryCta={{ label: "Pricing", href: "/pricing" }} />
      </AnimatedContent>
    </main>
  );
}
