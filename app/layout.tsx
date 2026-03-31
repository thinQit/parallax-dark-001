import type { Metadata } from "next";
import { Rajdhani, Barlow } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollProgressBar } from "@/components/ui/effects/scroll-progress-bar";
import { SmoothScroll } from "@/components/ui/effects/smooth-scroll";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Lumina Studios — Cinematic Design Agency",
  description:
    "Lumina Studios crafts premium brand systems, cinematic websites, and launch creative with a minimal dark aesthetic and cyan accent. Based in Los Angeles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navItems = [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const footerColumns = [
    {
      title: "Studio",
      links: [
        { label: "About", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Work", href: "/work" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Details",
      links: [
        { label: "Pricing", href: "/pricing" },
        { label: "Process", href: "/process" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
      ],
    },
  ];

  return (
    <html lang="en" className={`${rajdhani.variable} ${barlow.variable}`}>
      <body className="bg-background text-foreground font-[var(--font-body)] antialiased">
        <div className="film-grain pointer-events-none fixed inset-0 z-[60]" />
        <Navbar logo="Lumina Studios" navItems={navItems} ctaLabel="Book Intro" ctaHref="/contact" />
        <SmoothScroll>
          <ScrollProgressBar />
          {children}
        </SmoothScroll>
        <Footer
          brand="Lumina Studios"
          description="Cinematic design systems and web experiences."
          columns={footerColumns}
          copyright="© 2026 Lumina Studios. All rights reserved."
        />
      </body>
    </html>
  );
}
