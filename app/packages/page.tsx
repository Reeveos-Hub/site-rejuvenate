'use client'

import { useEffect, useRef } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ArrowRight, Check } from 'lucide-react'

function RevealSection({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el) } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className ?? ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

const packages = [
  {
    name: '18-Week Intensive Correction Plan',
    badge: 'Most Popular',
    price: '£990',
    priceNote: 'Klarna & Clearpay available',
    tagline: 'The complete skin transformation.',
    dark: true,
    includes: [
      '6 × Microneedling Facials (1 hour each)',
      'LED Light Therapy (Red / Blue / Yellow)',
      'Dermaplaning in every session',
      'Ozone Steamer preparation',
      'Stayve AC Stem Boosters',
      'Full-size Peelieve post-treatment cream',
      '15% off Amatus homecare throughout',
      '10% off subsequent 12-month plans',
    ],
    bestFor: 'Active acne, deep scarring, rosacea, structural skin changes',
    color: '#1A2E1A',
    textColor: '#F5F0E8',
  },
  {
    name: 'Lymphatic Correction Package',
    badge: 'Holistic',
    price: 'POA',
    priceNote: 'Tailored to your skin goals',
    tagline: 'Lymphatic drainage, corrected.',
    dark: false,
    includes: [
      'Bespoke lymphatic correction plan',
      'Course of Luxury Lymphatic Lift Facials',
      'Homecare recommendations',
      'Progress check-ins',
      'Tailored to your timeline and budget',
    ],
    bestFor: 'Persistent puffiness, rosacea, immune-compromised skin, pre/post-surgery',
    color: '#F0D9D0',
    textColor: '#1A1A1A',
  },
  {
    name: 'Ultimate Skin Rejuvenation Ritual',
    badge: 'Signature',
    price: 'From £330',
    priceNote: 'Single session luxury',
    tagline: 'The full experience, in one session.',
    dark: false,
    includes: [
      'Microneedling with Exosome Boosters',
      'Red LED Light Therapy',
      'Lymphatic Drainage Massage',
      'Stayve AC Stem Serum application',
      'Peelieve moisturiser',
      '120 minute treatment',
    ],
    bestFor: 'Anti-ageing, complete skin reset, pre-event, milestone moments',
    color: '#EDE6D8',
    textColor: '#1A1A1A',
  },
  {
    name: 'The Quick Fix Glow Up',
    badge: 'Express',
    price: '£115',
    priceNote: '45 minutes · No downtime',
    tagline: 'Instant radiance when you need it most.',
    dark: false,
    includes: [
      'Express Lymphatic Lift Facial',
      'Ozone steam cleanse',
      'Targeted drainage massage',
      'Brightening serum infusion',
      'Instant lifted, glowing result',
    ],
    bestFor: 'Pre-event, maintenance, first-time clients, instant results',
    color: '#F5F0E8',
    textColor: '#1A1A1A',
  },
]

export default function PackagesPage() {
  return (
      <main id="main-content" className="bg-cream">
      <Navigation />

      {/* Hero */}
      <section className="pt-40 pb-20 bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blush/40 blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="font-script text-rose-gold text-xl mb-4" style={{ fontFamily: 'Dancing Script, cursive' }}>commit to the journey</p>
            <h1
              className="font-serif text-forest mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(3rem, 7vw, 5.5rem)', lineHeight: 0.95 }}
            >
              Treatment<br />
              <em style={{ color: '#C4A882' }}>Packages</em>
            </h1>
            <p className="text-forest/60 text-lg leading-relaxed max-w-xl" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
              Single treatments deliver results. Packages deliver transformation. Every package
              at Rejuvenate is designed around a complete skin journey — clinical treatment,
              homecare support, and measurable outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="space-y-8">
            {packages.map((pkg, i) => (
              <RevealSection key={pkg.name} delay={i * 80}>
                  <div
                    className="rounded-3xl p-6 sm:p-8 lg:p-12 grid lg:grid-cols-3 gap-8 lg:gap-10"
                  style={{ background: pkg.color, color: pkg.textColor }}
                >
                  {/* Left: title */}
                  <div className="lg:col-span-1">
                    <span
                      className="text-xs px-3 py-1 rounded-full inline-block mb-4 border"
                      style={{
                        fontFamily: 'DM Sans, sans-serif',
                        borderColor: pkg.dark ? 'rgba(196,168,130,0.4)' : 'rgba(26,46,26,0.2)',
                        color: pkg.dark ? '#C4A882' : '#1A2E1A',
                        background: 'transparent',
                      }}
                    >
                      {pkg.badge}
                    </span>
                    <h3
                      className="font-serif mb-3"
                      style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', lineHeight: 1.1, color: pkg.dark ? '#F5F0E8' : '#1A2E1A' }}
                    >
                      {pkg.name}
                    </h3>
                    <p style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, color: pkg.dark ? 'rgba(245,240,232,0.6)' : 'rgba(26,26,26,0.55)' }} className="mb-6 leading-relaxed">
                      {pkg.tagline}
                    </p>
                    <div>
                      <p className="font-serif" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500, fontSize: '2.2rem', color: pkg.dark ? '#C4A882' : '#1A2E1A' }}>
                        {pkg.price}
                      </p>
                      <p style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: '0.75rem', color: pkg.dark ? 'rgba(245,240,232,0.4)' : 'rgba(26,26,26,0.4)' }}>
                        {pkg.priceNote}
                      </p>
                    </div>
                  </div>

                  {/* Middle: includes */}
                  <div className="lg:col-span-1">
                    <p
                      className="text-xs tracking-widest uppercase mb-4"
                      style={{ fontFamily: 'DM Sans, sans-serif', color: pkg.dark ? 'rgba(196,168,130,0.7)' : 'rgba(26,46,26,0.4)' }}
                    >
                      What's Included
                    </p>
                    <ul className="space-y-2.5">
                      {pkg.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, color: pkg.dark ? 'rgba(245,240,232,0.7)' : 'rgba(26,26,26,0.65)' }}>
                          <Check size={13} className="mt-0.5 shrink-0 text-rose-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: best for + CTA */}
                  <div className="lg:col-span-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs tracking-widest uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif', color: pkg.dark ? 'rgba(196,168,130,0.7)' : 'rgba(26,46,26,0.4)' }}>Best For</p>
                      <p className="text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, color: pkg.dark ? 'rgba(245,240,232,0.65)' : 'rgba(26,26,26,0.6)', fontStyle: 'italic' }}>
                        {pkg.bestFor}
                      </p>
                    </div>
                    <div className="flex flex-col gap-3 mt-8">
                      <a
                        href="https://www.fresha.com/book-now/rejuvenate-skin-experts-8rz0nvmk/services"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-center py-3.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-[1.02] inline-flex items-center justify-center gap-2"
                        style={{
                          fontFamily: 'DM Sans, sans-serif',
                          background: pkg.dark ? '#C4A882' : '#1A2E1A',
                          color: pkg.dark ? '#1A2E1A' : '#F5F0E8',
                        }}
                      >
                        Book This Package <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Klarna note */}
      <section className="py-16 bg-mist">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h3 className="font-serif text-forest text-2xl mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}>
            Flexible Payment Options
          </h3>
          <p className="text-forest/60 leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
            We offer Klarna and Clearpay on treatment packages, making it easy to spread the cost
            of your skin transformation. Speak to us at your consultation about payment options.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
