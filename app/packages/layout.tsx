import type { Metadata } from 'next'

const SITE_URL = 'https://www.rejuvenateskinexperts.co.uk'

export const metadata: Metadata = {
  title: 'Treatment Packages Cardiff | 18-Week Skin Transformation Plans',
  description: 'Skin treatment packages for lasting results. 18-Week Intensive Correction Plan (£990), Lymphatic Correction, Ultimate Ritual & Quick Fix Glow Up. Klarna & Clearpay available.',
  alternates: { canonical: `${SITE_URL}/packages` },
  openGraph: {
    title: 'Treatment Packages | Rejuvenate Skin Experts Cardiff',
    description: 'Comprehensive skin transformation packages. Klarna & Clearpay available.',
    url: `${SITE_URL}/packages`,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
}

function PackagesJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Packages', item: `${SITE_URL}/packages` },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Treatment Packages',
        itemListElement: [
          { '@type': 'ListItem', position: 1, item: { '@type': 'Service', name: '18-Week Intensive Correction Plan', description: '6 microneedling facials with LED therapy, dermaplaning, boosters, and full-size Peelieve cream. 15% off homecare.', provider: { '@type': 'BeautySalon', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '990', priceCurrency: 'GBP' } } },
          { '@type': 'ListItem', position: 2, item: { '@type': 'Service', name: 'Ultimate Skin Rejuvenation Ritual', description: 'Microneedling with exosomes, LED therapy, lymphatic drainage in one 120-min session.', provider: { '@type': 'BeautySalon', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '330', priceCurrency: 'GBP' } } },
          { '@type': 'ListItem', position: 3, item: { '@type': 'Service', name: 'The Quick Fix Glow Up', description: 'Express 45-min lymphatic facial for instant radiance. No downtime.', provider: { '@type': 'BeautySalon', name: 'Rejuvenate Skin Experts' }, offers: { '@type': 'Offer', price: '115', priceCurrency: 'GBP' } } },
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

export default function PackagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PackagesJsonLd />
      {children}
    </>
  )
}
