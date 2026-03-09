'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Treatments', href: '/treatments' },
  { label: 'Packages',   href: '/packages'   },
  { label: 'Results',    href: '/results'     },
  { label: 'Shop',       href: '/shop'        },
  { label: 'Courses',    href: '/courses'     },
  { label: 'About',      href: '/about'       },
  { label: 'Blog',       href: '/blog'        },
  { label: 'Contact',    href: '/contact'     },
]

/**
 * Navigation
 * darkHero={true}  → hero background is dark (e.g. forest green)
 *                    logo shows WHITE, links show cream
 * darkHero={false} → hero background is light (cream / blush)
 *                    logo shows BLACK, links show forest
 *
 * On scroll: nav always collapses to cream bg → logo always goes black.
 *
 * Logo switching uses CSS filter only — single logo.png file:
 *   Light logo (white):  filter: brightness(0) invert(1)
 *   Dark logo (black):   filter: brightness(0)
 */
export default function Navigation({ darkHero = false }: { darkHero?: boolean }) {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Show light (white) elements only when over a dark hero AND not yet scrolled
  const onDarkBg = darkHero && !scrolled

  return (
    <>
      {/* Skip link — accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-forest focus:text-cream focus:px-4 focus:py-2 focus:rounded-full focus:text-sm"
      >
        Skip to main content
      </a>

      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-cream/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">

          {/* Logo — CSS filter controls dark/light version */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/ecomwebdemos/rejuvenate-website/images/logo.png"
              alt="Rejuvenate Skin Experts"
              className="h-10 w-auto transition-all duration-500"
              style={{
                filter: onDarkBg
                  ? 'brightness(0) invert(1)'   /* white logo on dark hero  */
                  : 'brightness(0)',             /* black logo on light hero */
              }}
            />
          </Link>

          {/* Desktop nav links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition-colors duration-200 font-light ${
                  onDarkBg ? 'text-cream/80 hover:text-cream' : 'text-forest/80 hover:text-forest'
                }`}
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Book Now CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://portal.rezvo.app/book/rejuvenate-skin-experts"
              target="_blank"
              rel="noopener noreferrer"
              className={`px-6 py-2.5 rounded-full text-sm tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 ${
                onDarkBg
                  ? 'bg-cream text-forest hover:bg-cream/90'
                  : 'bg-forest text-cream hover:bg-forest-light'
              }`}
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}
            >
              Book Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`lg:hidden p-2 transition-colors duration-500 ${onDarkBg ? 'text-cream' : 'text-forest'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile menu — always cream bg, always dark logo */}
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
            href="https://portal.rezvo.app/book/rejuvenate-skin-experts"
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
