import type { Metadata } from 'next'

const SITE_URL = 'https://www.rejuvenateskinexperts.co.uk'

export const metadata: Metadata = {
  title: 'Contact Us | Book a Consultation in Cardiff Bay',
  description: 'Contact Rejuvenate Skin Experts in Cardiff Bay. Book online via Fresha, send an enquiry, or visit us at Unit 17, Wilcox House, Dunleavy Drive, CF11 0BA. Open 7 days.',
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: 'Contact Rejuvenate Skin Experts | Cardiff Bay',
    description: 'Book online, send an enquiry, or visit us in Cardiff Bay. Open 7 days a week.',
    url: `${SITE_URL}/contact`,
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
}

function ContactJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ContactJsonLd />
      {children}
    </>
  )
}
