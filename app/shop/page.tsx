'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ArrowRight, ShoppingBag, ShoppingCart, X, Plus, Minus, Check, Loader2 } from 'lucide-react'

const API_BASE = 'https://portal.rezvo.app/api'
const SLUG     = 'rejuvenate-skin-experts'
const BOOKING_URL = 'https://portal.rezvo.app/book/rejuvenate-skin-experts'

// ── Types ──────────────────────────────────────────────────────────────────
interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image_url?: string
  badge?: string | null
  color?: string
  range?: string
  stock?: number
  active?: boolean
}

interface CartItem extends Product {
  qty: number
}

// ── Hardcoded fallback (shown if API has no products yet) ──────────────────
const FALLBACK_PRODUCTS: Product[] = [
  { id: 'f1', name: 'Gentle Cleanser', range: 'Amatus Gentle', price: 42, description: 'Hydrating, barrier-protective cleanse. Gentle enough for daily double-cleansing without stripping.', color: '#F0D9D0', badge: null, category: 'Amatus Gentle' },
  { id: 'f2', name: 'Gentle Moisturiser', range: 'Amatus Gentle', price: 58, description: 'Hyaluronic Acid, Vitamin E, and Citric Acid. Deep hydration and barrier repair.', color: '#F0D9D0', badge: null, category: 'Amatus Gentle' },
  { id: 'f3', name: 'Gentle 3-Step Routine', range: 'Amatus Gentle', price: 189, description: 'The complete gentle routine for sensitive and dry skin types. Cleanser, treatment, moisturiser.', color: '#F0D9D0', badge: 'Best Value', category: 'Amatus Gentle' },
  { id: 'f4', name: 'Complex Cleanser', range: 'Amatus Complex', price: 45, description: 'Salicylic, Azelaic, Mandelic and Glycolic acids with Diatomaceous Earth. Active acne and congestion.', color: '#EDE6D8', badge: null, category: 'Amatus Complex' },
  { id: 'f5', name: 'Complex Moisturiser', range: 'Amatus Complex', price: 60, description: 'Niacinamide, Vitamin C, Ceramide NP, and Soluble Collagen. Brightening and barrier support.', color: '#EDE6D8', badge: null, category: 'Amatus Complex' },
  { id: 'f6', name: 'Complex 3-Step Routine', range: 'Amatus Complex', price: 188.95, description: 'The complete complex routine for acne, pigmentation, and ageing skin.', color: '#EDE6D8', badge: 'Best Value', category: 'Amatus Complex' },
  { id: 'f7', name: 'Brightening & Anti-Ageing Super Serum', range: 'Amatus Signature', price: 70, description: 'Acetyl Octapeptide-3, Niacinamide, Hyaluronic Acid, Alpha-Arbutin. Targets fine lines, redness, and pigmentation.', color: '#E8E0D0', badge: 'New', category: 'Amatus Signature' },
  { id: 'f8', name: 'Dermalogica Daily Microfoliant', range: 'Dermalogica', price: 60, description: 'The iconic rice-bran enzyme powder exfoliant. As used by skin professionals worldwide.', color: '#F5F0E8', badge: 'Professional', category: 'Dermalogica' },
  { id: 'f9', name: 'Dermalogica Skin Smoothing Cream', range: 'Dermalogica', price: 62, description: 'Multi-active moisturiser providing 48-hour hydration. Strengthens skin barrier.', color: '#F5F0E8', badge: null, category: 'Dermalogica' },
  { id: 'f10', name: 'Dermalogica Phyto Nature Firming Serum', range: 'Dermalogica', price: 110, description: 'Visibly firms, revitalises and brightens stressed, tired skin.', color: '#F5F0E8', badge: 'Premium', category: 'Dermalogica' },
  { id: 'f11', name: 'Peelieve After Treatment Moisturiser', range: 'Post-Treatment', price: 38, description: 'Formulated for post-treatment skin — soothing, healing, restorative.', color: '#EDE6D8', badge: 'Clinic Favourite', category: 'Post-Treatment' },
]

const CARD_COLORS = ['#F0D9D0','#EDE6D8','#E8E0D0','#F5F0E8','#F0E8E0']

// ── Helpers ────────────────────────────────────────────────────────────────
function getCartId(): string {
  if (typeof window === 'undefined') return crypto.randomUUID()
  let id = sessionStorage.getItem('rse_cart_id')
  if (!id) { id = crypto.randomUUID(); sessionStorage.setItem('rse_cart_id', id) }
  return id
}

function formatPrice(p: number) {
  return `£${p % 1 === 0 ? p.toFixed(0) : p.toFixed(2)}`
}

// ── RevealSection ──────────────────────────────────────────────────────────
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

