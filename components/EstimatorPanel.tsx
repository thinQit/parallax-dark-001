'use client'

import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'

export default function EstimatorPanel() {
  const [scope, setScope] = useState('mid')
  const [timeline, setTimeline] = useState('standard')

  const estimate = useMemo(() => {
    const base = scope === 'small' ? 12000 : scope === 'mid' ? 28000 : 52000
    const multiplier = timeline === 'rush' ? 1.25 : timeline === 'extended' ? 0.9 : 1
    return Math.round(base * multiplier)
  }, [scope, timeline])

  return (
    <AnimatedContent>
      <Card className='rounded-xl border border-white/10 bg-[#111111] p-6'>
        <h3 className='font-["Rajdhani"] text-2xl text-[#fafafa]'>Project Estimator</h3>
        <div className='mt-4 grid gap-4 md:grid-cols-2'>
          <select value={scope} onChange={(e) => setScope(e.target.value)} className='rounded-md border border-white/15 bg-[#0f0f10] p-3 text-[#fafafa]'>
            <option value='small'>Starter Build</option>
            <option value='mid'>Growth Build</option>
            <option value='large'>Flagship Build</option>
          </select>
          <select value={timeline} onChange={(e) => setTimeline(e.target.value)} className='rounded-md border border-white/15 bg-[#0f0f10] p-3 text-[#fafafa]'>
            <option value='standard'>Standard Timeline</option>
            <option value='rush'>Rush Delivery</option>
            <option value='extended'>Extended Timeline</option>
          </select>
        </div>
        <p className='mt-6 font-["Rajdhani"] text-4xl text-cyan-400'>$ {estimate.toLocaleString()}</p>
        <p className='text-sm text-[#c0c0c0]'>Estimated investment range</p>
        <Button className='mt-5 bg-cyan-500 text-black hover:bg-cyan-400'>Request Detailed Quote</Button>
      </Card>
    </AnimatedContent>
  )
}
