export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroStarfield from "@/components/ReactBitsHeroStarfield";
import ContactForm from "@/components/ContactForm";
import CTAParallaxBand from "@/components/CTAParallaxBand";
import SEOHead from "@/components/SEOHead";

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <SEOHead title="Lumina Studios — Contact" description="Tell us what you’re building." />
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroStarfield headline="Tell us what you’re building." subheadline="We’ll reply within 1 business day with next steps and availability." imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577662/site-images/automotive/20872015.jpg" primaryCta={{ label: "Send inquiry", href: "#contact-form" }} secondaryCta={{ label: "Email hello@luminastudios.co", href: "mailto:hello@luminastudios.co" }} />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up py-20 md:py-28 bg-muted" delay={0.1}>
        <ContactForm />
      </AnimatedContent>
      <AnimatedContent className="animate-fade-in-up" delay={0.2}>
        <CTAParallaxBand headline="Prefer a quick call?" primaryCta={{ label: "Book an intro", href: "/contact" }} secondaryCta={{ label: "See work", href: "/work" }} />
      </AnimatedContent>
    </main>
  );
}
