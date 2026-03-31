'use client'

import Link from 'next/link'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'
import { ArrowUpRight } from 'lucide-react'

interface FooterColumnLink {
  label: string
  href: string
}
interface FooterColumn {
  title: string
  links: FooterColumnLink[]
}
interface FooterProps {
  brand?: string
  description?: string
  columns?: FooterColumn[]
  copyright?: string
}

export default function Footer({
  brand = 'Lumina Studios',
  description = 'Cinematic design systems and web experiences.',
  columns = [
    {
      title: 'Studio',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Work', href: '/work' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Details',
      links: [
        { label: 'Pricing', href: '/pricing' },
        { label: 'Process', href: '/process' },
        { label: 'FAQ', href: '/faq' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
      ],
    },
  ],
  copyright = '© 2026 Lumina Studios. All rights reserved.',
}: Partial<FooterProps>) {
  return (
    <AnimatedContent>
      <footer className="border-t border-border bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-4 md:px-6">
          <div>
            <h3 className="font-[var(--font-heading)] text-2xl font-bold text-foreground">{brand}</h3>
            <p className="mt-3 font-[var(--font-body)] text-sm text-muted-foreground">{description}</p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 font-[var(--font-heading)] text-lg text-foreground">{col.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="mb-3 font-[var(--font-heading)] text-lg text-foreground">Capabilities</h4>
            <p className="mb-4 text-sm text-muted-foreground">
              Brand systems, immersive web, campaign visuals.
            </p>
            <Button className="w-full font-semibold">
              Start a Project
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl px-4 text-xs text-muted-foreground">{copyright}</div>
      </footer>
    </AnimatedContent>
  )
}
