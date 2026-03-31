'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { cn } from '@/lib/utils'

interface FilterChipsProps {
  options?: string[]
  multiple?: boolean
}

export default function FilterChips({
  options = ['Brand', 'Web', 'Motion', 'Campaign', '3D'],
  multiple = true,
}: Partial<FilterChipsProps>) {
  const [selected, setSelected] = useState<string[]>([])

  const toggle = (opt: string) => {
    if (multiple) {
      setSelected((prev) => (prev.includes(opt) ? prev.filter((v) => v !== opt) : [...prev, opt]))
    } else {
      setSelected((prev) => (prev[0] === opt ? [] : [opt]))
    }
  }

  return (
    <AnimatedContent>
      <div className='space-y-4'>
        <div className='flex flex-wrap gap-2'>
          {options.map((opt) => {
            const active = selected.includes(opt)
            return (
              <button
                key={opt}
                onClick={() => toggle(opt)}
                className={cn('rounded-full border px-4 py-2 text-sm transition', active ? 'border-cyan-400 bg-cyan-400/15 text-cyan-300' : 'border-white/15 text-[#c0c0c0] hover:border-white/30')}
              >
                {opt}
              </button>
            )
          })}
        </div>
        <AnimatePresence mode='wait'>
          <motion.p key={selected.join(',')} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className='text-sm text-[#c0c0c0]'>
            {selected.length ? 'Active filters: ' + selected.join(', ') : 'No filters selected'}
          </motion.p>
        </AnimatePresence>
      </div>
    </AnimatedContent>
  )
}
