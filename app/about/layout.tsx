import type { Metadata } from 'next'

const SITE_URL = 'https://www.rejuvenateskinexperts.co.uk'

export const metadata: Metadata = {
  title: 'About Us | Meet the Team Behind Cardiff\'s Top Skin Clinic',
  description: 'Meet Natalie Price and the Rejuvenate team. 17 years of expertise in microneedling and lymphatic drainage. The story behind Cardiff\'s most-reviewed skin clinic.',
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: 'About Rejuvenate Skin Experts | Cardiff Skin Clinic Team',
    description: 'Meet Natalie Price and the team. 17 years of skin expertise in Cardiff Bay.',
    url: `${SITE_URL}/about`,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
}

function AboutJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
        ],
      },
      {
        '@type': 'AboutPage',
        name: 'About Rejuvenate Skin Experts',
        description: 'The story behind Cardiff\'s most-reviewed skin clinic, founded by Natalie Price.',
        mainEntity: {
          '@type': 'Person',
          name: 'Natalie Price',
          jobTitle: 'Founder & Lead Skin Specialist',
          worksFor: { '@type': 'BeautySalon', name: 'Rejuvenate Skin Experts' },
          description: '17 years of expertise in microneedling and lymphatic drainage. Internationally trained, ABT-accredited skin specialist.',
        },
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

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AboutJsonLd />
      {children}
    </>
  )
}
