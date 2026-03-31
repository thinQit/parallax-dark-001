'use client'

import { ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { AnimatedContent } from '@/components/ui/effects/animated-content'

interface ParallaxSectionProps {
  children?: ReactNode
  background?: ReactNode
  bgSpeed?: number
  fgSpeed?: number
  className?: string
}

export default function ParallaxSection({
  children,
  background,
  bgSpeed = 60,
  fgSpeed = -30,
  className = '',
}: Partial<ParallaxSectionProps>) {
  const { scrollYProgress } = useScroll()
  const yBg = useTransform(scrollYProgress, [0, 1], [0, bgSpeed])
  const yFg = useTransform(scrollYProgress, [0, 1], [0, fgSpeed])

  return (
    <section className={'relative overflow-hidden ' + className}>
      <motion.div style={{ y: yBg }} className='absolute inset-0'>{background}</motion.div>
      <motion.div style={{ y: yFg }} className='relative'>
        <AnimatedContent>{children}</AnimatedContent>
      </motion.div>
    </section>
  )
}
