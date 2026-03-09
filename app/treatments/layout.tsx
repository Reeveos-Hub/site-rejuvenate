import type { Metadata } from 'next'

const SITE_URL = 'https://www.rejuvenateskinexperts.co.uk'

export const metadata: Metadata = {
  title: 'Skin Treatments Cardiff | Microneedling, Lymphatic & RF Facials',
  description: 'Explore our full treatment menu: microneedling, luxury lymphatic lift, RF microneedling, chemical peels, dermaplaning & more. Results-driven facials in Cardiff Bay from £100.',
  alternates: { canonical: `${SITE_URL}/treatments` },
  openGraph: {
    title: 'Skin Treatments Cardiff | Microneedling, Lymphatic & RF Facials',
    description: 'Explore our full treatment menu: microneedling, luxury lymphatic lift, RF microneedling, chemical peels & more in Cardiff Bay.',
    url: `${SITE_URL}/treatments`,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
}

function TreatmentsJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Treatments', item: `${SITE_URL}/treatments` },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Skin Treatments at Rejuvenate Skin Experts',
        itemListElement: [
          { '@type': 'ListItem', position: 1, item: { '@type': 'Service', name: 'Luxury Lymphatic Lift Facial', description: 'Holistic lymphatic drainage facial combining breathwork, ozone steaming, and therapeutic massage. 75 min. From £165.', provider: { '@type': 'BeautySalon', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '165', priceCurrency: 'GBP' } } },
          { '@type': 'ListItem', position: 2, item: { '@type': 'Service', name: 'Microneedling Facial', description: 'Precision microneedling for acne scarring, pigmentation, and anti-ageing. 60 min. From £165.', provider: { '@type': 'BeautySalon', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '165', priceCurrency: 'GBP' } } },
          { '@type': 'ListItem', position: 3, item: { '@type': 'Service', name: 'RF Microneedling (Face)', description: 'Radiofrequency microneedling for skin tightening and collagen remodelling. 90 min. From £295.', provider: { '@type': 'BeautySalon', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '295', priceCurrency: 'GBP' } } },
          { '@type': 'ListItem', position: 4, item: { '@type': 'Service', name: 'Microneedling with Exosomes', description: 'Next-generation cellular regeneration with exosome boosters. 75 min. £315.', provider: { '@type': 'BeautySalon', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '315', priceCurrency: 'GBP' } } },
          { '@type': 'ListItem', position: 5, item: { '@type': 'Service', name: 'Chemical Face Peel', description: 'Professional-grade AHA and BHA peels tailored to your skin. 45-60 min. From £100.', provider: { '@type': 'BeautySalon', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '100', priceCurrency: 'GBP' } } },
          { '@type': 'ListItem', position: 6, item: { '@type': 'Service', name: 'Ultimate Skin Rejuvenation Ritual', description: 'Complete experience: microneedling, exosomes, LED therapy, lymphatic drainage. 120 min. From £330.', provider: { '@type': 'BeautySalon', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '330', priceCurrency: 'GBP' } } },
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

export default function TreatmentsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TreatmentsJsonLd />
      {children}
    </>
  )
}
