export const dynamic = 'force-dynamic';

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BlurText } from "@/components/ui/text/blur-text";
import { ScrollRevealText } from "@/components/ui/text/scroll-reveal-text";
import { AnimatedContent } from "@/components/ui/effects/animated-content";
import HorizontalScrollGallery from "@/components/HorizontalScrollGallery";
import ParallaxFeatureSection from "@/components/ParallaxFeatureSection";
import StatsRibbon from "@/components/StatsRibbon";
import ReactBitsHeroStarfield from "@/components/ReactBitsHeroStarfield";
import ParallaxSection from "@/components/ParallaxSection";
import TiltCard from "@/components/TiltCard";
import VehicleSpecCard from "@/components/VehicleSpecCard";
import FilterChips from "@/components/FilterChips";
import TestimonialCard from "@/components/TestimonialCard";
import StatsCounter from "@/components/StatsCounter";
import EstimatorPanel from "@/components/EstimatorPanel";
import CTAParallaxBand from "@/components/CTAParallaxBand";
import ContactForm from "@/components/ContactForm";
import SEOHead from "@/components/SEOHead";
import TestimonialsAnimated from "@/components/TestimonialsAnimated";

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      <SEOHead title="Lumina Studios — Home" description="Design that feels like velocity." />

      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroStarfield
          headline="Design that feels like velocity."
          subheadline="Lumina Studios crafts premium brand systems, cinematic web experiences, and launch campaigns for teams that want to look unmistakable—on every screen, at every speed."
          primaryCta={{ label: "Book a 20‑min intro", href: "/contact" }}
          secondaryCta={{ label: "View the portfolio", href: "/work" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,g_auto,q_auto:best,f_auto/v1771577666/site-images/automotive/12741656.jpg"
        />
      </AnimatedContent>

      <AnimatedContent delay={0.1} className="animate-fade-in-up py-20 md:py-28 bg-muted">
        <section className="mx-auto max-w-7xl px-6">
          <BlurText text="Signature builds (our ‘inventory’ of outcomes)." className="text-3xl md:text-4xl font-semibold font-[var(--font-heading)]" />
          <p className="mt-4 text-muted-foreground">Automotive-grade clarity: each engagement is spec’d, tuned, and delivered with measurable lift.</p>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <VehicleSpecCard title="Aurora GT — Brand System" />
            <VehicleSpecCard title="Northline EV — Cinematic Website" />
            <VehicleSpecCard title="Helio Audio — Launch Campaign" />
          </div>
        </section>
      </AnimatedContent>

      <AnimatedContent delay={0.15} className="animate-fade-in-up py-20 md:py-28 bg-background border-b border-border">
        <section className="mx-auto max-w-7xl px-6">
          <ScrollRevealText text="Find the exact vibe you need." />
          <div className="mt-8"><FilterChips /></div>
        </section>
      </AnimatedContent>

      <AnimatedContent delay={0.2} className="animate-fade-in-up py-20 md:py-28 bg-muted">
        <HorizontalScrollGallery
          headline="Featured work, shot like a film strip."
          subheadline="A horizontal scroll gallery built for momentum."
          images={[
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577662/site-images/automotive/20872015.jpg",
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577644/site-images/automotive/21831855.jpg",
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577649/site-images/automotive/20095286.jpg",
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577689/site-images/automotive/279949.jpg",
            "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577684/site-images/automotive/11139242.jpg",
          ]}
        />
      </AnimatedContent>

      <AnimatedContent delay={0.25} className="animate-fade-in-up py-20 md:py-28 bg-background">
        <section className="mx-auto max-w-7xl px-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <StatsCounter />
          <EstimatorPanel />
        </section>
      </AnimatedContent>

      <AnimatedContent delay={0.3} className="animate-fade-in-up py-20 md:py-28 bg-muted">
        <section className="mx-auto max-w-7xl px-6">
          <ParallaxFeatureSection headline="Services engineered for impact." />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 perspective-1000">
            <TiltCard className="preserve-3d card-hover" />
            <TiltCard className="preserve-3d card-hover" />
            <TiltCard className="preserve-3d card-hover" />
          </div>
        </section>
      </AnimatedContent>

      <AnimatedContent delay={0.35} className="animate-fade-in-up py-20 md:py-28 bg-background">
        <section className="mx-auto max-w-7xl px-6">
          <TestimonialsAnimated
            headline="Cinematic words from real teams."
            subheadline="Short, high-contrast quotes—like title cards."
            testimonials={[
              { quote: "Lumina didn’t just redesign our site—they directed it.", name: "Mara Chen", designation: "Marketing Lead, Northline EV", src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577321/site-images/team-people/1181622.jpg" },
              { quote: "Their brand system is the first one our team actually follows.", name: "Jonas Richter", designation: "Founder, Neon Forge", src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577327/site-images/team-people/12899112.jpg" },
              { quote: "Lumina delivered a cohesive KV and motion toolkit in two weeks.", name: "Sofia Alvarez", designation: "Creative Producer, Helio Audio", src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_400,h_400,g_face,q_auto:best,f_auto/v1771577370/site-images/team-people/1181405.jpg" },
            ]}
            autoplay
          />
        </section>
      </AnimatedContent>

      <AnimatedContent delay={0.4} className="animate-fade-in-up py-20 md:py-28 bg-muted">
        <ContactForm />
      </AnimatedContent>

      <AnimatedContent delay={0.45} className="animate-fade-in-up">
        <CTAParallaxBand headline="Let’s build something with momentum." subheadline="Tell us what you’re launching." primaryCta={{ label: "Send inquiry", href: "/contact" }} secondaryCta={{ label: "Email us", href: "mailto:hello@luminastudios.co" }} />
      </AnimatedContent>
    </main>
  );
}
