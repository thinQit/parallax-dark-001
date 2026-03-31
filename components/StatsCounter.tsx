'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'

interface StatsCounterProps {
  value?: number
  label?: string
  suffix?: string
}

export default function StatsCounter({
  value = 120,
  label = 'Projects Shipped',
  suffix = '+',
}: Partial<StatsCounterProps>) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      let start = 0
      const step = Math.ceil(value / 40)
      const id = setInterval(() => {
        start += step
        if (start >= value) {
          setCount(value)
          clearInterval(id)
        } else {
          setCount(start)
        }
      }, 25)
      io.disconnect()
    })
    io.observe(el)
    return () => io.disconnect()
  }, [value])

  return (
    <AnimatedContent>
      <div ref={ref} className='text-center'>
        <p className='font-["Rajdhani"] text-5xl font-bold text-cyan-400'>{count}{suffix}</p>
        <p className='mt-2 font-["Barlow"] text-sm text-[#c0c0c0]'>{label}</p>
      </div>
    </AnimatedContent>
  )
}
