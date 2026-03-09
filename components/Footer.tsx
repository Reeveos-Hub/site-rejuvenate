import Link from 'next/link'
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
      <footer role="contentinfo" aria-label="Site footer" className="bg-forest text-cream">
      {/* Newsletter bar */}
      <div className="border-b border-cream/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p
              className="font-script text-rose-gold text-lg mb-1"
              style={{ fontFamily: 'Dancing Script, cursive' }}
            >
              join our glow list
            </p>
            <h3
              className="font-serif text-2xl text-cream"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
            >
              Skincare wisdom, straight to your inbox.
            </h3>
          </div>
          <form className="flex gap-0 w-full md:w-auto min-w-0" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-cream/10 text-cream placeholder-cream/40 px-4 py-3 rounded-l-full text-sm focus:outline-none focus:bg-cream/20 flex-1 min-w-0 md:w-72 border border-cream/20 border-r-0"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            />
            <button
              type="submit"
              className="bg-rose-gold text-forest px-6 py-3 rounded-r-full text-sm font-medium hover:bg-rose-gold-light transition-colors whitespace-nowrap"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="mb-6">
            <p
              className="font-serif text-2xl text-cream"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}
            >
              Rejuvenate
            </p>
            <p
              className="text-rose-gold text-xs tracking-[0.25em] uppercase mt-0.5"
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
            >
              Skin Experts
            </p>
          </div>
          <p className="text-cream/60 text-sm leading-relaxed mb-6" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
            Results-driven skincare, backed by 17 years of expertise. Cardiff's most-reviewed skin clinic.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/rejuvenateskinexperts"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center text-cream/60 hover:text-rose-gold hover:border-rose-gold transition-colors"
            >
              <Instagram size={15} />
            </a>
            <a
              href="https://www.facebook.com/rejuvenateskinexperts"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center text-cream/60 hover:text-rose-gold hover:border-rose-gold transition-colors"
            >
              <Facebook size={15} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-cream/40 text-xs tracking-[0.2em] uppercase mb-6" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Explore
          </h4>
          <ul className="space-y-3">
            {[
              { label: 'Treatments', href: '/treatments' },
              { label: 'Packages', href: '/packages' },
              { label: 'Shop', href: '/shop' },
              { label: 'Courses', href: '/courses' },
              { label: 'Results', href: '/results' },
              { label: 'About Us', href: '/about' },
              { label: 'Blog', href: '/blog' },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-cream/60 hover:text-cream text-sm transition-colors"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Treatments */}
        <div>
          <h4 className="text-cream/40 text-xs tracking-[0.2em] uppercase mb-6" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Treatments
          </h4>
          <ul className="space-y-3">
            {[
              'Luxury Lymphatic Lift',
              'Microneedling Facial',
              'RF Microneedling',
              'Chemical Peels',
              'AI Skin Consultation',
              'Dermaplaning',
              'Exosome Therapy',
            ].map((t) => (
              <li key={t}>
                <Link
                  href="/treatments"
                  className="text-cream/60 hover:text-cream text-sm transition-colors"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                >
                  {t}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-cream/40 text-xs tracking-[0.2em] uppercase mb-6" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Find Us
          </h4>
          <ul className="space-y-4">
            <li className="flex gap-3 text-cream/60">
              <MapPin size={15} className="mt-0.5 shrink-0 text-rose-gold" />
              <span className="text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                Unit 17, Wilcox House<br />
                Dunleavy Drive<br />
                Cardiff, CF11 0BA
              </span>
            </li>
            <li>
              <a href="tel:+44" className="flex gap-3 text-cream/60 hover:text-cream transition-colors text-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                <Phone size={15} className="mt-0.5 shrink-0 text-rose-gold" />
                Book via Fresha
              </a>
            </li>
            <li>
              <a href="mailto:hello@rejuvenateskinexperts.co.uk" className="flex gap-3 text-cream/60 hover:text-cream transition-colors text-sm break-all" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
                  <Mail size={15} className="mt-0.5 shrink-0 text-rose-gold" />
                  hello@rejuvenateskinexperts.co.uk
                </a>
            </li>
          </ul>

          <div className="mt-6 pt-6 border-t border-cream/10">
            <h5 className="text-cream/40 text-xs tracking-[0.15em] uppercase mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>Hours</h5>
            <ul className="space-y-1 text-sm text-cream/60" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
              <li>Mon: 09:30 – 19:30</li>
              <li>Tue–Thu: 09:30 – 21:30</li>
              <li>Fri: 09:30 – 20:30</li>
              <li>Sat: 10:00 – 17:00</li>
              <li>Sun: 11:00 – 17:00</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
            <p className="text-cream/40 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              © 2026 Rejuvenate Skin Experts, Cardiff. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link href="/privacy" className="text-cream/40 hover:text-cream/60 text-xs transition-colors" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-cream/40 hover:text-cream/60 text-xs transition-colors" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Terms of Service
            </Link>
            <Link href="/careers" className="text-cream/40 hover:text-cream/60 text-xs transition-colors" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Careers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
