'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
}

interface NavbarProps {
  logo?: string
  navItems?: NavItem[]
  ctaLabel?: string
  ctaHref?: string
}

export default function Navbar({
  logo = 'Lumina Studios',
  navItems = [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  ctaLabel = 'Book Intro',
  ctaHref = '/contact',
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false)
  // Use pathname for active state if you want dynamic highlight; keeping simple for now.

  return (
    <AnimatedContent>
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          <Link href="/" className="font-[var(--font-heading)] text-xl font-bold tracking-wide text-foreground">
            {logo}
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative font-[var(--font-body)] text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
                )}
              >
                {item.label}
              </Link>
            ))}
            {ctaLabel && ctaHref && (
              <Button variant="default" className="ml-2 font-semibold">
                <Link href={ctaHref}>{ctaLabel}</Link>
              </Button>
            )}
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="text-foreground md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {open && (
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="border-t border-border bg-background md:hidden"
          >
            <div className="space-y-2 px-4 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 font-[var(--font-body)] text-foreground hover:bg-muted"
                >
                  {item.label}
                </Link>
              ))}
              {ctaLabel && ctaHref && (
                <Button variant="default" className="mt-2 w-full font-semibold" onClick={() => setOpen(false)}>
                  <Link href={ctaHref}>{ctaLabel}</Link>
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </header>
    </AnimatedContent>
  )
}
