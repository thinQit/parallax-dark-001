export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroStarfield from "@/components/ReactBitsHeroStarfield";
import ParallaxSection from "@/components/ParallaxSection";
import TestimonialsAnimated from "@/components/TestimonialsAnimated";
import CTAParallaxBand from "@/components/CTAParallaxBand";
import SEOHead from "@/components/SEOHead";

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <SEOHead title="Lumina Studios — About" description="A small studio with a performance mindset." />
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroStarfield headline="A small studio with a performance mindset." subheadline="We blend brand discipline with cinematic motion." imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577673/site-images/automotive/12203657.jpg" primaryCta={{ label: "Meet the team", href: "#team" }} secondaryCta={{ label: "Work", href: "/work" }} />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-28 bg-muted" delay={0.1}>
        <ParallaxSection />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-28 bg-background" delay={0.2}>
        <TestimonialsAnimated
          title="The core team"
          testimonials={[
            { quote: "Minimal aesthetics. Maximum intention.", name: "Avery Park", designation: "Creative Director", src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577370/site-images/team-people/10375912.jpg" },
            { quote: "Motion that earns its place.", name: "Noah Kim", designation: "Motion + Interaction", src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577357/site-images/team-people/1181738.jpg" },
            { quote: "Systems that teams can actually ship with.", name: "Priya Desai", designation: "Design Systems Lead", src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577335/site-images/team-people/1181734.jpg" },
          ]}
        />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up" delay={0.3}>
        <CTAParallaxBand headline="Ready to ship something that looks expensive?" primaryCta={{ label: "Book an intro", href: "/contact" }} secondaryCta={{ label: "Pricing", href: "/pricing" }} />
      </AnimatedContent>
    </main>
  );
}
