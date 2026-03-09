import type { Metadata } from 'next'

const SITE_URL = 'https://www.rejuvenateskinexperts.co.uk'

export const metadata: Metadata = {
  title: 'Skin Intelligence Blog | Skincare Education & Tips Cardiff',
  description: 'Evidence-based skincare education from Rejuvenate Skin Experts. Articles on microneedling, rosacea, sensitive skin, AI consultations, and lymphatic drainage.',
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: 'Skin Intelligence Blog | Rejuvenate Skin Experts',
    description: 'Evidence-based skincare education: microneedling, rosacea, sensitive skin & more.',
    url: `${SITE_URL}/blog`,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
}

function BlogJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BlogJsonLd />
      {children}
    </>
  )
}
