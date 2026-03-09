'use client'

import { useEffect, useRef, useState } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import Link from 'next/link'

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

const products = [
  // Amatus Gentle
  { id: 1, name: 'Gentle Cleanser', range: 'Amatus Gentle', price: '£42.00', desc: 'Hydrating, barrier-protective cleanse. Gentle enough for daily double-cleansing without stripping.', color: '#F0D9D0', badge: null, category: 'Amatus Gentle' },
  { id: 2, name: 'Gentle Moisturiser', range: 'Amatus Gentle', price: '£58.00', desc: 'Hyaluronic Acid, Vitamin E, and Citric Acid. Deep hydration and barrier repair.', color: '#F0D9D0', badge: null, category: 'Amatus Gentle' },
  { id: 3, name: 'Gentle 3-Step Routine', range: 'Amatus Gentle', price: '£189.00', desc: 'The complete gentle routine for sensitive and dry skin types. Cleanser, treatment, moisturiser.', color: '#F0D9D0', badge: 'Best Value', category: 'Amatus Gentle' },
  // Amatus Complex
  { id: 4, name: 'Complex Cleanser', range: 'Amatus Complex', price: '£45.00', desc: 'Salicylic, Azelaic, Mandelic and Glycolic acids with Diatomaceous Earth. Active acne and congestion.', color: '#EDE6D8', badge: null, category: 'Amatus Complex' },
  { id: 5, name: 'Complex Moisturiser', range: 'Amatus Complex', price: '£60.00', desc: 'Niacinamide, Vitamin C, Ceramide NP, and Soluble Collagen. Brightening and barrier support.', color: '#EDE6D8', badge: null, category: 'Amatus Complex' },
  { id: 6, name: 'Complex 3-Step Routine', range: 'Amatus Complex', price: '£188.95', desc: 'The complete complex routine for acne, pigmentation, and ageing skin. Three-step transformation.', color: '#EDE6D8', badge: 'Best Value', category: 'Amatus Complex' },
  // Signature
  { id: 7, name: 'Brightening & Anti-Ageing Super Serum', range: 'Amatus Signature', price: '£70.00', desc: 'Acetyl Octapeptide-3, Niacinamide, Hyaluronic Acid, Alpha-Arbutin. Targets fine lines, redness, and pigmentation.', color: '#E8E0D0', badge: 'New', category: 'Amatus Signature' },
  // Dermalogica
  { id: 8, name: 'Dermalogica Daily Microfoliant', range: 'Dermalogica', price: '£60.00', desc: 'The iconic rice-bran enzyme powder exfoliant. As used by skin professionals worldwide.', color: '#F5F0E8', badge: 'Professional', category: 'Dermalogica' },
  { id: 9, name: 'Dermalogica Skin Smoothing Cream', range: 'Dermalogica', price: '£62.00', desc: 'Multi-active moisturiser providing 48-hour hydration. Strengthens skin barrier against environmental stress.', color: '#F5F0E8', badge: null, category: 'Dermalogica' },
  { id: 10, name: 'Dermalogica Phyto Nature Firming Serum', range: 'Dermalogica', price: '£110.00', desc: 'Visibly firms, revitalises and brightens stressed, tired skin. Power ingredient-packed concentration.', color: '#F5F0E8', badge: 'Premium', category: 'Dermalogica' },
  // Post-treatment
  { id: 11, name: 'Peelieve After Treatment Moisturiser', range: 'Post-Treatment', price: '£38.00', desc: 'The moisturiser included in our 18-Week Intensive Plan. Formulated for post-treatment skin — soothing, healing, restorative.', color: '#EDE6D8', badge: 'Clinic Favourite', category: 'Post-Treatment' },
]

const categories = ['All', 'Amatus Gentle', 'Amatus Complex', 'Amatus Signature', 'Dermalogica', 'Post-Treatment']

