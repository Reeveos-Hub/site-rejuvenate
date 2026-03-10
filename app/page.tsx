'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Star, ChevronRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

// Botanical SVG decorations
function BotanicalLeaf({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M60 190 C60 190 10 140 10 90 C10 40 35 10 60 10 C85 10 110 40 110 90 C110 140 60 190 60 190Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      <line x1="60" y1="10" x2="60" y2="190" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
      <path d="M60 50 C45 60 35 75 40 90" stroke="currentColor" strokeWidth="0.6" opacity="0.25" />
      <path d="M60 50 C75 60 85 75 80 90" stroke="currentColor" strokeWidth="0.6" opacity="0.25" />
      <path d="M60 90 C40 100 28 118 35 135" stroke="currentColor" strokeWidth="0.6" opacity="0.25" />
      <path d="M60 90 C80 100 92 118 85 135" stroke="currentColor" strokeWidth="0.6" opacity="0.25" />
    </svg>
  )
}

function OvalImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ borderRadius: '50% / 40%' }}>
      <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
    </div>
  )
}

// Reveal on scroll hook
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          obs.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

function RevealSection({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className={`reveal ${className ?? ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function HomePage() {
  return (
      <main id="main-content" className="bg-cream overflow-x-hidden">
      <Navigation />

      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
        {/* Botanical bg elements */}
        <BotanicalLeaf className="absolute top-10 right-[5%] w-32 h-52 text-forest opacity-[0.06] pointer-events-none" />
        <BotanicalLeaf className="absolute bottom-20 left-[3%] w-20 h-36 text-forest opacity-[0.04] pointer-events-none rotate-45" />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center">
            {/* Left — text */}
            <div className="order-2 lg:order-1">
              <p
                className="font-script text-rose-gold text-xl mb-4"
                style={{ fontFamily: 'Dancing Script, cursive' }}
              >
                Cardiff's Premier Skin Clinic
              </p>
              <h1
                className="font-serif text-forest leading-[0.95] mb-6"
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontWeight: 400,
                  fontSize: 'clamp(3.2rem, 7vw, 6rem)',
                }}
              >
                Rejuvenate
                <br />
                <em style={{ fontStyle: 'italic', color: '#C4A882' }}>Your Skin.</em>
                <br />
                Restore
                <br />
                Your Glow.
              </h1>
              <p
                className="text-forest/60 text-lg leading-relaxed mb-8 max-w-md"
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
              >
                Results-driven facials combining clinical microneedling with holistic
                lymphatic healing. Cardiff's most-reviewed skin clinic — 5.0 stars
                from 418+ clients.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <a
                  href="https://portal.rezvo.app/book/rejuvenate-skin-experts"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-forest text-cream px-8 py-4 rounded-full text-sm tracking-wide hover:bg-forest-light transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center gap-2"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Book a Consultation
                  <ArrowRight size={15} />
                </a>
                <Link
                  href="/treatments"
                  className="text-forest text-sm tracking-wide border-b border-forest/30 pb-0.5 hover:border-forest transition-colors"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                >
                  Explore Treatments
                </Link>
              </div>

              {/* Trust badge */}
              <div className="flex items-center gap-2 mt-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="text-rose-gold fill-rose-gold" />
                  ))}
                </div>
                <span className="text-forest/50 text-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                  5.0 from 418+ reviews
                </span>
              </div>
            </div>

            {/* Right — oval image */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
              {/* Decorative ring */}
              <div
                className="absolute inset-0 m-auto"
                style={{
                  width: '90%',
                  height: '90%',
                  borderRadius: '50% / 42%',
                  border: '1px solid rgba(196, 168, 130, 0.25)',
                  transform: 'rotate(-3deg)',
                }}
              />
              <div
                className="relative overflow-hidden shadow-2xl"
                style={{
                  width: 'min(420px, 85vw)',
                  height: 'min(520px, 100vw)',
                  borderRadius: '50% / 42%',
                  background: 'linear-gradient(135deg, #e8e0d0 0%, #d4c8b8 100%)',
                }}
              >
                <img
                  src="/ecomwebdemos/rejuvenate-website/images/home-facial-treatment.jpg"
                  alt="Premium skin treatment at Rejuvenate Skin Experts Cardiff"
                  className="w-full h-full object-cover"
                />
                {/* Warm overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-gold/10 to-transparent" />
              </div>

                {/* Floating stat card */}
                <div
                  className="absolute bottom-8 left-2 sm:-left-4 lg:-left-10 bg-forest text-cream rounded-2xl px-5 py-4 shadow-xl"
                >
                <p className="font-serif text-2xl text-rose-gold" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>17</p>
                <p className="text-cream/70 text-xs tracking-widest uppercase mt-0.5" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>Years Expertise</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-forest/30">
          <span className="text-xs tracking-[0.2em] uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-forest/30 to-transparent" />
        </div>
      </section>

      {/* ─── TRUST STRIP ──────────────────────────────────────────────────── */}
      <section className="bg-forest py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-cream/10">
            {[
              { stat: '17 Years', label: 'Clinical Experience' },
              { stat: '418+', label: 'Five-Star Reviews' },
              { stat: '5.0 ★', label: 'Rating on Fresha' },
              { stat: 'Dermalogica', label: 'Certified Partner' },
            ].map(({ stat, label }) => (
              <div key={stat} className="text-center lg:px-8">
                <p
                  className="font-serif text-rose-gold text-2xl"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}
                >
                  {stat}
                </p>
                <p
                  className="text-cream/50 text-xs tracking-widest uppercase mt-1"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SIGNATURE TREATMENTS ─────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection className="text-center mb-16">
            <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>
              what we do
            </p>
            <h2
              className="font-serif text-forest"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 400,
                fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              }}
            >
              Our Signature Treatments
            </h2>
            <p className="text-forest/50 mt-3 text-lg" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
              Where science meets soul.
            </p>
          </RevealSection>

          <div className="space-y-20">
            {/* Treatment 1 — image left */}
            <RevealSection>
              <div className="grid lg:grid-cols-2 gap-10 items-center">
                <div className="relative">
                    <div
                      className="overflow-hidden"
                      style={{
                        borderRadius: '40% 60% 55% 45% / 45% 40% 60% 55%',
                        height: 'min(480px, 70vw)',
                      }}
                    >
                      <img
                        src="/ecomwebdemos/rejuvenate-website/images/treatment-lymphatic.jpg"
                        alt="Luxury Lymphatic Lift Facial"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-blush rounded-2xl px-4 py-2">
                    <span className="text-forest text-xs tracking-wide uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>Most Relaxing</span>
                  </div>
                </div>
                <div className="lg:pl-10">
                  <p className="text-rose-gold text-xs tracking-[0.25em] uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>01 — Lymphatic</p>
                  <h3
                    className="font-serif text-forest mb-4"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: '2.4rem' }}
                  >
                    Luxury Lymphatic<br />Lift Facial
                  </h3>
                  <p className="text-forest/60 leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                    A transformative holistic treatment that combines breathwork, ozone steaming, and therapeutic
                    drainage massage. Promotes detoxification, reduces inflammation, and delivers an instant lifted,
                    glowing complexion.
                  </p>
                  <p className="text-rose-gold font-serif text-2xl mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>From £165</p>
                  <Link
                    href="/treatments"
                    className="inline-flex items-center gap-2 text-forest border-b border-forest/30 pb-0.5 hover:border-forest transition-colors text-sm"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </RevealSection>

            {/* Treatment 2 — image right (offset) */}
            <RevealSection delay={100}>
              <div className="grid lg:grid-cols-2 gap-10 items-center">
                <div className="order-2 lg:order-1 lg:pr-10">
                  <p className="text-rose-gold text-xs tracking-[0.25em] uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>02 — Microneedling</p>
                  <h3
                    className="font-serif text-forest mb-4"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: '2.4rem' }}
                  >
                    Microneedling<br />Facial
                  </h3>
                  <p className="text-forest/60 leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                    Precision microneedling creates controlled micro-channels to trigger your skin's natural
                    repair response. Dramatically reduces acne scarring, pigmentation, and fine lines over
                    a course of treatments. The science of controlled renewal.
                  </p>
                  <p className="text-rose-gold font-serif text-2xl mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>From £165</p>
                  <Link
                    href="/treatments"
                    className="inline-flex items-center gap-2 text-forest border-b border-forest/30 pb-0.5 hover:border-forest transition-colors text-sm"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
                <div className="order-1 lg:order-2 relative lg:mt-8">
                    <div
                      className="overflow-hidden"
                      style={{
                          borderRadius: '55% 45% 40% 60% / 40% 55% 45% 60%',
                          height: 'min(480px, 70vw)',
                          background: '#E8E0D0',
                      }}
                    >
                      <img
                        src="/ecomwebdemos/rejuvenate-website/images/treatment-microneedling.png"
                        alt="Microneedling Facial Cardiff"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                </div>
              </div>
            </RevealSection>

            {/* Treatment 3 — image left */}
            <RevealSection delay={100}>
              <div className="grid lg:grid-cols-2 gap-10 items-center">
                <div className="relative">
                  <div
                    className="overflow-hidden"
                    style={{
                        borderRadius: '45% 55% 60% 40% / 55% 45% 55% 45%',
                        height: 'min(480px, 70vw)',
                    }}
                  >
                    <img
                      src="/ecomwebdemos/rejuvenate-website/images/treatment-rf-face.jpg"
                      alt="RF Microneedling Cardiff"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute top-6 -right-3 bg-forest text-cream rounded-2xl px-4 py-2">
                    <span className="text-cream text-xs tracking-wide uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>Advanced</span>
                  </div>
                </div>
                <div className="lg:pl-10">
                  <p className="text-rose-gold text-xs tracking-[0.25em] uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>03 — RF Technology</p>
                  <h3
                    className="font-serif text-forest mb-4"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: '2.4rem' }}
                  >
                    RF Microneedling
                  </h3>
                  <p className="text-forest/60 leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                    The pinnacle of non-surgical skin tightening. Radiofrequency energy delivered precisely
                    into the dermis via gold-tipped microneedles — triggering deep collagen remodelling and
                    dramatic skin tightening that improves over months.
                  </p>
                  <p className="text-rose-gold font-serif text-2xl mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>From £295</p>
                  <Link
                    href="/treatments"
                    className="inline-flex items-center gap-2 text-forest border-b border-forest/30 pb-0.5 hover:border-forest transition-colors text-sm"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </RevealSection>
          </div>

          <div className="text-center mt-16">
            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 border border-forest text-forest px-8 py-3.5 rounded-full text-sm tracking-wide hover:bg-forest hover:text-cream transition-all duration-300"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              View All Treatments <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── PACKAGES ─────────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-mist">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection className="mb-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>commit to the journey</p>
                <h2
                  className="font-serif text-forest"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
                >
                  Treatment Packages
                </h2>
              </div>
              <p className="text-forest/50 max-w-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                The best results come from consistency. Our packages combine multiple treatments with
                homecare for transformational outcomes.
              </p>
            </div>
          </RevealSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Package 1 — Hero */}
            <RevealSection className="lg:col-span-2 group">
              <div className="bg-forest rounded-3xl p-8 lg:p-10 h-full relative overflow-hidden">
                <BotanicalLeaf className="absolute top-0 right-0 w-40 h-60 text-cream opacity-[0.04] pointer-events-none" />
                <span className="bg-rose-gold text-forest text-xs px-3 py-1 rounded-full tracking-wide uppercase inline-block mb-6" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  Most Popular
                </span>
                <h3
                  className="font-serif text-cream text-3xl mb-3"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
                >
                  18-Week Intensive<br />Correction Plan
                </h3>
                <p className="text-cream/60 leading-relaxed mb-6" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                  The complete skin transformation. Six microneedling facials with LED light therapy,
                  dermaplaning, targeted boosters, and a full-size Peelieve post-treatment cream.
                  Plus 15% off Amatus homecare.
                </p>
                <ul className="space-y-2 mb-8">
                  {[
                    '6 × Microneedling Facials (1 hour each)',
                    'LED Light Therapy (Red / Blue / Yellow)',
                    'Dermaplaning in every session',
                    'Full-size Peelieve Moisturiser',
                    '15% off Amatus homecare',
                    '10% off subsequent 12-month plans',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-cream/70 text-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                      <span className="text-rose-gold mt-1 shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-cream/40 text-xs mb-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>Full Package</p>
                    <p className="font-serif text-rose-gold text-3xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>£990</p>
                    <p className="text-cream/40 text-xs mt-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>Klarna & Clearpay available</p>
                  </div>
                  <Link
                    href="/packages"
                    className="bg-rose-gold text-forest px-6 py-3 rounded-full text-sm hover:bg-rose-gold-light transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    View Package <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </RevealSection>

            {/* Package 2 */}
            <RevealSection delay={100}>
              <div className="bg-blush rounded-3xl p-8 h-full flex flex-col justify-between group">
                <div>
                  <p className="text-rose-gold text-xs tracking-widest uppercase mb-4" style={{ fontFamily: 'DM Sans, sans-serif' }}>Quick Results</p>
                  <h3
                    className="font-serif text-forest text-2xl mb-3"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
                  >
                    The Quick Fix Glow Up
                  </h3>
                  <p className="text-forest/60 text-sm leading-relaxed mb-6" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                    When you need results fast. A 45-minute express lymphatic facial for instant radiance —
                    perfect pre-event or as a regular maintenance treatment.
                  </p>
                </div>
                <div className="flex items-end justify-between">
                  <p className="font-serif text-forest text-2xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>£115</p>
                  <Link
                    href="/packages"
                    className="border border-forest text-forest px-5 py-2.5 rounded-full text-sm hover:bg-forest hover:text-cream transition-all duration-300 inline-flex items-center gap-1.5"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Book <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </RevealSection>

            {/* Package 3 */}
            <RevealSection delay={150}>
              <div className="bg-cream-dark rounded-3xl p-8 h-full flex flex-col justify-between">
                <div>
                  <p className="text-rose-gold text-xs tracking-widest uppercase mb-4" style={{ fontFamily: 'DM Sans, sans-serif' }}>Luxury Ritual</p>
                  <h3
                    className="font-serif text-forest text-2xl mb-3"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
                  >
                    Ultimate Skin Rejuvenation Ritual
                  </h3>
                  <p className="text-forest/60 text-sm leading-relaxed mb-6" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                    The full experience. Microneedling with exosomes, LED therapy, lymphatic drainage,
                    and advanced boosters in one extended session. The ultimate indulgence.
                  </p>
                </div>
                <div className="flex items-end justify-between">
                  <p className="font-serif text-forest text-2xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>From £330</p>
                  <Link
                    href="/packages"
                    className="border border-forest text-forest px-5 py-2.5 rounded-full text-sm hover:bg-forest hover:text-cream transition-all duration-300 inline-flex items-center gap-1.5"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Book <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </RevealSection>

            {/* Package 4 */}
            <RevealSection delay={200}>
              <div className="bg-cream rounded-3xl p-8 h-full flex flex-col justify-between border border-forest/10">
                <div>
                  <p className="text-rose-gold text-xs tracking-widest uppercase mb-4" style={{ fontFamily: 'DM Sans, sans-serif' }}>New Technology</p>
                  <h3
                    className="font-serif text-forest text-2xl mb-3"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
                  >
                    Microneedling with Exosomes
                  </h3>
                  <p className="text-forest/60 text-sm leading-relaxed mb-6" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                    Next-generation cellular regeneration. Exosome boosters delivered via microneedling
                    amplify the repair response for exceptional anti-ageing and healing results.
                  </p>
                </div>
                <div className="flex items-end justify-between">
                  <p className="font-serif text-forest text-2xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>£315</p>
                  <Link
                    href="/packages"
                    className="border border-forest text-forest px-5 py-2.5 rounded-full text-sm hover:bg-forest hover:text-cream transition-all duration-300 inline-flex items-center gap-1.5"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Book <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </RevealSection>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 border border-forest text-forest px-8 py-3.5 rounded-full text-sm tracking-wide hover:bg-forest hover:text-cream transition-all duration-300"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              View All Packages <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── BEFORE & AFTER ───────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection className="mb-16">
            <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>proof in every face</p>
            <h2
              className="font-serif text-forest"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
            >
              Real Results. Real Skin.
            </h2>
            <p className="text-forest/50 mt-3" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
              No filters. No editing. Every transformation is genuine.
            </p>
          </RevealSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { name: 'Sian', concern: 'Active Acne Scarring', plan: '6 treatments · 20 weeks', img: '/ecomwebdemos/rejuvenate-website/images/results-sian.png' },
              { name: 'Katie', concern: 'Rosacea Congestion', plan: '8 treatments · 20 weeks', img: '/ecomwebdemos/rejuvenate-website/images/results-katie.jpg' },
              { name: 'Grace', concern: 'Hormonal Acne', plan: '3 treatments · 6 weeks', img: '/ecomwebdemos/rejuvenate-website/images/results-grace.jpg' },
              { name: 'Sophie', concern: 'Uneven Complexion', plan: '3 treatments · 10 weeks', img: '/ecomwebdemos/rejuvenate-website/images/results-sophie.jpg' },
            ].map((client, i) => (
              <RevealSection key={client.name} delay={i * 80}>
                <div className="group cursor-pointer">
                    <div
                      className="relative overflow-hidden mb-4 hover:shadow-xl transition-shadow duration-500 rounded-2xl sm:rounded-3xl"
                      style={{ height: 'min(300px, 50vw)' }}
                    >
                    <img
                      src={client.img}
                      alt={`${client.name} - ${client.concern} - Before and After`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/5 transition-colors duration-500" />
                  </div>
                  <div className="text-center">
                    <h4 className="font-serif text-forest text-xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{client.name}</h4>
                    <p className="text-forest/60 text-sm mt-1" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{client.concern}</p>
                    <p className="text-rose-gold text-xs tracking-wide mt-1 uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>{client.plan}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/results"
              className="inline-flex items-center gap-2 bg-forest text-cream px-8 py-3.5 rounded-full text-sm tracking-wide hover:bg-forest-light transition-all duration-300 hover:scale-105"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              View All Results <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── ABOUT / NATALIE ──────────────────────────────────────────────── */}
      <section className="bg-forest py-24 lg:py-32 relative overflow-hidden">
        <BotanicalLeaf className="absolute top-0 right-0 w-64 h-96 text-cream opacity-[0.04] pointer-events-none" />
        <BotanicalLeaf className="absolute bottom-0 left-0 w-40 h-64 text-cream opacity-[0.03] pointer-events-none rotate-180" />

        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Natalie portrait */}
            <RevealSection>
              <div className="relative flex justify-center lg:justify-start">
                <div
                  className="overflow-hidden"
                  style={{
                    width: 'min(380px, 75vw)',
                    height: 'min(480px, 90vw)',
                    borderRadius: '50% / 42%',
                    background: 'rgba(196, 168, 130, 0.15)',
                  }}
                >
                  <img
                    src="/ecomwebdemos/rejuvenate-website/images/team-hero.jpg"
                    alt="Natalie and Grace - Rejuvenate Skin Experts"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/30 to-transparent" />
                </div>
                {/* Decorative ring */}
                <div
                  className="absolute inset-0 m-auto pointer-events-none"
                  style={{
                    width: '75%',
                    height: '80%',
                    borderRadius: '50% / 42%',
                    border: '1px solid rgba(196, 168, 130, 0.2)',
                    transform: 'rotate(5deg) translate(-5%, 5%)',
                  }}
                />
              </div>
            </RevealSection>

            {/* Text */}
            <RevealSection delay={150}>
              <p className="font-script text-rose-gold text-2xl mb-2" style={{ fontFamily: 'Dancing Script, cursive' }}>
                by Natalie
              </p>
              <h2
                className="font-serif text-cream mb-6"
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontWeight: 400,
                  fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                  lineHeight: 1.1,
                }}
              >
                17 years of expertise.<br />
                <em style={{ color: '#C4A882' }}>One mission:</em><br />
                your best skin.
              </h2>
              <div className="space-y-4 text-cream/70 leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                <p>
                  I started Rejuvenate as a microneedling clinic — because I believed in the science of
                  controlled renewal. But the more I worked with clients, the more I saw what was missing:
                  healing. Not just triggering change, but supporting the skin through it.
                </p>
                <p>
                  That's when I discovered lymphatic drainage. Travelling internationally to study with
                  masters of the technique, I realised microneedling and lymphatic work weren't opposites —
                  they were the perfect cocktail. Controlled trauma paired with deep healing.
                </p>
                <p>
                  Today, every treatment at Rejuvenate carries that philosophy: clinical precision,
                  holistic care, and 17 years of obsessive dedication to your skin.
                </p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-rose-gold text-forest px-7 py-3.5 rounded-full text-sm hover:bg-rose-gold-light transition-all duration-300 hover:scale-105"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Meet The Full Team <ArrowRight size={14} />
                </Link>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-blush relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection className="text-center mb-16">
            <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>what clients say</p>
            <h2
              className="font-serif text-forest"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
            >
              The Glow Speaks for Itself.
            </h2>
          </RevealSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: 'Absolutely hands down the best facial I have ever had. My skin looks incredible — I genuinely cannot stop touching my face. Natalie is a magician.',
                name: 'Lucy B.',
                treatment: 'Luxury Lymphatic Lift',
              },
              {
                quote: 'Nat works wonders and has had a significant impact on how my skin now looks. I feel so lucky to have found her — she\'s truly one of a kind. Cannot recommend highly enough.',
                name: 'Bethan H.',
                treatment: 'Microneedling Course',
              },
              {
                quote: 'It truly gave instant results making me feel lifted and glowy! The combination of techniques she uses is unlike anything else I\'ve experienced. Already booked my next appointment.',
                name: 'Ellie T.',
                treatment: 'Lymphatic Lift Facial',
              },
            ].map((t, i) => (
              <RevealSection key={t.name} delay={i * 80}>
                <div className="bg-cream rounded-3xl p-8 relative">
                  <div
                    className="font-serif text-rose-gold/30 absolute top-4 left-6 leading-none"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '6rem', lineHeight: 1 }}
                  >
                    "
                  </div>
                  <div className="flex mb-4 mt-6">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={12} className="text-rose-gold fill-rose-gold" />
                    ))}
                  </div>
                  <p className="text-forest/70 leading-relaxed mb-6 relative z-10" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                    {t.quote}
                  </p>
                  <div className="border-t border-forest/10 pt-4">
                    <p className="font-serif text-forest text-lg" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{t.name}</p>
                    <p className="text-forest/40 text-xs tracking-wide uppercase mt-0.5" style={{ fontFamily: 'DM Sans, sans-serif' }}>{t.treatment}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SHOP PREVIEW ─────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection className="mb-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>take it home</p>
                <h2
                  className="font-serif text-forest"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
                >
                  The Ritual Continues<br />at Home
                </h2>
              </div>
              <p className="text-forest/50 max-w-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                Minimalist skincare. Maximum results. Our Amatus line — max 20 ingredients, zero compromise.
              </p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                {
                  name: 'Amatus Gentle 3-Step Routine',
                range: 'Gentle Range',
                desc: 'Hydration and barrier repair for sensitive and dry skin types.',
                price: '£189.00',
                img: '/ecomwebdemos/rejuvenate-website/images/product-peelieve.jpg',
                badge: 'Bestseller',
              },
              {
                name: 'Amatus Complex 3-Step Routine',
                range: 'Complex Range',
                desc: 'Targets acne, pigmentation, and aging with active acids and peptides.',
                price: '£188.95',
                img: '/ecomwebdemos/rejuvenate-website/images/product-peelieve-moisturiser.jpg',
                badge: 'Advanced',
              },
              {
                name: 'Brightening Super Serum',
                range: 'Amatus Signature',
                desc: 'Peptides, niacinamide & hyaluronic acid for fine lines and radiance.',
                price: '£70.00',
                img: '/ecomwebdemos/rejuvenate-website/images/product-peelieve.jpg',
                badge: 'New',
              },
              {
                name: 'Dermalogica Collection',
                range: 'Dermalogica',
                desc: 'Professional-grade skincare. As used in our clinic treatments.',
                price: 'From £28',
                img: '/ecomwebdemos/rejuvenate-website/images/dermalogica-banner.jpg',
                badge: 'Partner Brand',
              },
            ].map((product, i) => (
              <RevealSection key={product.name} delay={i * 70}>
                <div className="group cursor-pointer">
                  <div
                    className="rounded-3xl mb-4 overflow-hidden relative"
                    style={{ height: '260px' }}
                  >
                    <img
                      src={product.img}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span
                      className="absolute top-3 right-3 bg-forest text-cream text-xs px-2.5 py-1 rounded-full"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      {product.badge}
                    </span>
                    <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/5 transition-colors duration-300 rounded-3xl" />
                  </div>
                  <p className="text-rose-gold text-xs tracking-widest uppercase mb-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>{product.range}</p>
                  <h4 className="font-serif text-forest text-lg mb-1" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{product.name}</h4>
                  <p className="text-forest/50 text-sm mb-3" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{product.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-forest text-lg" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{product.price}</span>
                    <Link
                      href="/shop"
                      className="text-forest text-sm border-b border-forest/30 hover:border-forest transition-colors inline-flex items-center gap-1"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      Shop <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 border border-forest text-forest px-8 py-3.5 rounded-full text-sm tracking-wide hover:bg-forest hover:text-cream transition-all duration-300"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Visit The Shop <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── COURSES ──────────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-cream-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>learn from the best</p>
                <h2
                  className="font-serif text-forest mb-6"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2.4rem, 5vw, 3.6rem)' }}
                >
                  The woman treating<br />
                  your skin also<br />
                  <em style={{ color: '#C4A882' }}>teaches the industry.</em>
                </h2>
                <p className="text-forest/60 leading-relaxed mb-8 max-w-md" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                  Natalie's 17 years of expertise is available to the next generation of skin specialists.
                  ABT and CPD-accredited courses in microneedling, dermaplaning, chemical peels, and more —
                  for beauty professionals ready to elevate their practice.
                </p>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 bg-forest text-cream px-7 py-3.5 rounded-full text-sm hover:bg-forest-light transition-all duration-300 hover:scale-105"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Explore Courses <ArrowRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: 'Microneedling Training', price: '£250+', badge: 'ABT Accredited' },
                  { name: 'Dermaplaning Course', price: '£249', badge: 'CPD Certified' },
                  { name: 'Chemical Face Peel', price: '£249', badge: 'CPD Certified' },
                  { name: 'Facial Course', price: '£219', badge: 'Foundational' },
                ].map((course, i) => (
                  <RevealSection key={course.name} delay={i * 60}>
                    <div className="bg-cream rounded-2xl p-5 hover:shadow-md transition-shadow duration-300 group">
                      <span className="text-rose-gold text-xs tracking-wide uppercase inline-block mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>{course.badge}</span>
                      <h4 className="font-serif text-forest text-lg mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}>{course.name}</h4>
                      <p className="font-serif text-forest/70 text-xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{course.price}</p>
                      <Link
                        href="/courses"
                        className="mt-3 text-forest/50 text-xs inline-flex items-center gap-1 group-hover:text-rose-gold transition-colors"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        Details <ChevronRight size={12} />
                      </Link>
                    </div>
                  </RevealSection>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ─── BLOG PREVIEW ─────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="font-script text-rose-gold text-xl mb-2" style={{ fontFamily: 'Dancing Script, cursive' }}>from the clinic</p>
              <h2
                className="font-serif text-forest"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
              >
                Skin Intelligence
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-forest border-b border-forest/30 hover:border-forest transition-colors text-sm"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              All Articles <ArrowRight size={14} />
            </Link>
          </RevealSection>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                category: 'Sensitive Skin',
                title: 'The Truth About Sensitive Skin: What Your Therapist Wants You to Know',
                date: 'Feb 2026',
                featured: true,
                color: '#F0D9D0',
              },
              {
                category: 'AI Skincare',
                title: 'AI Skin Consultation in Cardiff: Is It Worth It?',
                date: 'Oct 2025',
                featured: false,
                color: '#EDE6D8',
              },
              {
                category: 'Rosacea',
                title: 'Calm the Flush: How RF Microneedling is Changing Rosacea Treatment',
                date: 'May 2025',
                featured: false,
                color: '#E8E0D0',
              },
            ].map((post, i) => (
              <RevealSection key={post.title} delay={i * 80}>
                <Link href="/blog" className="group block">
                  <div
                    className="rounded-3xl mb-4 overflow-hidden"
                    style={{ background: post.color, height: post.featured ? '280px' : '220px' }}
                  >
                    <div className="w-full h-full flex items-center justify-center text-forest/20 text-sm group-hover:scale-105 transition-transform duration-500" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      Article Image
                    </div>
                  </div>
                  <p className="text-rose-gold text-xs tracking-widest uppercase mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>{post.category} · {post.date}</p>
                  <h4
                    className="font-serif text-forest group-hover:text-forest/70 transition-colors"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: '1.35rem', lineHeight: 1.3 }}
                  >
                    {post.title}
                  </h4>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LOCATION ─────────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-mist">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Clinic image + map stacked */}
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden" style={{ height: '220px' }}>
                  <img
                    src="/ecomwebdemos/rejuvenate-website/images/clinic-foyer.jpg"
                    alt="Rejuvenate Skin Experts clinic interior, Cardiff"
                    className="w-full h-full object-cover"
                  />
                </div>
              <div className="rounded-3xl overflow-hidden" style={{ height: '200px', background: '#E8E0D0' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2484.7308449867!2d-3.1946!3d51.4573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDI3JzI2LjMiTiAzwrAxMScxNS41Ilc!5e0!3m2!1sen!2suk!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'sepia(20%) hue-rotate(10deg)' }}
                  allowFullScreen
                  loading="lazy"
                  title="Rejuvenate Skin Experts location"
                />
              </div>
              </div>

              {/* Details */}
              <div>
                <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>find us</p>
                <h2
                  className="font-serif text-forest mb-8"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2rem, 4vw, 3rem)' }}
                >
                  Cardiff Bay's Finest<br />Skin Clinic
                </h2>

                <div className="space-y-6">
                  <div>
                    <p className="text-rose-gold text-xs tracking-widest uppercase mb-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>Address</p>
                    <p className="text-forest/70 leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                      Unit 17, Wilcox House<br />
                      Dunleavy Drive<br />
                      Cardiff, CF11 0BA
                    </p>
                  </div>

                  <div>
                    <p className="text-rose-gold text-xs tracking-widest uppercase mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>Opening Hours</p>
                    <div className="space-y-1.5">
                      {[
                        ['Monday', '09:30 – 19:30'],
                        ['Tuesday – Thursday', '09:30 – 21:30'],
                        ['Friday', '09:30 – 20:30'],
                        ['Saturday', '10:00 – 17:00'],
                        ['Sunday', '11:00 – 17:00'],
                      ].map(([day, hours]) => (
                        <div key={day} className="flex justify-between text-sm max-w-xs">
                          <span className="text-forest/50" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{day}</span>
                          <span className="text-forest" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}>{hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Unit+17+Wilcox+House+Dunleavy+Drive+Cardiff+CF11+0BA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-forest text-forest px-6 py-3 rounded-full text-sm hover:bg-forest hover:text-cream transition-all duration-300"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Get Directions <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ─── CTA BANNER ───────────────────────────────────────────────────── */}
      <section className="bg-forest py-20 relative overflow-hidden">
        <BotanicalLeaf className="absolute right-10 top-0 w-32 h-52 text-cream opacity-[0.05]" />
        <div className="max-w-3xl mx-auto px-6 text-center">
          <RevealSection>
            <p className="font-script text-rose-gold text-xl mb-4" style={{ fontFamily: 'Dancing Script, cursive' }}>ready to begin?</p>
            <h2
              className="font-serif text-cream mb-6"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 400,
                fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                lineHeight: 1.1,
              }}
            >
              Your best skin is<br />
              <em style={{ color: '#C4A882' }}>one appointment away.</em>
            </h2>
            <p className="text-cream/60 mb-10 text-lg" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
              Book your consultation today. Cardiff's most-reviewed skin clinic, with over 418 five-star reviews.
            </p>
            <a
              href="https://portal.rezvo.app/book/rejuvenate-skin-experts"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-rose-gold text-forest px-10 py-4 rounded-full text-base font-medium hover:bg-rose-gold-light transition-all duration-300 hover:scale-105"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Book Your Consultation <ArrowRight size={16} />
            </a>
          </RevealSection>
        </div>
      </section>

      <Footer />
    </main>
  )
}
