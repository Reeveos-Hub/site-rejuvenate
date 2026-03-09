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

function BotanicalLeaf({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 190 C60 190 10 140 10 90 C10 40 35 10 60 10 C85 10 110 40 110 90 C110 140 60 190 60 190Z" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.4" />
      <line x1="60" y1="10" x2="60" y2="190" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
    </svg>
  )
}

const team = [
  {
    name: 'Natalie Price',
    role: 'Founder & Lead Skin Specialist',
    bio: 'With 17 years of industry experience and international training in lymphatic drainage and advanced microneedling techniques, Natalie founded Rejuvenate with one mission: to deliver extraordinary skin results through a combination of clinical science and holistic healing. She is internationally trained, ABT-accredited, and the driving force behind everything Rejuvenate stands for.',
    speciality: 'Microneedling · Lymphatic Lift · RF Technology · Training',
    color: '#F0D9D0',
  },
  {
    name: 'Grace Wing',
    role: 'Skin Therapist',
    bio: 'Grace has built a loyal following at Rejuvenate for her warm, welcoming approach and her ability to make every client feel completely at ease. Her gentle precision and expert knowledge of skin concerns make her an exceptional therapist who clients return to again and again.',
    speciality: 'Facials · Lymphatic Drainage · Microneedling',
    color: '#EDE6D8',
  },
]

const timeline = [
  { year: '2008', event: 'Rejuvenate founded in Cardiff, specialising in advanced skincare treatments.' },
  { year: '2012', event: 'Introduced microneedling to the treatment menu — one of the first clinics in Wales.' },
  { year: '2016', event: 'Natalie travels internationally to study lymphatic drainage techniques under world-leading practitioners.' },
  { year: '2019', event: 'Launched the Luxury Lymphatic Lift Facial — the signature treatment that defines Rejuvenate.' },
  { year: '2021', event: 'Opened the training academy. The first cohort of beauty professionals trained in Natalie\'s techniques.' },
  { year: '2023', event: 'Launched Amatus skincare — minimalist, max-20-ingredient formulations for the Rejuvenate client.' },
  { year: '2024', event: 'Achieved 400+ five-star reviews on Fresha. Named Cardiff\'s most-reviewed skin clinic.' },
  { year: '2025', event: 'Became an official Dermalogica partner clinic. Introduced RF Microneedling and Exosome therapy.' },
]

