import type { Metadata } from 'next'

const SITE_URL = 'https://www.rejuvenateskinexperts.co.uk'

export const metadata: Metadata = {
  title: 'Before & After Results | Skin Transformations Cardiff',
  description: 'Real before and after results from Rejuvenate Skin Experts. Acne scarring, rosacea, pigmentation & skin laxity transformations. No filters, no editing.',
  alternates: { canonical: `${SITE_URL}/results` },
  openGraph: {
    title: 'Before & After Skin Results | Rejuvenate Cardiff',
    description: 'Real before and after skin transformations. Acne scarring, rosacea, pigmentation results.',
    url: `${SITE_URL}/results`,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
}

function ResultsJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Results', item: `${SITE_URL}/results` },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default function ResultsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ResultsJsonLd />
      {children}
    </>
  )
}