// ── Mini Cart Drawer ───────────────────────────────────────────────────────
function CartDrawer({ cart, onClose, onUpdate, onCheckout, checking }: {
  cart: CartItem[]
  onClose: () => void
  onUpdate: (id: string, qty: number) => void
  onCheckout: () => void
  checking: boolean
}) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  return (
    <div className="fixed inset-0 z-[60] flex">
      <div className="flex-1 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-serif text-forest text-xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>
            Your Basket
          </h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <X size={18} className="text-forest" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag size={36} className="mx-auto mb-4 text-forest/20" />
              <p className="text-forest/50 text-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>Your basket is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 items-start">
                <div className="w-14 h-14 rounded-xl flex-shrink-0" style={{ background: item.color || '#F0D9D0' }} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-forest text-sm leading-tight" style={{ fontFamily: 'DM Sans, sans-serif' }}>{item.name}</p>
                  <p className="text-forest/50 text-xs mt-0.5" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{item.range || item.category}</p>
                  <p className="font-serif text-forest mt-1" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{formatPrice(item.price)}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button onClick={() => onUpdate(item.id, item.qty - 1)}
                    className="w-7 h-7 rounded-full border border-forest/20 flex items-center justify-center hover:border-forest transition-colors">
                    <Minus size={11} className="text-forest" />
                  </button>
                  <span className="w-5 text-center text-sm text-forest font-medium">{item.qty}</span>
                  <button onClick={() => onUpdate(item.id, item.qty + 1)}
                    className="w-7 h-7 rounded-full border border-forest/20 flex items-center justify-center hover:border-forest transition-colors">
                    <Plus size={11} className="text-forest" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-gray-100 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-forest/60 text-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>Subtotal</span>
              <span className="font-serif text-forest text-xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{formatPrice(total)}</span>
            </div>
            <button onClick={onCheckout} disabled={checking}
              className="w-full bg-forest text-cream py-4 rounded-full text-sm tracking-wide hover:bg-forest/90 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ fontFamily: 'DM Sans, sans-serif' }}>
              {checking ? <><Loader2 size={15} className="animate-spin" /> Processing...</> : <>Checkout — {formatPrice(total)} <ArrowRight size={14} /></>}
            </button>
            <p className="text-center text-forest/40 text-xs" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>
              Secure checkout · Klarna &amp; Clearpay available
            </p>
          </div>
        )}
      </div>
    </div>

      {/* Order Confirmation Modal */}
      {orderPlaced && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl">
            <div className="w-14 h-14 rounded-full bg-[#2d5a3d]/10 flex items-center justify-center mx-auto mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2d5a3d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2" style={{fontFamily:'Cormorant Garamond, serif'}}>Order Received</h2>
            <p className="text-gray-500 text-sm mb-1">Thank you for your order!</p>
            <p className="text-gray-500 text-sm mb-6">Our team will be in touch shortly to confirm your order and arrange payment.</p>
            <p className="text-xs text-gray-400 mb-6">📍 Wilcox House, Dunleavy Drive, Cardiff CF11 0BA<br/>📞 Available via booking portal</p>
            <button
              onClick={() => { setOrderPlaced(false); setCart([]); sessionStorage.removeItem('rejuvenate_cart_id') }}
              className="w-full py-3 rounded-xl text-white text-sm font-medium"
              style={{background:'#2d5a3d'}}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function ShopPage() {
  const [products, setProducts]     = useState<Product[]>([])
  const [loading, setLoading]       = useState(true)
  const [active, setActive]         = useState('All')
  const [cart, setCart]             = useState<CartItem[]>([])
  const [cartOpen, setCartOpen]     = useState(false)
  const [adding, setAdding]         = useState<string | null>(null)
  const [added, setAdded]           = useState<string | null>(null)
  const [checking, setChecking]     = useState(false)

  // Fetch products from ReeveOS backend
  useEffect(() => {
    fetch(`${API_BASE}/shop/public/${SLUG}/products`)
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        const raw: Product[] = data?.products || data || []
        // Normalise backend shape → our Product interface
        const normalised = raw
          .filter((p: any) => p.active !== false)
          .map((p: any, i: number) => ({
            id:          p._id || p.id || String(i),
            name:        p.name,
            description: p.description || '',
            price:       typeof p.price === 'number' ? p.price : parseFloat(p.price || '0'),
            category:    p.category || 'Other',
            range:       p.range || p.category || '',
            image_url:   p.image_url || null,
            badge:       p.badge || null,
            color:       p.color || CARD_COLORS[i % CARD_COLORS.length],
            stock:       p.stock ?? 99,
          }))
        setProducts(normalised.length > 0 ? normalised : FALLBACK_PRODUCTS)
      })
      .catch(() => setProducts(FALLBACK_PRODUCTS))
      .finally(() => setLoading(false))
  }, [])

  // Derive category list from loaded products
  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))]
  const filtered = active === 'All' ? products : products.filter(p => p.category === active)

  // Add to cart — calls ReeveOS cart API then updates local state
  const addToCart = useCallback(async (product: Product) => {
    setAdding(product.id)
    try {
      const cartId = getCartId()
      await fetch(`${API_BASE}/shop/public/${SLUG}/cart/${cartId}/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: product.id, quantity: 1 }),
      })
    } catch {
      // API call failed — still update local state for good UX
    }
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
    setAdding(null)
    setAdded(product.id)
    setTimeout(() => setAdded(null), 1800)
  }, [])

  // Update qty in cart (0 = remove)
  const updateCart = useCallback((id: string, qty: number) => {
    if (qty <= 0) setCart(prev => prev.filter(i => i.id !== id))
    else setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
  }, [])

  // Checkout — send to ReeveOS checkout
  const handleCheckout = useCallback(async () => {
    setChecking(true)
    try {
      const cartId = getCartId()
      const res = await fetch(`${API_BASE}/shop/public/${SLUG}/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cart_id: cartId,
          items: cart.map(i => ({ product_id: i.id, quantity: i.qty, price: i.price })),
          total: cart.reduce((s, i) => s + i.price * i.qty, 0),
        }),
      })
      if (res.ok) {
        const data = await res.json()
        if (data.checkout_url) { window.location.href = data.checkout_url; return }
        if (data.payment_url)  { window.location.href = data.payment_url;  return }
      }
    } catch { /* fall through */ }
    // Fallback — show order received confirmation
    setOrderPlaced(true)
    setChecking(false)
  }, [cart])

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <main id="main-content" className="bg-cream">
      <Navigation />

      {/* Floating cart button */}
      {cartCount > 0 && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-forest text-cream rounded-full px-5 py-3 shadow-xl hover:bg-forest/90 transition-all duration-300 flex items-center gap-2 hover:scale-105"
          style={{ fontFamily: 'DM Sans, sans-serif' }}
        >
          <ShoppingCart size={16} />
          <span className="text-sm font-medium">{cartCount}</span>
        </button>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdate={updateCart}
          onCheckout={handleCheckout}
          checking={checking}
        />
      )}

      {/* Hero */}
      <section className="pt-40 pb-20 bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blush/40 blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-start justify-between gap-4">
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
            {cartCount > 0 && (
              <button
                onClick={() => setCartOpen(true)}
                className="hidden lg:flex items-center gap-2 border border-forest text-forest px-5 py-2.5 rounded-full text-sm hover:bg-forest hover:text-cream transition-all duration-300 flex-shrink-0"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                <ShoppingCart size={15} /> Basket ({cartCount})
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Philosophy strip */}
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

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 size={28} className="animate-spin text-forest/40" />
            </div>
          ) : (
            <>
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
                      {/* Product image / colour swatch */}
                      <div
                        className="h-56 flex items-center justify-center relative overflow-hidden"
                        style={{ background: product.color || '#F0D9D0' }}
                      >
                        {product.badge && (
                          <span className="absolute top-4 right-4 bg-forest text-cream text-xs px-3 py-1 rounded-full z-10" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                            {product.badge}
                          </span>
                        )}
                        {product.image_url ? (
                          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
                        ) : (
                          <div className="text-forest/20 text-sm text-center" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                            <ShoppingBag size={32} className="mx-auto mb-2 opacity-30" />
                          </div>
                        )}
                      </div>

                      {/* Card body */}
                      <div className="p-6">
                        <p className="text-rose-gold text-xs tracking-widest uppercase mb-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                          {product.range || product.category}
                        </p>
                        <h3 className="font-serif text-forest text-xl mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>{product.name}</h3>
                        <p className="text-forest/50 text-sm leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}>{product.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-forest text-xl" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 500 }}>
                            {formatPrice(product.price)}
                          </span>
                          <button
                            onClick={() => addToCart(product)}
                            disabled={adding === product.id}
                            className={`px-5 py-2 rounded-full text-xs inline-flex items-center gap-1.5 transition-all duration-300 ${
                              added === product.id
                                ? 'bg-emerald-600 text-white'
                                : 'bg-forest text-cream hover:bg-forest/80'
                            } disabled:opacity-60`}
                            style={{ fontFamily: 'DM Sans, sans-serif' }}
                          >
                            {adding === product.id ? (
                              <Loader2 size={11} className="animate-spin" />
                            ) : added === product.id ? (
                              <><Check size={11} /> Added</>
                            ) : (
                              <>Add to Basket <ArrowRight size={11} /></>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </RevealSection>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Amatus brand story */}
      <section className="py-24 bg-cream-dark">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <RevealSection>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="rounded-3xl overflow-hidden" style={{ height: '400px', background: '#E8E0D0' }}>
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
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 border border-forest text-forest px-7 py-3.5 rounded-full text-sm hover:bg-forest hover:text-cream transition-all duration-300"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Shop Amatus <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      <Footer />
    </main>
  )
}