export default function AboutPage() {
  return (
      <main id="main-content" className="bg-cream overflow-x-hidden">
      <Navigation />

      {/* Hero */}
      <section className="pt-40 pb-24 bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blush/30 blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-script text-rose-gold text-xl mb-4" style={{ fontFamily: 'Dancing Script, cursive' }}>the story behind the glow</p>
              <h1
                className="font-serif text-forest mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 0.95 }}
              >
                Meet the Minds<br />
                <em style={{ color: '#C4A882' }}>Behind Your Skin.</em>
              </h1>
              <p className="text-forest/60 text-lg leading-relaxed max-w-md" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                Rejuvenate was built on a belief that skin transformation requires both clinical
                expertise and genuine care. Every person on our team shares that conviction.
              </p>
            </div>
            {/* Hero portrait */}
            <div className="flex justify-center lg:justify-end">
              <div
                  className="overflow-hidden shadow-2xl relative rounded-3xl"
                  style={{
                      width: 'min(520px, 90vw)',
                      aspectRatio: '4 / 3',
                  }}
                >
                        <img
                          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/6f9045ce-602e-4a85-8039-f309467fc0c9/411A9427-Enhanced-NR-resized-1771966921157.webp?width=8000&height=8000&resize=contain"
                          alt="Natalie Price and Grace Wing - The Rejuvenate Skin Experts team"
                        className="w-full h-full object-cover"
                      />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-forest/20" />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Natalie's story */}
      <section className="py-24 bg-forest relative overflow-hidden">
        <BotanicalLeaf className="absolute right-10 top-10 w-32 h-52 text-cream opacity-[0.05]" />
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <RevealSection>
            <p className="font-script text-rose-gold text-2xl mb-4 text-center" style={{ fontFamily: 'Dancing Script, cursive' }}>Natalie's story</p>
            <h2
              className="font-serif text-cream text-center mb-12"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              How Rejuvenate Became Cardiff's Most-Reviewed Skin Clinic
            </h2>
            <div className="space-y-6 text-cream/70 leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: '1.05rem' }}>
              <p>
                "I started Rejuvenate because I believed in microneedling when most people still thought it
                was extreme. I'd seen the science, I'd trained for years, and I knew what it could do for skin
                that had been through acne, scarring, hormonal changes — all the things people carry with
                them and feel self-conscious about."
              </p>
              <p>
                "But the more I worked with clients, the more I noticed that clinical treatments alone
                were missing something. The skin needed support. It needed the body to cooperate. That's
                when I started exploring lymphatic drainage — not the gentle spa version, but the real
                therapeutic technique used in post-surgical care and lymphatic medicine."
              </p>
              <p>
                "I trained internationally. I studied with practitioners in Europe who had been using
                these techniques for decades. And I discovered something that changed everything: when
                you pair microneedling with targeted lymphatic work, the results aren't just better —
                they're in a different category entirely."
              </p>
              <p>
                "The inflammation reduces faster. The healing is more complete. The skin responds better
                in the next session. It's not one or the other. It's the cocktail. And that cocktail is
                what Rejuvenate is built on."
              </p>
            </div>
            <p className="text-right text-rose-gold font-script text-xl mt-8" style={{ fontFamily: 'Dancing Script, cursive' }}>— Natalie, Founder</p>
          </RevealSection>
        </div>
      </section>

        {/* Clinic Gallery */}
        <section className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <RevealSection className="text-center mb-12">
              <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>our space</p>
              <h2 className="font-serif text-forest" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                Where Transformation Happens
              </h2>
            </RevealSection>
            <div className="grid grid-cols-2 gap-4">
              {[
                { src: 'https://www.rejuvenateskinexperts.co.uk/cdn/shop/files/Rejuvenate_foyer.jpg?v=1732209387&width=800', alt: 'Rejuvenate clinic foyer in Cardiff' },
                { src: 'https://www.rejuvenateskinexperts.co.uk/cdn/shop/files/IMG_6044.jpg?v=1763724428&width=800', alt: 'Rejuvenate treatment room' },
                { src: 'https://www.rejuvenateskinexperts.co.uk/cdn/shop/files/IMG_6722.jpg?v=1732383122&width=800', alt: 'Rejuvenate skin clinic interior' },
                { src: 'https://www.rejuvenateskinexperts.co.uk/cdn/shop/files/IMG_6045.jpg?v=1732383122&width=800', alt: 'Rejuvenate clinic treatment area' },
              ].map((img, i) => (
                <RevealSection key={i} delay={i * 80}>
                  <div className="overflow-hidden rounded-2xl aspect-square">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection className="text-center mb-16">
            <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>the team</p>
            <h2 className="font-serif text-forest" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}>
              In Expert Hands
            </h2>
          </RevealSection>

            <div className="grid sm:grid-cols-2 gap-8 md:gap-12">
              {team.map((member, i) => (
                <RevealSection key={member.name} delay={i * 100}>
                  <div className="group">
                    <div className="overflow-hidden rounded-3xl mb-6 aspect-[3/4] max-h-[500px] relative">
                        <img
                              src={i === 0
                                ? 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/6f9045ce-602e-4a85-8039-f309467fc0c9/image-resized-1771966638760.webp'
                                : 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/6f9045ce-602e-4a85-8039-f309467fc0c9/image-resized-1771966658473.webp'}
                              alt={member.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest/20 to-transparent" />
                    </div>
                    <p className="text-rose-gold text-xs tracking-widest uppercase mb-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>{member.role}</p>
                    <h3 className="font-serif text-forest text-2xl mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{member.name}</h3>
                    <p className="text-forest/60 leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{member.bio}</p>
                    <p className="text-forest/40 text-xs tracking-wide" style={{ fontFamily: 'DM Sans, sans-serif' }}>{member.speciality}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-mist">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <RevealSection className="text-center mb-16">
            <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>the journey</p>
            <h2 className="font-serif text-forest" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}>
              17 Years of Skin Transformation
            </h2>
          </RevealSection>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-rose-gold/20" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <RevealSection key={item.year} delay={i * 60}>
                  <div className={`flex gap-8 items-start ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} hidden lg:block`}>
                      {i % 2 !== 0 && (
                        <div className="pt-1">
                          <p className="font-serif text-rose-gold text-xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{item.year}</p>
                          <p className="text-forest/60 mt-1" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{item.event}</p>
                        </div>
                      )}
                      {i % 2 === 0 && (
                        <div className="pt-1">
                          <p className="font-serif text-rose-gold text-xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{item.year}</p>
                          <p className="text-forest/60 mt-1" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{item.event}</p>
                        </div>
                      )}
                    </div>

                    {/* Dot */}
                    <div className="relative z-10 shrink-0">
                      <div className="w-4 h-4 rounded-full bg-rose-gold border-2 border-cream mt-1" />
                    </div>

                    <div className="flex-1 lg:hidden">
                      <p className="font-serif text-rose-gold text-xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{item.year}</p>
                      <p className="text-forest/60 mt-1" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{item.event}</p>
                    </div>

                    <div className="flex-1 hidden lg:block" />
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blush text-center">
        <RevealSection className="max-w-2xl mx-auto px-6">
          <h2 className="font-serif text-forest mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Ready to meet us?
          </h2>
          <p className="text-forest/60 mb-8" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>Book your consultation or explore our treatments.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.fresha.com/book-now/rejuvenate-skin-experts-8rz0nvmk/services"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-forest text-cream px-8 py-4 rounded-full text-sm hover:bg-forest-light transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Book a Consultation <ArrowRight size={14} />
            </a>
            <Link
              href="/treatments"
              className="border border-forest text-forest px-8 py-4 rounded-full text-sm hover:bg-forest hover:text-cream transition-all duration-300 inline-flex items-center gap-2"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Our Treatments <ArrowRight size={14} />
            </Link>
          </div>
        </RevealSection>
      </section>

      <Footer />
    </main>
  )
}
