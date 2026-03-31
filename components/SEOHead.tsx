"use client";

import Head from 'next/head'

interface SEOHeadProps {
  title?: string
  description?: string
  ogImage?: string
}

export default function SEOHead({
  title = 'Lumina Studios | Cinematic Creative Agency',
  description = 'Lumina Studios builds premium dark-mode digital experiences with cinematic parallax and conversion-focused design.',
  ogImage = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1600,h_900,g_auto,q_auto:best,f_auto/v1771577684/site-images/automotive/15554999.jpg',
}: Partial<SEOHeadProps>) {
  return (
    <Head>
      <title>{title}</title>
      <meta name='description' content={description} />
      <meta property='og:title' content={title} />
      <meta property='og:description' content={description} />
      <meta property='og:image' content={ogImage} />
      <meta name='twitter:card' content='summary_large_image' />
    </Head>
  )
}
