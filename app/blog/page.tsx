'use client'

import { useEffect, useRef } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ArrowRight } from 'lucide-react'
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

const posts = [
  {
    category: 'Sensitive Skin',
    title: 'The Truth About Sensitive Skin: What Your Therapist Wants You to Know',
    date: 'February 2026',
    excerpt: 'Sensitive skin is one of the most misunderstood conditions in beauty. Here\'s what that label actually means, and what actually works.',
    readTime: '6 min read',
    color: '#F0D9D0',
    featured: true,
    slug: 'sensitive-skin-truth',
    img: '/ecomwebdemos/rejuvenate-website/images/blog-sensitive-skin.jpg',
  },
  {
    category: 'AI Skincare',
    title: 'AI Skin Consultation in Cardiff: Is It Worth It?',
    date: 'October 2025',
    excerpt: 'We broke down what the Zemits AI Skin Scanner actually analyses and why it\'s changing how we build treatment plans.',
    readTime: '5 min read',
    color: '#EDE6D8',
    featured: false,
    slug: 'ai-skin-consultation',
    img: '/ecomwebdemos/rejuvenate-website/images/blog-ai-consultation.jpg',
  },
  {
    category: 'Rosacea',
    title: 'Calm the Flush: How RF Microneedling is Changing Rosacea Treatment',
    date: 'May 2025',
    excerpt: 'Rosacea used to be considered unresponsive to most treatments. Here\'s why RF microneedling is rewriting that story.',
    readTime: '7 min read',
    color: '#E8E0D0',
    featured: false,
    slug: 'rosacea-rf-microneedling',
    img: '/ecomwebdemos/rejuvenate-website/images/blog-rosacea.png',
  },
  {
    category: 'Microneedling',
    title: 'Why Microneedling Is the Best Treatment for Acne Scarring',
    date: 'March 2025',
    excerpt: 'The science of controlled trauma, and why it outperforms lasers, peels, and creams for long-term scar correction.',
    readTime: '8 min read',
    color: '#F5F0E8',
    featured: false,
    slug: 'microneedling-acne-scarring',
    img: '/ecomwebdemos/rejuvenate-website/images/blog-nutrition.png',
  },
  {
    category: 'Lymphatic',
    title: 'Glow From the Inside Out: The Power of Lymphatic Drainage',
    date: 'January 2025',
    excerpt: 'The lymphatic system is the body\'s drainage network — and most of us never give it a second thought. Until now.',
    readTime: '6 min read',
    color: '#F0D9D0',
    featured: false,
    slug: 'lymphatic-drainage-glow',
    img: '/ecomwebdemos/rejuvenate-website/images/blog-menopause.jpg',
  },
]

export default function BlogPage() {
  const featured = posts.find(p => p.featured)
  const rest = posts.filter(p => !p.featured)

  return (
      <main id="main-content" className="bg-cream">
      <Navigation />

      {/* Hero */}
      <section className="pt-40 pb-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-script text-rose-gold text-xl mb-4" style={{ fontFamily: 'Dancing Script, cursive' }}>from the clinic</p>
            <h1
              className="font-serif text-forest mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(3rem, 7vw, 5.5rem)', lineHeight: 0.95 }}
            >
              Skin<br />
              <em style={{ color: '#C4A882' }}>Intelligence</em>
            </h1>
            <p className="text-forest/60 text-lg leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
              Evidence-based skincare education from the Rejuvenate clinic team.
              No trends. No fads. Just what actually works.
            </p>
          </div>
        </div>
      </section>

      {/* Featured post */}
      {featured && (
        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <RevealSection>
              <Link href={`/blog/${featured.slug}`} className="group grid lg:grid-cols-2 gap-8 items-center">
                <div
                  className="rounded-3xl overflow-hidden"
                  style={{ height: '420px', background: featured.color }}
                >
                  <img src={featured.img} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="lg:pl-8">
                  <span className="bg-forest text-cream text-xs px-3 py-1 rounded-full inline-block mb-4" style={{ fontFamily: 'DM Sans, sans-serif' }}>Featured</span>
                  <p className="text-rose-gold text-xs tracking-widest uppercase mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>{featured.category} · {featured.date}</p>
                  <h2
                    className="font-serif text-forest mb-4 group-hover:text-forest/70 transition-colors"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', lineHeight: 1.2 }}
                  >
                    {featured.title}
                  </h2>
                  <p className="text-forest/60 leading-relaxed mb-6" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{featured.excerpt}</p>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-2 text-forest text-sm border-b border-forest/30 pb-0.5 group-hover:border-forest transition-colors" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      Read Article <ArrowRight size={13} />
                    </span>
                    <span className="text-forest/40 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>{featured.readTime}</span>
                  </div>
                </div>
              </Link>
            </RevealSection>
          </div>
        </section>
      )}

      {/* Posts grid */}
      <section className="pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {rest.map((post, i) => (
              <RevealSection key={post.slug} delay={i * 60}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div
                    className="rounded-3xl overflow-hidden mb-4"
                    style={{ height: '220px', background: post.color }}
                  >
                    <img src={(post as any).img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <p className="text-rose-gold text-xs tracking-widest uppercase mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>{post.category} · {post.date}</p>
                  <h3
                    className="font-serif text-forest group-hover:text-forest/70 transition-colors mb-2"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: '1.25rem', lineHeight: 1.3 }}
                  >
                    {post.title}
                  </h3>
                  <p className="text-forest/50 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>{post.readTime}</p>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
