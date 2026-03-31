'use client'

import { Card } from '@/components/ui/card'
import { AnimatedContent } from '@/components/ui/effects/animated-content'

interface TestimonialCardProps {
  quote?: string
  name?: string
  role?: string
}

export default function TestimonialCard({
  quote = 'Lumina transformed our launch into a cinematic digital story that actually converted.',
  name = 'Elena Marquez',
  role = 'Marketing Director, Vanta Motors',
}: Partial<TestimonialCardProps>) {
  return (
    <AnimatedContent>
      <Card className='rounded-xl border border-white/10 bg-[#111111] p-6'>
        <p className='font-["Rajdhani"] text-5xl leading-none text-cyan-400/60'>“</p>
        <p className='-mt-3 font-["Barlow"] text-lg leading-tight text-[#fafafa]'>{quote}</p>
        <div className='mt-4 h-[2px] w-16 bg-cyan-400' />
        <p className='mt-4 font-["Rajdhani"] text-base text-[#fafafa]'>{name}</p>
        <p className='text-sm text-[#c0c0c0]'>{role}</p>
      </Card>
    </AnimatedContent>
  )
}
