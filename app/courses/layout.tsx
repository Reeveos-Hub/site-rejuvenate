import type { Metadata } from 'next'

const SITE_URL = 'https://www.rejuvenateskinexperts.co.uk'

export const metadata: Metadata = {
  title: 'Beauty Training Courses Cardiff | ABT & CPD Accredited',
  description: 'Professional beauty training courses in Cardiff: microneedling, dermaplaning, chemical peels, facials, nails & lashes. ABT accredited, CPD certified. Taught by Natalie Price.',
  alternates: { canonical: `${SITE_URL}/courses` },
  openGraph: {
    title: 'Beauty Training Courses Cardiff | ABT & CPD Accredited',
    description: 'Professional beauty training: microneedling, dermaplaning, chemical peels & more. ABT accredited, CPD certified.',
    url: `${SITE_URL}/courses`,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
}

function CoursesJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Courses', item: `${SITE_URL}/courses` },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Professional Training Courses',
        itemListElement: [
          { '@type': 'ListItem', position: 1, item: { '@type': 'Course', name: 'Microneedling Training', description: 'Hands-on microneedling training covering skin analysis, needle depth, treatment protocols. ABT accredited. 1 day.', provider: { '@type': 'Organization', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '250', priceCurrency: 'GBP' }, educationalCredentialAwarded: 'ABT Accredited Certificate' } },
          { '@type': 'ListItem', position: 2, item: { '@type': 'Course', name: 'Dermaplaning Course', description: 'Master surgical scalpel exfoliation for advanced facial treatments. CPD certified. 1 day.', provider: { '@type': 'Organization', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '249', priceCurrency: 'GBP' }, educationalCredentialAwarded: 'CPD Certificate' } },
          { '@type': 'ListItem', position: 3, item: { '@type': 'Course', name: 'Chemical Face Peel Course', description: 'AHAs, BHAs, and combination peels theory, selection, and application. CPD certified. 1 day.', provider: { '@type': 'Organization', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '249', priceCurrency: 'GBP' }, educationalCredentialAwarded: 'CPD Certificate' } },
          { '@type': 'ListItem', position: 4, item: { '@type': 'Course', name: 'Facial Course', description: 'Essential foundation: skin analysis, facial massage, product selection. 1 day.', provider: { '@type': 'Organization', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '219', priceCurrency: 'GBP' } } },
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CoursesJsonLd />
      {children}
    </>
  )
}
