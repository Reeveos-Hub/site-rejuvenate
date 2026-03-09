'use client'

import { useEffect, useRef } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ArrowRight, Award, BookOpen } from 'lucide-react'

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

const courses = [
  {
    name: 'Microneedling Training',
    badge: 'ABT Accredited',
    price: '£250+',
    duration: '1 Day',
    level: 'Intermediate',
    desc: 'Hands-on microneedling training covering skin analysis, needle depth, treatment protocols for acne scarring and rejuvenation, aftercare, and contraindications. Includes live model work.',
    includes: ['Theory & anatomy', 'Live model practice', 'Protocol manuals', 'ABT certificate', 'Insurance-accepted qualification'],
    color: '#F0D9D0',
  },
  {
    name: 'Dermaplaning Course',
    badge: 'CPD Certified',
    price: '£249',
    duration: '1 Day',
    level: 'Entry Level',
    desc: 'Master the surgical scalpel exfoliation technique used in advanced facial treatments. Learn how to safely remove vellus hair and dead skin cells for dramatically smoother, more radiant results.',
    includes: ['Theory & safety protocols', 'Live model practice', 'CPD certificate', 'Protocol handbook'],
    color: '#EDE6D8',
  },
  {
    name: 'Chemical Face Peel Course',
    badge: 'CPD Certified',
    price: '£249',
    duration: '1 Day',
    level: 'Intermediate',
    desc: 'AHAs, BHAs, and combination peels — theory, selection, application, and aftercare. Learn to prescribe and apply chemical exfoliants safely for a range of skin concerns.',
    includes: ['Acid chemistry & skin biology', 'Peel selection guide', 'Live model treatment', 'CPD certificate'],
    color: '#E8E0D0',
  },
  {
    name: 'Facial Course',
    badge: 'Foundation',
    price: '£219',
    duration: '1 Day',
    level: 'Entry Level',
    desc: 'The essential foundation for any skin therapist. Covers skin analysis, face mapping, cleansing protocols, facial massage, masking, and product selection for a full professional facial treatment.',
    includes: ['Skin analysis fundamentals', 'Facial massage techniques', 'Product knowledge', 'Live model practical', 'Certificate of completion'],
    color: '#EDE6D8',
  },
  {
    name: 'Nail Course Package',
    badge: 'ABT Accredited',
    price: '£549',
    duration: '3 Days',
    level: 'Beginner',
    desc: 'The complete nail qualification in one package. Manicure, gel application, acrylic, and nail extensions — everything you need to launch a professional nail service.',
    includes: ['Manicure fundamentals', 'Gel system training', 'Acrylic & extensions', 'ABT accreditation', 'Starter kit guidance'],
    color: '#F5F0E8',
  },
  {
    name: 'Lash Course Package',
    badge: 'ABT Accredited',
    price: '£549',
    duration: '3 Days',
    level: 'Beginner',
    desc: 'Classic, Russian, and Hybrid lash extensions in one comprehensive package. Build your lash business with the full skill set and an ABT-accredited qualification.',
    includes: ['Classic lash technique', 'Russian Volume', 'Hybrid sets', 'ABT certificate', 'Insurance-ready qualification'],
    color: '#F0D9D0',
  },
]

