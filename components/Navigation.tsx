'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Treatments', href: '/treatments' },
  { label: 'Packages', href: '/packages' },
  { label: 'Results', href: '/results' },
  { label: 'Shop', href: '/shop' },
  { label: 'Courses', href: '/courses' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Navigation({ darkHero = false }: { darkHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const showLight = darkHero && !scrolled

    return (
      <>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-forest focus:text-cream focus:px-4 focus:py-2 focus:rounded-full focus:text-sm"
        >
          Skip to main content
        </a>
        <header
          role="banner"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md shadow-sm py-3'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
              <span
                className={`font-serif text-xl tracking-wide transition-colors duration-500 ${showLight ? 'text-cream' : 'text-forest'}`}
                style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}
              >
                Rejuvenate
              </span>
              <span
                className={`text-xs tracking-[0.25em] uppercase mt-0.5 transition-colors duration-500 ${showLight ? 'text-cream/70' : 'text-rose-gold'}`}
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
              >
                Skin Experts
              </span>
          </Link>

          {/* Desktop Nav */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                  className={`text-sm tracking-wide transition-colors duration-200 font-light ${showLight ? 'text-cream/80 hover:text-cream' : 'text-forest/80 hover:text-forest'}`}
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://www.fresha.com/book-now/rejuvenate-skin-experts-8rz0nvmk/services"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-forest text-cream px-6 py-2.5 rounded-full text-sm tracking-wide hover:bg-forest-light transition-all duration-300 hover:scale-105 active:scale-95"
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}
            >
              Book Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`lg:hidden p-2 transition-colors duration-500 ${showLight ? 'text-cream' : 'text-forest'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-cream flex flex-col transition-transform duration-500 ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="pt-24 px-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif text-forest text-3xl hover:text-rose-gold transition-colors"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 400 }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://www.fresha.com/book-now/rejuvenate-skin-experts-8rz0nvmk/services"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-forest text-cream px-8 py-4 rounded-full text-center text-sm tracking-wide"
          >
            Book Now
          </a>
        </div>
        <div className="absolute bottom-10 left-8">
          <p className="text-forest/40 text-xs tracking-widest uppercase">Cardiff Bay · Est. 2008</p>
        </div>
      </div>
    </>
  )
}
