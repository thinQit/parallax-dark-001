'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Particles } from '@/components/ui/backgrounds/particles'
import { SplitText } from '@/components/ui/text/split-text'
import { BlurText } from '@/components/ui/text/blur-text'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'

interface ReactBitsHeroStarfieldProps {
  imageSrc?: string
  headline?: string
  subheadline?: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}

export default function ReactBitsHeroStarfield({
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577666/site-images/automotive/12741656.jpg',
  headline = 'Cinematic Digital Experiences',
  subheadline = 'Lumina Studios crafts bold, performance-led websites with depth, motion, and precision.',
  primaryCta = { label: 'View Work', href: '/work' },
  secondaryCta = { label: 'Book a Call', href: '/contact' },
}: Partial<ReactBitsHeroStarfieldProps>) {
  const { scrollYProgress } = useScroll()
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const yFg = useTransform(scrollYProgress, [0, 1], ['0%', '-20%'])

  return (
    <section className='relative min-h-screen overflow-hidden bg-background'>
      <motion.div style={{ y: yBg }} className='absolute inset-0'>
        <Image src={imageSrc} alt='Hero' fill unoptimized className='object-cover opacity-35' />
      </motion.div>
      <Particles className='absolute inset-0 opacity-60' />
      <div className='absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-background' />

      <motion.div style={{ y: yFg }} className='relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 md:px-6'>
        <AnimatedContent>
          <SplitText text={headline} className='max-w-4xl font-[var(--font-heading)] text-5xl font-bold leading-none text-foreground md:text-7xl' />
          <BlurText text={subheadline} className='mt-6 max-w-2xl font-[var(--font-body)] text-lg text-muted-foreground' />
          <div className='mt-8 flex flex-col gap-4 sm:flex-row'>
            {primaryCta && (
              <Button className='bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold transition-all duration-200 hover:scale-105' asChild>
                <a href={primaryCta.href}>{primaryCta.label}</a>
              </Button>
            )}
            {secondaryCta && (
              <Button variant='outline' className='border-border px-8 py-6 text-lg text-foreground transition-all duration-200 hover:scale-105 hover:bg-accent' asChild>
                <a href={secondaryCta.href}>{secondaryCta.label}</a>
              </Button>
            )}
          </div>
        </AnimatedContent>
      </motion.div>
    </section>
  )
}
