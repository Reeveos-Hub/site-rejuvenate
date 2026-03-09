'use client'

import { useEffect, useRef } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ArrowRight, MapPin, Clock, Phone, Mail, Calendar } from 'lucide-react'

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

export default function ContactPage() {
  return (
      <main id="main-content" className="bg-cream">
      <Navigation />

      {/* Hero */}
      <section className="pt-40 pb-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-script text-rose-gold text-xl mb-4" style={{ fontFamily: 'Dancing Script, cursive' }}>we'd love to hear from you</p>
            <h1
              className="font-serif text-forest mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(3rem, 7vw, 5.5rem)', lineHeight: 0.95 }}
            >
              Get In<br />
              <em style={{ color: '#C4A882' }}>Touch</em>
            </h1>
          </div>
        </div>
      </section>

      {/* Booking CTA — prominent */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection>
            <div className="bg-forest rounded-3xl sm:rounded-4xl p-6 sm:p-10 lg:p-14 grid lg:grid-cols-2 gap-8 sm:gap-10 items-center relative overflow-hidden">
              <div className="absolute right-0 top-0 w-64 h-64 rounded-full bg-rose-gold/5 -translate-y-1/3 translate-x-1/3" />
              <div>
                <p className="font-script text-rose-gold text-xl mb-3" style={{ fontFamily: 'Dancing Script, cursive' }}>ready to book?</p>
                <h2 className="font-serif text-cream mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400, fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.1 }}>
                  Book Your Appointment Online
                </h2>
                <p className="text-cream/60 leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                  The easiest way to book is through Fresha — our booking platform. Browse available
                  appointments, choose your treatment, and confirm in minutes. We'll see you in the clinic.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <a
                  href="https://www.fresha.com/book-now/rejuvenate-skin-experts-8rz0nvmk/services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-rose-gold text-forest px-8 py-5 rounded-2xl text-base font-medium hover:bg-rose-gold-light transition-all duration-300 hover:scale-[1.02] group"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  <Calendar size={20} />
                  <div>
                    <div className="font-medium">Book on Fresha</div>
                    <div className="text-forest/60 text-xs font-light mt-0.5">Instant online booking</div>
                  </div>
                  <ArrowRight size={16} className="ml-auto group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="tel:+44"
                  className="flex items-center gap-3 border border-cream/20 text-cream px-8 py-5 rounded-2xl text-base hover:bg-cream/10 transition-colors group"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                >
                  <Phone size={20} className="text-rose-gold" />
                  <div>
                    <div>Call the Clinic</div>
                    <div className="text-cream/40 text-xs mt-0.5">For enquiries & advice</div>
                  </div>
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Contact form + info */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <RevealSection>
              <div className="bg-mist rounded-3xl p-8 lg:p-10">
                <h3 className="font-serif text-forest text-2xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}>Send a Message</h3>
                <p className="text-forest/50 text-sm mb-8" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>For general enquiries, course bookings, or anything else.</p>

                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-forest/60 text-xs tracking-wide uppercase block mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>First Name</label>
                      <input
                        type="text"
                        className="w-full bg-cream border border-forest/15 rounded-xl px-4 py-3 text-forest text-sm focus:outline-none focus:border-rose-gold transition-colors"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="text-forest/60 text-xs tracking-wide uppercase block mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>Last Name</label>
                      <input
                        type="text"
                        className="w-full bg-cream border border-forest/15 rounded-xl px-4 py-3 text-forest text-sm focus:outline-none focus:border-rose-gold transition-colors"
                        style={{ fontFamily: 'DM Sans, sans-serif' }}
                        placeholder="Your surname"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-forest/60 text-xs tracking-wide uppercase block mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>Email</label>
                    <input
                      type="email"
                      className="w-full bg-cream border border-forest/15 rounded-xl px-4 py-3 text-forest text-sm focus:outline-none focus:border-rose-gold transition-colors"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="text-forest/60 text-xs tracking-wide uppercase block mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>I'm interested in</label>
                    <select
                      className="w-full bg-cream border border-forest/15 rounded-xl px-4 py-3 text-forest text-sm focus:outline-none focus:border-rose-gold transition-colors"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      <option value="">Select an option</option>
                      <option>A skin treatment</option>
                      <option>A treatment package</option>
                      <option>An AI Skin Consultation</option>
                      <option>Purchasing products</option>
                      <option>A training course</option>
                      <option>General enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-forest/60 text-xs tracking-wide uppercase block mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>Message</label>
                    <textarea
                      rows={5}
                      className="w-full bg-cream border border-forest/15 rounded-xl px-4 py-3 text-forest text-sm focus:outline-none focus:border-rose-gold transition-colors resize-none"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                      placeholder="Tell us a little about your skin concern or what you're looking for..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-forest text-cream py-4 rounded-full text-sm font-medium hover:bg-forest-light transition-all duration-300 hover:scale-[1.01] inline-flex items-center justify-center gap-2"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Send Message <ArrowRight size={14} />
                  </button>
                </form>
              </div>
            </RevealSection>

            {/* Info */}
            <RevealSection delay={100}>
              <div className="space-y-8">
                {/* Map */}
                <div className="rounded-3xl overflow-hidden" style={{ height: '280px', background: '#E8E0D0' }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2484.7308449867!2d-3.194!3d51.459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zQ2FyZGlmZg!5e0!3m2!1sen!2suk!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'sepia(20%) hue-rotate(10deg)' }}
                    allowFullScreen
                    loading="lazy"
                    title="Rejuvenate location"
                  />
                </div>

                {/* Details grid */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-blush rounded-2xl p-6">
                    <div className="flex items-start gap-3 mb-3">
                      <MapPin size={16} className="text-rose-gold mt-0.5 shrink-0" />
                      <p className="text-rose-gold text-xs tracking-widest uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>Address</p>
                    </div>
                    <p className="text-forest/70 text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                      Unit 17, Wilcox House<br />
                      Dunleavy Drive<br />
                      Cardiff, CF11 0BA
                    </p>
                    <a
                      href="https://maps.google.com/?q=Unit+17+Wilcox+House+Dunleavy+Drive+Cardiff+CF11+0BA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 text-forest text-xs inline-flex items-center gap-1 border-b border-forest/30 hover:border-forest transition-colors"
                      style={{ fontFamily: 'DM Sans, sans-serif' }}
                    >
                      Get Directions <ArrowRight size={10} />
                    </a>
                  </div>

                  <div className="bg-cream-dark rounded-2xl p-6">
                    <div className="flex items-start gap-3 mb-3">
                      <Mail size={16} className="text-rose-gold mt-0.5 shrink-0" />
                      <p className="text-rose-gold text-xs tracking-widest uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>Email</p>
                    </div>
                    <a
                        href="mailto:hello@rejuvenateskinexperts.co.uk"
                        className="text-forest/70 text-sm hover:text-forest transition-colors break-all"
                        style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                      >
                        hello@rejuvenateskinexperts.co.uk
                      </a>
                  </div>

                  <div className="bg-cream-dark rounded-2xl p-6 sm:col-span-2">
                    <div className="flex items-start gap-3 mb-3">
                      <Clock size={16} className="text-rose-gold mt-0.5 shrink-0" />
                      <p className="text-rose-gold text-xs tracking-widest uppercase" style={{ fontFamily: 'DM Sans, sans-serif' }}>Opening Hours</p>
                    </div>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                      {[
                        ['Monday', '09:30 – 19:30'],
                        ['Tuesday', '09:30 – 21:30'],
                        ['Wednesday', '09:30 – 21:30'],
                        ['Thursday', '09:30 – 21:30'],
                        ['Friday', '09:30 – 20:30'],
                        ['Saturday', '10:00 – 17:00'],
                        ['Sunday', '11:00 – 17:00'],
                      ].map(([day, hours]) => (
                        <div key={day} className="flex justify-between text-sm col-span-2 sm:col-span-1">
                          <span className="text-forest/50" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{day}</span>
                          <span className="text-forest" style={{ fontFamily: 'DM Sans, sans-serif' }}>{hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
