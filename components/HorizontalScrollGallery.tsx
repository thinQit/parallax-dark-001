"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

interface GalleryItem {
  imageUrl: string;
  title: string;
  description?: string;
  href?: string;
}

interface HorizontalScrollGalleryProps {
  headline?: string;
  subheadline?: string;
  images?: string[];
  items?: GalleryItem[];
}

export default function HorizontalScrollGallery({
  headline = "Inside the Performance Collection",
  subheadline,
  images,
  items,
}: Partial<HorizontalScrollGalleryProps>) {
  // If images array provided, map to GalleryItem objects with fallback title/desc
  const galleryItems: GalleryItem[] =
    items ??
    (images
      ? images.map((img, i) => ({
          imageUrl: img,
          title: `Project ${i + 1}`,
          description: undefined,
        }))
      : [
          {
            imageUrl:
              "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577684/site-images/automotive/15554999.jpg",
            title: "Track-Ready Engineering",
            description: "Precision chassis tuning and motorsport-level braking.",
          },
          {
            imageUrl:
              "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577681/site-images/automotive/15489247.jpg",
            title: "Luxury Cockpit Detailing",
            description: "Driver-focused interiors with handcrafted finishes.",
          },
          {
            imageUrl:
              "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577666/site-images/automotive/12741656.jpg",
            title: "Night Street Presence",
            description: "Bold silhouettes built for dramatic city runs.",
          },
        ]);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-" + (galleryItems.length * 25 - 25) + "%"]);

  return (
    <section ref={containerRef} style={{ height: galleryItems.length * 60 + "vh" }} className="relative bg-background">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="container mx-auto px-4 animate-fade-in-up">
          {headline && <h2 className="mb-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>}
          {subheadline && <p className="mb-8 text-muted-foreground">{subheadline}</p>}
          <motion.div style={{ x: x }} className="flex gap-6">
            {galleryItems.map(function (item, i) {
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="min-w-[350px] shrink-0 md:min-w-[450px] lg:min-w-[550px]"
                >
                  <div className="card-hover group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 p-6 text-foreground">
                      <h3 className="text-xl font-bold md:text-2xl">{item.title}</h3>
                      {item.description && <p className="mt-2 text-sm text-foreground/80">{item.description}</p>}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