export default function CoursesPage() {
  return (
      <main id="main-content" className="bg-cream">
        <Navigation darkHero />

      {/* Hero */}
      <section className="pt-40 pb-24 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg className="absolute right-0 top-0 w-96 h-96 text-cream opacity-[0.03]" viewBox="0 0 120 200" fill="none">
            <path d="M60 190 C60 190 10 140 10 90 C10 40 35 10 60 10 C85 10 110 40 110 90 C110 140 60 190 60 190Z" stroke="currentColor" strokeWidth="1" fill="none" />
            <line x1="60" y1="10" x2="60" y2="190" stroke="currentColor" strokeWidth="0.8" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <div className="max-w-3xl">
            <p className="font-script text-rose-gold text-xl mb-4" style={{ fontFamily: 'Dancing Script, cursive' }}>train with the best</p>
            <h1
              className="font-serif text-cream mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(3rem, 7vw, 5.5rem)', lineHeight: 0.95 }}
            >
              Professional<br />
              <em style={{ color: '#C4A882' }}>Training Courses</em>
            </h1>
            <p className="text-cream/60 text-lg leading-relaxed max-w-xl" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
              The techniques behind Cardiff's most-reviewed skin clinic — available to beauty
              professionals ready to elevate their practice. ABT and CPD accredited.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-12 sm:mt-16 max-w-md">
            {[
              { icon: <Award size={18} className="text-rose-gold" />, label: 'ABT Accredited' },
              { icon: <BookOpen size={18} className="text-rose-gold" />, label: 'CPD Certified' },
              { icon: <Award size={18} className="text-rose-gold" />, label: '17 Yrs Expertise' },
            ].map(({ icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-center">
                {icon}
                <span className="text-cream/50 text-xs tracking-wide uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credibility quote */}
      <section className="py-12 bg-cream-dark">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p
            className="font-serif text-forest/70 italic"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)', lineHeight: 1.4 }}
          >
            "The woman who treats your clients learned from 17 years of real-world skin transformation.
            Now you can too."
          </p>
        </div>
      </section>

      {/* Courses */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection className="mb-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="font-script text-rose-gold text-xl mb-2" style={{ fontFamily: 'Dancing Script, cursive' }}>current courses</p>
                <h2 className="font-serif text-forest" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}>
                  Elevate Your Practice
                </h2>
              </div>
              <p className="text-forest/50 max-w-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                All courses include hands-on practical training, certificate of completion, and post-course support.
              </p>
            </div>
          </RevealSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, i) => (
              <RevealSection key={course.name} delay={i * 60}>
                <div className="group bg-cream rounded-3xl overflow-hidden border border-forest/8 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 flex flex-col h-full">
                  <div
                    className="h-40 flex items-end p-6"
                    style={{ background: course.color }}
                  >
                    <div>
                      <span className="bg-forest text-cream text-xs px-3 py-1 rounded-full inline-block mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>{course.badge}</span>
                      <div className="flex gap-3 text-forest/50 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        <span>{course.duration}</span>
                        <span>·</span>
                        <span>{course.level}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-serif text-forest text-xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{course.name}</h3>
                    <p className="text-forest/50 text-sm leading-relaxed mb-4 flex-1" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{course.desc}</p>
                    <div className="mb-4">
                      <p className="text-forest/40 text-xs tracking-wide uppercase mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>What's included</p>
                      <ul className="space-y-1">
                        {course.includes.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-forest/60" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                            <span className="text-rose-gold mt-0.5">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center justify-between border-t border-forest/8 pt-4">
                      <span className="font-serif text-forest text-2xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{course.price}</span>
                      <a
                        href="https://www.rejuvenateskinexperts.co.uk"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-forest text-cream px-5 py-2 rounded-full text-xs hover:bg-forest-light transition-colors inline-flex items-center gap-1"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                      >
                        Enquire <ArrowRight size={11} />
                      </a>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why train with us */}
      <section className="py-24 bg-blush">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection className="text-center mb-16">
            <h2 className="font-serif text-forest" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}>
              Why Train with Natalie?
            </h2>
          </RevealSection>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { num: '17', label: 'Years of Real-World Experience', desc: 'Not theory. Not textbooks. Practical expertise from thousands of client treatments.' },
              { num: 'ABT', label: 'Accredited Qualifications', desc: 'Insurance-accepted certificates that allow you to practice professionally from day one.' },
              { num: 'Small', label: 'Group Training', desc: 'We cap class sizes to ensure you get hands-on time and individual feedback from Natalie.' },
              { num: '100%', label: 'Practical Focus', desc: 'By the end of your course, you\'ll have performed the treatment on a live model — not just read about it.' },
            ].map((item, i) => (
              <RevealSection key={item.num} delay={i * 80}>
                <div className="bg-cream rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-center h-full">
                  <p className="font-serif text-rose-gold mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500, fontSize: '2.5rem' }}>{item.num}</p>
                  <h4 className="font-serif text-forest text-lg mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{item.label}</h4>
                  <p className="text-forest/50 text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{item.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-forest text-center">
        <RevealSection className="max-w-2xl mx-auto px-6">
          <p className="font-script text-rose-gold text-xl mb-4" style={{ fontFamily: 'Dancing Script, cursive' }}>ready to level up?</p>
          <h2 className="font-serif text-cream mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Book Your Training Course
          </h2>
          <p className="text-cream/60 mb-8" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
            Spaces are limited. Contact us to discuss availability and course dates.
          </p>
          <a
            href="mailto:hello@rejuvenateskinexperts.co.uk"
            className="inline-flex items-center gap-2 bg-rose-gold text-forest px-10 py-4 rounded-full text-sm hover:bg-rose-gold-light transition-all duration-300 hover:scale-105"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          >
            Enquire About Courses <ArrowRight size={14} />
          </a>
        </RevealSection>
      </section>

      <Footer />
    </main>
  )
}
