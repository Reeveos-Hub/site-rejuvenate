'use client'

import Link from 'next/link'
import { ArrowRight, Clock, ChevronDown } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { useEffect, useRef, useState } from 'react'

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

const treatments = [
  {
    id: 'lymphatic-lift',
    category: 'Lymphatic',
    name: 'Luxury Lymphatic Lift Facial',
    tagline: 'The most relaxing treatment in the clinic.',
    price: 'From £165',
    duration: '75 min',
    downtime: 'None',
    description: 'A transformative holistic treatment that combines breathwork, ozone steaming, and therapeutic lymphatic drainage massage. Promotes deep detoxification, reduces puffiness, and delivers an instant lifted, glowing complexion. Perfect for regular maintenance or special occasions.',
    suitable: 'All skin types',
    color: '#F0D9D0',
    img: '/ecomwebdemos/rejuvenate-website/images/treatment-lymphatic.jpg',
    badge: 'Most Relaxing',
  },
  {
    id: 'microneedling',
    category: 'Microneedling',
    name: 'Microneedling Facial',
    tagline: 'The science of controlled renewal.',
    price: 'From £165',
    duration: '60 min',
    downtime: '1–2 days',
    description: 'Precision microneedling creates controlled micro-channels in the skin, triggering the natural repair response. Collagen production is stimulated, acne scarring diminishes, and skin texture transforms over a course of treatments. The evidence-based gold standard for skin correction.',
    suitable: 'Acne scarring, pigmentation, anti-ageing',
    color: '#EDE6D8',
    img: '/ecomwebdemos/rejuvenate-website/images/treatment-microneedling.png',
    badge: null,
  },
  {
    id: 'microneedling-deluxe',
    category: 'Microneedling',
    name: 'Microneedling Hydration Deluxe',
    tagline: 'Microneedling plus deep hydration infusion.',
    price: 'From £220',
    duration: '75 min',
    downtime: '1–2 days',
    description: 'The standard microneedling protocol enhanced with a targeted hydration serum infusion. Perfect for dehydrated, dull skin or clients wanting amplified results from each session.',
    suitable: 'Dehydrated, dull, or ageing skin',
    color: '#EDE6D8',
    img: '/ecomwebdemos/rejuvenate-website/images/treatment-microneedling-2.png',
    badge: null,
  },
  {
    id: 'microneedling-exosomes',
    category: 'Microneedling',
    name: 'Microneedling with Exosomes',
    tagline: 'Next-generation cellular regeneration.',
    price: '£315',
    duration: '75 min',
    downtime: '2–3 days',
    description: 'Exosome boosters — tiny cell-signalling molecules — are delivered directly into the dermis via microneedling channels. This amplifies the skin\'s natural regenerative response for exceptional results with anti-ageing, redness reduction, and healing.',
    suitable: 'Redness, scarring, anti-ageing, sensitive post-procedure skin',
    color: '#EDE6D8',
    img: '/ecomwebdemos/rejuvenate-website/images/treatment-exosome-thumb.jpg',
    badge: 'New Technology',
  },
  {
    id: 'rf-microneedling',
    category: 'RF Technology',
    name: 'RF Microneedling (Face)',
    tagline: 'The pinnacle of non-surgical skin tightening.',
    price: 'From £295',
    duration: '90 min',
    downtime: '2–4 days',
    description: 'Radiofrequency energy delivered precisely into the dermis via gold-tipped microneedles. Triggers deep collagen remodelling and dramatic skin tightening that continues improving over months. Results visible from a single session, exceptional over a course.',
    suitable: 'Skin laxity, deep lines, pore refinement, scars',
    color: '#E8E0D0',
    img: '/ecomwebdemos/rejuvenate-website/images/treatment-rf-face.jpg',
    badge: 'Premium',
  },
  {
    id: 'rf-body',
    category: 'RF Technology',
    name: 'RF Microneedling (Body)',
    tagline: 'Skin tightening for body areas.',
    price: '£295',
    duration: '90 min',
    downtime: '2–4 days',
    description: 'The same advanced RF microneedling technology applied to body areas. Ideal for targeting stretch marks, loose skin post-weight loss, and areas requiring deeper collagen remodelling.',
    suitable: 'Loose skin, stretch marks, body laxity',
    color: '#E8E0D0',
    img: '/ecomwebdemos/rejuvenate-website/images/treatment-rf-body.jpg',
    badge: null,
  },
  {
    id: 'ultimate-ritual',
    category: 'Luxury',
    name: 'Ultimate Skin Rejuvenation Ritual',
    tagline: 'The full experience, in one session.',
    price: 'From £330',
    duration: '120 min',
    downtime: '2–3 days',
    description: 'The complete Rejuvenate experience. Microneedling with exosome boosters, LED light therapy, lymphatic drainage, and advanced Stayve AC Stem serums — all in one extended session. The ultimate skin investment.',
    suitable: 'All skin types — ideal for a complete reset',
    color: '#F0D9D0',
    img: '/ecomwebdemos/rejuvenate-website/images/treatment-ultimate.png',
    badge: 'Signature',
  },
  {
    id: 'chemical-peel',
    category: 'Chemical Peels',
    name: 'Chemical Face Peel',
    tagline: 'Precision exfoliation for glowing skin.',
    price: 'From £100',
    duration: '45–60 min',
    downtime: '3–7 days',
    description: 'Professional-grade AHA and BHA peels tailored to your skin concern. From superficial brightening peels to deeper resurfacing treatments, each peel is chosen based on your Rejuvenate skin consultation.',
    suitable: 'Pigmentation, congestion, dullness, fine lines',
    color: '#EDE6D8',
    img: '/ecomwebdemos/rejuvenate-website/images/treatment-chemical-peel.png',
    badge: null,
  },
  {
    id: 'quick-fix',
    category: 'Express',
    name: 'The Quick Fix Glow Up',
    tagline: 'Instant radiance, no downtime.',
    price: '£115',
    duration: '45 min',
    downtime: 'None',
    description: 'When you need results fast. An express lymphatic facial for instant radiance — reduces puffiness, brightens the complexion, and gives an immediate lifted effect. Perfect pre-event or as monthly maintenance.',
    suitable: 'All skin types',
    color: '#F0D9D0',
    img: '/ecomwebdemos/rejuvenate-website/images/treatment-lymphatic-home.jpg',
    badge: 'No Downtime',
  },
  {
    id: 'ai-consultation',
    category: 'Consultation',
    name: 'AI Skin Consultation',
    tagline: 'Know your skin. Build your roadmap.',
    price: '£80',
    duration: '60 min',
    downtime: 'None',
    description: 'Using the Zemits AI Skin Scanner, we analyse 12 skin concerns including hydration, sebum levels, wrinkles, pigmentation, and pore size. £40 is fully redeemable against your first treatment. The smart starting point for your skin journey.',
    suitable: 'Anyone starting their skin journey or wanting a full analysis',
    color: '#F5F0E8',
    img: '/ecomwebdemos/rejuvenate-website/images/gallery-treatment-room.jpg',
    badge: 'Start Here',
  },
  {
    id: 'exosome-hair',
    category: 'Hair Restoration',
    name: 'Exosome Hair Restoration',
    tagline: 'Advanced hair loss treatment.',
    price: '£300 single · £1,500 block of 6',
    duration: '60 min',
    downtime: '24–48 hours',
    description: 'Exosomes delivered into the scalp to stimulate dormant hair follicles and promote regrowth. A cutting-edge, non-surgical treatment for thinning hair and hair loss.',
    suitable: 'Hair thinning, early-stage hair loss',
    color: '#E8E0D0',
    img: '/ecomwebdemos/rejuvenate-website/images/treatment-exosome-hair.jpg',
    badge: 'Advanced',
  },
]

