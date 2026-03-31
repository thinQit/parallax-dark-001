'use client'

import { ReactNode } from 'react'
import { TiltedCard } from '@/components/ui/effects/tilted-card'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { cn } from '@/lib/utils'

interface TiltCardProps {
  title?: string
  description?: string
  children?: ReactNode
  className?: string
}

export default function TiltCard({
  title = 'Service',
  description = 'Cinematic-grade digital execution.',
  children,
  className = '',
}: Partial<TiltCardProps>) {
  return (
    <AnimatedContent>
      <TiltedCard className='h-full'>
        <div className={cn('rounded-xl border border-cyan-400/30 bg-[#111111] p-6 shadow-[0_0_30px_-20px_rgba(34,211,238,0.8)]', className)}>
          <h3 className='font-["Rajdhani"] text-2xl font-semibold text-[#fafafa]'>{title}</h3>
          <p className='mt-2 font-["Barlow"] text-sm text-[#c0c0c0]'>{description}</p>
          {children && <div className='mt-4'>{children}</div>}
        </div>
      </TiltedCard>
    </AnimatedContent>
  )
}
