'use client'

import { useEffect, useRef } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ArrowRight } from 'lucide-react'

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

const results = [
  { name: 'Sian', concern: 'Active Acne Scarring', plan: '6 treatments · 20 weeks', treatment: 'Microneedling', img: '/ecomwebdemos/rejuvenate-website/images/results-sian.png' },
  { name: 'Katie', concern: 'Rosacea Congestion', plan: '8 treatments · 20 weeks', treatment: 'Microneedling + Lymphatic', img: '/ecomwebdemos/rejuvenate-website/images/results-katie.jpg' },
  { name: 'Grace', concern: 'Hormonal Acne', plan: '3 treatments · 6 weeks', treatment: 'Microneedling', img: '/ecomwebdemos/rejuvenate-website/images/results-grace.jpg' },
  { name: 'Sophie', concern: 'Uneven Complexion', plan: '3 treatments · 10 weeks', treatment: 'Lymphatic Lift', img: '/ecomwebdemos/rejuvenate-website/images/results-sophie.jpg' },
  { name: 'Katie', concern: 'Rosacea · 12-month progression', plan: '8 treatments · 12 months', treatment: 'Microneedling + Lymphatic', img: '/ecomwebdemos/rejuvenate-website/images/results-katie2.jpg' },
  { name: 'Client', concern: 'Skin Laxity', plan: '3 treatments · 10 weeks', treatment: 'RF Microneedling', img: '/ecomwebdemos/rejuvenate-website/images/results-before-after-2.png' },
  { name: 'Client', concern: 'Post-Acne Marks', plan: '5 treatments · 15 weeks', treatment: 'Microneedling + Exosomes', img: '/ecomwebdemos/rejuvenate-website/images/results-microneedling.jpg' },
  { name: 'Client', concern: 'Fine Lines', plan: '4 treatments · 16 weeks', treatment: 'RF Microneedling', img: '/ecomwebdemos/rejuvenate-website/images/results-before-after-3.png' },
]

export default function ResultsPage() {
  return (
      <main id="main-content" className="bg-cream">
      <Navigation />

      {/* Hero */}
      <section className="pt-40 pb-20 bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blush/40 blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="font-script text-rose-gold text-xl mb-4" style={{ fontFamily: 'Dancing Script, cursive' }}>proof in every face</p>
            <h1
              className="font-serif text-forest mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(3rem, 7vw, 5.5rem)', lineHeight: 0.95 }}
            >
              Real Results.<br />
              <em style={{ color: '#C4A882' }}>Real Skin.</em>
            </h1>
            <p className="text-forest/60 text-lg leading-relaxed max-w-xl" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
              No filters. No editing. Every transformation you see happened at Rejuvenate.
              418 five-star reviews. These are just some of the faces behind them.
            </p>
          </div>
        </div>
      </section>

      {/* Results grid */}
      <section className="pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {results.map((r, i) => (
                <RevealSection key={`${r.name}-${i}`} delay={i * 60}>
                  <div className="group">
                    {/* Before/After frame */}
                    <div
                      className="relative overflow-hidden mb-5 hover:shadow-xl transition-all duration-500 rounded-2xl sm:rounded-3xl"
                      style={{ height: 'min(320px, 55vw)' }}
                    >
                    <img
                      src={r.img}
                      alt={`${r.name} - ${r.concern} before and after`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/5 transition-colors duration-500" />
                  </div>
                  <div className="text-center px-2">
                    <h4 className="font-serif text-forest text-xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{r.name}</h4>
                    <p className="text-forest/60 text-sm mt-1" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{r.concern}</p>
                    <p className="text-rose-gold text-xs tracking-wide mt-1 uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>{r.treatment}</p>
                    <p className="text-forest/40 text-xs mt-0.5" style={{ fontFamily: 'DM Sans, sans-serif' }}>{r.plan}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer + CTA */}
      <section className="py-20 bg-forest">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-cream/40 text-xs mb-10 leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
            Results vary between individuals. All clients provided consent for their before & after photographs to be shared.
            Individual results depend on skin type, condition, lifestyle, and treatment compliance.
          </p>
          <h2 className="font-serif text-cream mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Ready to write<br />
            <em style={{ color: '#C4A882' }}>your own story?</em>
          </h2>
          <p className="text-cream/60 mb-8" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>Begin with an AI Skin Consultation — the smart starting point for your skin journey.</p>
          <a
            href="https://portal.rezvo.app/book/rejuvenate-skin-experts"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-rose-gold text-forest px-10 py-4 rounded-full text-sm hover:bg-rose-gold-light transition-all duration-300 hover:scale-105"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Book Your Consultation <ArrowRight size={14} />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
