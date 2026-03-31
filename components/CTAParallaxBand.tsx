'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { Particles } from '@/components/ui/backgrounds/particles'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'

export default function CTAParallaxBand() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -80])

  return (
    <section className='relative overflow-hidden py-24'>
      <motion.div style={{ y }} className='absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-cyan-500/10' />
      <Particles className='absolute inset-0 opacity-40' />
      <AnimatedContent>
        <div className='relative mx-auto max-w-4xl rounded-2xl border border-cyan-400/30 bg-[#0d0d0f]/90 p-10 text-center'>
          <h2 className='font-["Rajdhani"] text-4xl font-bold text-[#fafafa]'>Ready to Build Something Iconic?</h2>
          <p className='mt-3 font-["Barlow"] text-[#c0c0c0]'>Let’s launch a cinematic web presence built for speed and conversion.</p>
          <div className='mt-6 flex justify-center gap-3'>
            <Button className='bg-cyan-500 text-black hover:bg-cyan-400'>Start Project</Button>
            <Button variant='outline' className='border-white/20 text-[#fafafa] hover:bg-white/5'>See Case Studies</Button>
          </div>
        </div>
      </AnimatedContent>
    </section>
  )
}
