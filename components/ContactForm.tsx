'use client'

import { useState } from 'react'
import { AnimatedContent } from '@/components/ui/effects/animated-content'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [done, setDone] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !message) return
    setDone(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <AnimatedContent>
      <form onSubmit={onSubmit} className='space-y-4 rounded-xl border border-white/10 bg-[#111111] p-6'>
        <h3 className='font-["Rajdhani"] text-2xl text-[#fafafa]'>Let’s Talk</h3>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder='Your name' />
        <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email address' type='email' />
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder='Project goals' className='min-h-32 w-full rounded-md border border-white/15 bg-[#0f0f10] p-3 text-[#fafafa]' />
        <Button className='bg-cyan-500 text-black hover:bg-cyan-400' type='submit'>Send Inquiry</Button>
        {done && <p className='text-sm text-cyan-300'>Thanks! Your message has been sent.</p>}
      </form>
    </AnimatedContent>
  )
}
