"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Wrench, Gauge, Sparkles, Zap, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ParallaxFeatureSectionProps {
  headline: string;
  description: string;
  imageUrl: string;
  imageOnRight?: boolean;
  features?: { icon: string; title: string; description: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}

export default function ParallaxFeatureSection({
  headline = "Elite Service. Precision Results.",
  description = "From high-performance diagnostics to cosmetic perfection, our technicians keep every vehicle at peak condition.",
  imageUrl = "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577673/site-images/automotive/12203657.jpg",
  imageOnRight = true,
  features = [
    { icon: "Wrench", title: "Performance Tuning", description: "Custom ECU calibration and dyno-backed optimization." },
    { icon: "Shield", title: "Extended Protection", description: "Warranty-backed plans for confidence on every drive." },
    { icon: "Gauge", title: "Multi-Point Inspection", description: "Detailed diagnostics before every delivery." },
  ],
  ctaLabel = "Explore Services",
  ctaHref = "#services",
}: Partial<ParallaxFeatureSectionProps>) {
  var ref = useRef<HTMLDivElement>(null);
  var { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  var imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  var textY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  const iconMap: Record<string, React.ElementType> = { Shield, Wrench, Gauge, Sparkles, Zap, Star };
  var imageCol = (
    <motion.div style={{ y: imageY }} className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-card card-hover">
      <Image src={imageUrl} alt={headline} fill unoptimized className="object-cover transition-transform duration-500 hover:scale-105" />
    </motion.div>
  );

  var textCol = (
    <motion.div style={{ y: textY }} className="flex flex-col justify-center animate-fade-in-up">
      <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">{headline}</h2>
      <p className="mt-4 text-lg text-muted-foreground">{description}</p>
      {features && features.length > 0 && (
        <div className="mt-8 grid gap-4">
          {features.map(function (f, i) {
            const IconComp = iconMap[f.icon] || Star;
            return (
              <div key={i} className="card-hover flex gap-4 rounded-xl border border-border bg-card p-4">
                <IconComp className="h-6 w-6 text-primary" />
                <div>
                  <h3 className="font-semibold text-foreground">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
      {ctaLabel && ctaHref && (
        <div className="mt-8">
          <Button asChild className="transition-all duration-200 hover:scale-105">
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        </div>
      )}
    </motion.div>
  );

  return (
    <section ref={ref} className="overflow-hidden py-20 md:py-28 bg-muted">
      <div className="container mx-auto max-w-7xl px-4">
        <div className={"grid items-center gap-12 md:grid-cols-2 md:gap-16 " + (imageOnRight ? "" : "md:[direction:rtl] md:[&>*]:[direction:ltr]")}>
          {imageOnRight ? (
            <>
              {textCol}
              {imageCol}
            </>
          ) : (
            <>
              {imageCol}
              {textCol}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
