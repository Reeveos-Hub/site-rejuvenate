import type { Metadata } from 'next'

const SITE_URL = 'https://www.rejuvenateskinexperts.co.uk'

export const metadata: Metadata = {
  title: 'Shop Skincare | Amatus & Dermalogica Products Cardiff',
  description: 'Shop Amatus skincare (max 20 ingredients) and Dermalogica professional products. Clinic-tested formulations for sensitive, acne-prone, and ageing skin. Free shipping available.',
  alternates: { canonical: `${SITE_URL}/shop` },
  openGraph: {
    title: 'Skincare Shop | Amatus & Dermalogica | Rejuvenate Skin Experts',
    description: 'Clinic-tested skincare: Amatus (max 20 ingredients) and Dermalogica professional products.',
    url: `${SITE_URL}/shop`,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
}

function ShopJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE_URL}/shop` },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Skincare Products',
        itemListElement: [
          { '@type': 'ListItem', position: 1, item: { '@type': 'Product', name: 'Amatus Gentle 3-Step Routine', description: 'Complete gentle routine for sensitive and dry skin. Cleanser, treatment, moisturiser.', brand: { '@type': 'Brand', name: 'Amatus' }, offers: { '@type': 'Offer', price: '189.00', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' } } },
          { '@type': 'ListItem', position: 2, item: { '@type': 'Product', name: 'Amatus Complex 3-Step Routine', description: 'Complete complex routine for acne, pigmentation, and ageing skin.', brand: { '@type': 'Brand', name: 'Amatus' }, offers: { '@type': 'Offer', price: '188.95', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' } } },
          { '@type': 'ListItem', position: 3, item: { '@type': 'Product', name: 'Brightening & Anti-Ageing Super Serum', description: 'Peptides, niacinamide, hyaluronic acid for fine lines and radiance.', brand: { '@type': 'Brand', name: 'Amatus' }, offers: { '@type': 'Offer', price: '70.00', priceCurrency: 'GBP', availability: 'https://schema.org/InStock' } } },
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

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ShopJsonLd />
      {children}
    </>
  )
}
