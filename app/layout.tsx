import type { Metadata } from 'next'
import './globals.css'

const SITE_URL = 'https://www.rejuvenateskinexperts.co.uk'
const SITE_NAME = 'Rejuvenate Skin Experts'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Rejuvenate Skin Experts | Cardiff\'s Premier Skin Clinic',
    template: '%s | Rejuvenate Skin Experts Cardiff',
  },
  description: 'Results-driven skincare backed by 17 years of expertise. Microneedling, lymphatic facials, RF microneedling & professional training in Cardiff Bay. 418+ five-star reviews.',
  keywords: ['skin clinic Cardiff', 'microneedling Cardiff', 'lymphatic facial Cardiff', 'RF microneedling Cardiff', 'Dermalogica Cardiff', 'Amatus skincare', 'skin specialist Cardiff Bay', 'facial treatments Cardiff', 'acne scarring treatment Cardiff', 'chemical peel Cardiff'],
  authors: [{ name: 'Rejuvenate Skin Experts' }],
  creator: 'Rejuvenate Skin Experts',
  publisher: 'Rejuvenate Skin Experts',
  formatDetection: { telephone: true, email: true, address: true },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Rejuvenate Skin Experts | Cardiff\'s Premier Skin Clinic',
    description: 'Results-driven skincare backed by 17 years of expertise. Microneedling, lymphatic facials, RF treatments & professional training in Cardiff Bay. 5.0 stars from 418+ reviews.',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Rejuvenate Skin Experts - Cardiff\'s Premier Skin Clinic',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rejuvenate Skin Experts | Cardiff\'s Premier Skin Clinic',
    description: 'Results-driven skincare backed by 17 years of expertise. 5.0 stars from 418+ reviews in Cardiff Bay.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // google: 'your-google-verification-code',
  },
}

function LocalBusinessJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: 'Rejuvenate Skin Experts',
    alternateName: 'Rejuvenate Skin Experts Cardiff',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og-image.jpg`,
    description: 'Cardiff\'s premier skin clinic offering microneedling, lymphatic facials, RF microneedling, chemical peels, and professional skincare training. 17 years of expertise. 5.0 stars from 418+ reviews.',
    telephone: '+44',
    email: 'hello@rejuvenateskinexperts.co.uk',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Unit 17, Wilcox House, Dunleavy Drive',
      addressLocality: 'Cardiff',
      addressRegion: 'Wales',
      postalCode: 'CF11 0BA',
      addressCountry: 'GB',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 51.4573,
      longitude: -3.1946,
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Monday', opens: '09:30', closes: '19:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Tuesday', opens: '09:30', closes: '21:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Wednesday', opens: '09:30', closes: '21:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Thursday', opens: '09:30', closes: '21:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '09:30', closes: '20:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '17:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '11:00', closes: '17:00' },
    ],
    priceRange: '££',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '418',
      bestRating: '5',
      worstRating: '1',
    },
    sameAs: [
      'https://www.instagram.com/rejuvenateskinexperts',
      'https://www.facebook.com/rejuvenateskinexperts',
      'https://www.fresha.com/book-now/rejuvenate-skin-experts-8rz0nvmk/services',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Skin Treatments',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Luxury Lymphatic Lift Facial', description: 'Holistic lymphatic drainage facial with breathwork and ozone steaming.' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Microneedling Facial', description: 'Precision microneedling for acne scarring, pigmentation, and anti-ageing.' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'RF Microneedling', description: 'Radiofrequency microneedling for skin tightening and collagen remodelling.' } },
      ],
    },
    founder: {
      '@type': 'Person',
      name: 'Natalie Price',
      jobTitle: 'Founder & Lead Skin Specialist',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300;1,9..40,400&family=Dancing+Script:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <LocalBusinessJsonLd />
      </head>
      <body>{children}</body>
    </html>
  )
}