export default function ShopPage() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? products : products.filter(p => p.category === active)

  return (
      <main id="main-content" className="bg-cream">
      <Navigation />

      {/* Hero */}
      <section className="pt-40 pb-20 bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blush/40 blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-script text-rose-gold text-xl mb-4" style={{ fontFamily: 'Dancing Script, cursive' }}>the ritual continues</p>
            <h1
              className="font-serif text-forest mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(3rem, 7vw, 5.5rem)', lineHeight: 0.95 }}
            >
              Skincare<br />
              <em style={{ color: '#C4A882' }}>Worth Knowing.</em>
            </h1>
            <p className="text-forest/60 text-lg leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
              Every product we stock is a product we use in the clinic. Amatus — our own formulations.
              Dermalogica — our professional partner. Maximum 20 ingredients. Zero compromise.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-forest py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Max 20 Ingredients', desc: 'Every Amatus product. No filler. No fluff. Only what works.' },
              { title: 'Clinic-Tested', desc: 'Used by our therapists on clients every day before reaching the shelf.' },
              { title: 'Paired for Results', desc: 'Each product is designed to complement your Rejuvenate treatment plan.' },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <h3 className="font-serif text-rose-gold text-xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{item.title}</h3>
                <p className="text-cream/60 text-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-xs tracking-wide transition-all duration-200 ${
                  active === cat
                    ? 'bg-forest text-cream'
                    : 'border border-forest/20 text-forest/60 hover:border-forest hover:text-forest'
                }`}
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product, i) => (
              <RevealSection key={product.id} delay={i * 50}>
                <div className="group bg-cream rounded-3xl overflow-hidden border border-forest/8 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                  <div
                    className="h-56 flex items-center justify-center relative overflow-hidden"
                    style={{ background: product.color }}
                  >
                    {product.badge && (
                      <span className="absolute top-4 right-4 bg-forest text-cream text-xs px-3 py-1 rounded-full" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        {product.badge}
                      </span>
                    )}
                    <div className="text-forest/20 text-sm text-center" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      <ShoppingBag size={32} className="mx-auto mb-2 opacity-30" />
                      Product Photo
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-rose-gold text-xs tracking-widest uppercase mb-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>{product.range}</p>
                    <h3 className="font-serif text-forest text-xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{product.name}</h3>
                    <p className="text-forest/50 text-sm leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{product.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-forest text-xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{product.price}</span>
                      <a
                        href="https://www.rejuvenateskinexperts.co.uk/collections/skincare"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-forest text-cream px-5 py-2 rounded-full text-xs hover:bg-forest-light transition-colors inline-flex items-center gap-1"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        Shop <ArrowRight size={11} />
                      </a>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Amatus brand story */}
      <section className="py-24 bg-cream-dark">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <RevealSection>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div
                className="rounded-3xl overflow-hidden"
                style={{ height: '400px', background: '#E8E0D0' }}
              >
                <div className="w-full h-full flex items-center justify-center text-forest/20 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  Amatus Product Photography
                </div>
              </div>
              <div>
                <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>our brand</p>
                <h2 className="font-serif text-forest mb-5" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                  Amatus — The Edit
                </h2>
                <p className="text-forest/60 leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                  Amatus was born from one conviction: that most skincare products contain far more
                  than they need to. The filler dilutes the actives. The complexity confuses the skin.
                </p>
                <p className="text-forest/60 leading-relaxed mb-6" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                  Every Amatus product contains a maximum of 20 ingredients — each one chosen for a
                  specific purpose, at an effective concentration. Nothing more. This is skincare as
                  it should be: intentional, honest, effective.
                </p>
                <a
                  href="https://www.rejuvenateskinexperts.co.uk/collections/skincare"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-forest text-forest px-7 py-3.5 rounded-full text-sm hover:bg-forest hover:text-cream transition-all duration-300"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Shop Amatus <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      <Footer />
    </main>
  )
}
