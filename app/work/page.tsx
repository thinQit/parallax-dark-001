export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroStarfield from "@/components/ReactBitsHeroStarfield";
import HorizontalScrollGallery from "@/components/HorizontalScrollGallery";
import CTAParallaxBand from "@/components/CTAParallaxBand";
import SEOHead from "@/components/SEOHead";

export default function WorkPage() {
  return (
    <main className="bg-background text-foreground">
      <SEOHead title="Lumina Studios — Work" description="Work built to be replayed." />
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroStarfield headline="Work built to be replayed." subheadline="Case studies with the specs." imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577684/site-images/automotive/15554999.jpg" primaryCta={{ label: "Filter projects", href: "#work-grid" }} secondaryCta={{ label: "Book a call", href: "/contact" }} />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-28 bg-muted" delay={0.1}>
        <HorizontalScrollGallery
          headline="Selected case studies"
          images={[
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577681/site-images/automotive/15489247.jpg",
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577685/site-images/automotive/19499409.jpg",
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577673/site-images/automotive/12203657.jpg",
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577671/site-images/automotive/13065690.jpg",
          ]}
        />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up" delay={0.2}>
        <CTAParallaxBand headline="Want this level of polish on your next launch?" primaryCta={{ label: "Start an inquiry", href: "/contact" }} secondaryCta={{ label: "View pricing", href: "/pricing" }} />
      </AnimatedContent>
    </main>
  );
}
