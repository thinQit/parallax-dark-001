"use client";
import { Particles } from "@/components/ui/backgrounds/particles";
import { GlitchText } from "@/components/ui/text/glitch-text";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface HeroStarfieldProps {
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function HeroStarfield({
  headline = "Drive the Future of Performance",
  subheadline = "Discover elite pre-owned performance vehicles, transparent financing, and concierge-level service in one premium destination.",
  primaryCta = { label: "Browse Inventory", href: "#inventory" },
  secondaryCta = { label: "Get Pre-Approved", href: "#financing" },
}: Partial<HeroStarfieldProps>) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">
      <Particles particleCount={120} particleColor="rgba(168,85,247,0.6)" maxSize={2} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      <div className="relative z-10 mx-auto max-w-4xl animate-fade-in-up px-4 text-center text-foreground">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          <GlitchText>{headline}</GlitchText>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-foreground/70 md:text-xl"
        >
          {subheadline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button size="lg" className="bg-primary px-8 py-6 text-lg text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary/90" asChild>
            <a href={primaryCta?.href || "#"}>{primaryCta?.label || ""}</a>
          </Button>
          {secondaryCta && (
            <Button
              variant="outline"
              size="lg"
              className="border-border px-8 py-6 text-lg text-foreground transition-all duration-200 hover:scale-105 hover:bg-accent"
              asChild
            >
              <a href={secondaryCta.href}>{secondaryCta.label}</a>
            </Button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
