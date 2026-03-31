'use client'

import { Clock3, Target, Wrench } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { AnimatedContent } from '@/components/ui/effects/animated-content'

interface VehicleSpecCardProps {
  project?: string
  timeline?: string
  deliverables?: string
  outcome?: string
}

export default function VehicleSpecCard({
  project = 'Apex GT Launch Experience',
  timeline = '6 weeks',
  deliverables = 'Web design, 3D interactions, campaign landing pages',
  outcome = '+48% engagement and +31% lead conversion',
}: Partial<VehicleSpecCardProps>) {
  return (
    <AnimatedContent>
      <Card className='rounded-xl border border-white/10 bg-[#111111] p-6'>
        <h3 className='font-["Rajdhani"] text-xl font-bold text-[#fafafa]'>{project}</h3>
        <div className='mt-4 space-y-3 text-sm text-[#c0c0c0]'>
          <p className='flex items-center gap-2'><Clock3 className='h-4 w-4 text-cyan-400' /> {timeline}</p>
          <p className='flex items-center gap-2'><Wrench className='h-4 w-4 text-cyan-400' /> {deliverables}</p>
          <p className='flex items-center gap-2'><Target className='h-4 w-4 text-cyan-400' /> {outcome}</p>
        </div>
      </Card>
    </AnimatedContent>
  )
}