const categories = ['All', 'Lymphatic', 'Microneedling', 'RF Technology', 'Chemical Peels', 'Express', 'Consultation', 'Hair Restoration', 'Luxury']

export default function TreatmentsPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const filtered = activeCategory === 'All' ? treatments : treatments.filter(t => t.category === activeCategory)

  return (
      <main id="main-content" className="bg-cream">
      <Navigation />

      {/* Hero */}
      <section className="pt-40 pb-20 bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blush/40 blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="font-script text-rose-gold text-xl mb-4" style={{ fontFamily: 'Dancing Script, cursive' }}>
              transformations await
            </p>
            <h1
              className="font-serif text-forest mb-6"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 400,
                fontSize: 'clamp(3rem, 7vw, 5.5rem)',
                lineHeight: 0.95,
              }}
            >
              Our Treatments
            </h1>
            <p className="text-forest/60 text-lg leading-relaxed max-w-xl" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
              Every treatment at Rejuvenate pairs clinical precision with holistic healing.
              Controlled trauma. Deep recovery. Extraordinary results.
            </p>
          </div>
        </div>
      </section>

      {/* Treatments grid */}
      <section className="pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Category filter hint */}
            <div className="flex flex-wrap gap-2 mb-16">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs tracking-wide border transition-colors ${
                    activeCategory === cat
                      ? 'bg-forest text-cream border-forest'
                      : 'border-forest/20 text-forest/60 hover:border-forest hover:text-forest'
                  }`}
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  {cat}
                </button>
              ))}
            </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((t, i) => (
              <RevealSection key={t.id} delay={i * 50}>
                <div className="group bg-cream rounded-3xl overflow-hidden border border-forest/8 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 flex flex-col">
                  <div
                    className="h-52 flex items-end p-6 relative overflow-hidden"
                    style={{ background: t.color }}
                  >
                    {(t as any).img && (
                      <img
                        src={(t as any).img}
                        alt={t.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-forest/10 to-transparent" />
                    {t.badge && (
                      <span
                        className="absolute top-4 right-4 bg-forest text-cream text-xs px-3 py-1 rounded-full z-10"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        {t.badge}
                      </span>
                    )}
                    <div className="relative z-10">
                      <p className={(t as any).img ? "text-rose-gold/90 text-xs tracking-widest uppercase mb-1" : "text-rose-gold text-xs tracking-widest uppercase mb-1"} style={{ fontFamily: 'DM Sans, sans-serif' }}>{t.category}</p>
                      <h3
                        className={(t as any).img ? "font-serif text-cream text-xl" : "font-serif text-forest text-xl"}
                        style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}
                      >
                        {t.name}
                      </h3>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-forest/50 text-sm italic mb-3" style={{ fontFamily: 'DM Sans, sans-serif', fontStyle: 'italic' }}>{t.tagline}</p>
                    <p className="text-forest/60 text-sm leading-relaxed mb-4 flex-1" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                      {t.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-forest/40 mb-4" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      <span className="flex items-center gap-1"><Clock size={11} /> {t.duration}</span>
                      <span>Downtime: {t.downtime}</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-forest/8 pt-4">
                      <span className="font-serif text-forest text-xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{t.price}</span>
                      <a
                        href="https://portal.rezvo.app/book/rejuvenate-skin-experts"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-forest text-cream px-4 py-2 rounded-full text-xs hover:bg-forest-light transition-colors inline-flex items-center gap-1"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        Book <ArrowRight size={11} />
                      </a>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy strip */}
      <section className="bg-forest py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="font-script text-rose-gold text-2xl mb-4" style={{ fontFamily: 'Dancing Script, cursive' }}>the Rejuvenate philosophy</p>
          <blockquote
            className="font-serif text-cream"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', lineHeight: 1.4, fontStyle: 'italic' }}
          >
            "Microneedling creates controlled trauma. Lymphatic drainage nurtures and heals.
            The perfect cocktail — clinical precision married to holistic recovery."
          </blockquote>
          <p className="text-rose-gold mt-6 text-sm tracking-widest uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>— Natalie, Founder</p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
