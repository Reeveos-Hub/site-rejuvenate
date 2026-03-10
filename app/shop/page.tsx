'use client'
import { useState, useEffect, useCallback } from 'react'
import { ShoppingCart, ShoppingBag, ArrowRight, Loader2, Check, X, CreditCard, Lock, ChevronLeft } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const API_BASE  = 'https://portal.rezvo.app/api'
const SLUG      = 'rejuvenate-skin-experts'
const DEMO_CARD = '4242424242424242'

const CARD_COLORS = ['#F0D9D0','#DDE8DD','#D9D0E8','#E8E0D0','#D0E0E8','#E8D9D0','#E0D9E8']

interface Product { id:string; name:string; description:string; price:number; category:string; range:string; image_url:string|null; badge:string|null; color:string; stock:number }
interface CartItem extends Product { qty:number }

const FALLBACK_PRODUCTS: Product[] = [
  { id:'fp1', name:'Amatus Gentle 3-Step Routine', description:'Cleanser, hydrating serum and moisturiser formulated for sensitive, reactive skin types.', price:189, category:'Amatus Skincare', range:'Amatus Skincare', image_url:'/ecomwebdemos/rejuvenate-website/images/products/amatus-gentle-routine.jpg', badge:'Bestseller', color:'#F0D9D0', stock:99 },
  { id:'fp2', name:'Amatus Complex 3-Step Routine', description:'Triple-action formula combining RF energy with nano-needling for deeper collagen remodelling.', price:188.95, category:'Amatus Skincare', range:'Amatus Skincare', image_url:'/ecomwebdemos/rejuvenate-website/images/products/amatus-complex-routine.png', badge:null, color:'#E8E0D0', stock:99 },
  { id:'fp3', name:'Amatus Complex Daily Set', description:'The daily set for maximum results — combines our AM brightening serum with PM repair complex.', price:210, category:'Amatus Skincare', range:'Amatus Skincare', image_url:'/ecomwebdemos/rejuvenate-website/images/products/amatus-complex-daily.png', badge:'New', color:'#DDE8DD', stock:99 },
  { id:'fp4', name:'Amatus Complex 1 Serum', description:'Single serum precision — high-potency Vitamin C derivative for targeted pigmentation correction.', price:95, category:'Amatus Skincare', range:'Amatus Skincare', image_url:'/ecomwebdemos/rejuvenate-website/images/products/amatus-complex-serum.png', badge:null, color:'#D9D0E8', stock:99 },
  { id:'fp5', name:'Amatus Complex Moisturiser', description:'Barrier-repairing moisturiser with ceramides, niacinamide and squalane. Fragrance-free.', price:85, category:'Amatus Skincare', range:'Amatus Skincare', image_url:'/ecomwebdemos/rejuvenate-website/images/products/amatus-complex-moisturiser.png', badge:null, color:'#E8D9D0', stock:99 },
  { id:'fp6', name:'Amatus Gentle 1 Cleanser', description:'Hydrating gel cleanser. Removes makeup and impurities without disrupting the skin barrier.', price:62, category:'Amatus Skincare', range:'Amatus Skincare', image_url:'/ecomwebdemos/rejuvenate-website/images/products/amatus-gentle-cleanser.png', badge:null, color:'#D0E0E8', stock:99 },
  { id:'fp7', name:'Dermalogica Daily Microfoliant', description:'Iconic enzyme powder exfoliant. Brightens, smooths and refines skin texture with daily use.', price:72, category:'Dermalogica', range:'Dermalogica', image_url:'/ecomwebdemos/rejuvenate-website/images/products/dermalogica-microfoliant.png', badge:'Clinic Fave', color:'#E0D9E8', stock:99 },
  { id:'fp8', name:'Dermalogica AGE Smart Serum', description:'Peptide-rich anti-ageing serum that targets fine lines, loss of firmness and uneven tone.', price:98, category:'Dermalogica', range:'Dermalogica', image_url:'/ecomwebdemos/rejuvenate-website/images/products/dermalogica-age-smart.png', badge:null, color:'#F0D9D0', stock:99 },
  { id:'fp9', name:'Dermalogica Skin Smoothing Cream', description:'Rich moisturiser for dry, dehydrated skin. Strengthens the moisture barrier over time.', price:65, category:'Dermalogica', range:'Dermalogica', image_url:'/ecomwebdemos/rejuvenate-website/images/products/dermalogica-smoothing-cream.png', badge:null, color:'#DDE8DD', stock:99 },
]

function formatPrice(p:number){ return '£'+p.toFixed(2) }

function getCartId(){
  let id = sessionStorage.getItem('rejuvenate_cart_id')
  if(!id){ id='cart_'+Math.random().toString(36).slice(2); sessionStorage.setItem('rejuvenate_cart_id',id) }
  return id
}

function formatCard(val:string){
  return val.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()
}
function formatExpiry(val:string){
  const d = val.replace(/\D/g,'').slice(0,4)
  return d.length>2 ? d.slice(0,2)+'/'+d.slice(2) : d
}

// ── Cart Drawer ──────────────────────────────────────────────────────────────
function CartDrawer({ cart, onClose, onUpdate, onCheckout, checking }: {
  cart: CartItem[]
  onClose: ()=>void
  onUpdate: (id:string,qty:number)=>void
  onCheckout: ()=>void
  checking: boolean
}){
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0)
  return (
    <div className="fixed inset-0 z-50 flex" onClick={onClose}>
      <div className="flex-1 bg-black/40 backdrop-blur-sm" />
      <div
        className="w-full max-w-sm bg-white h-full flex flex-col shadow-2xl"
        onClick={e=>e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="font-serif text-forest text-xl" style={{fontFamily:'Cormorant Garamond, serif',fontWeight:500}}>Your Basket</h2>
          <button onClick={onClose} className="text-forest/40 hover:text-forest transition-colors"><X size={20}/></button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {cart.map(item=>(
            <div key={item.id} className="flex gap-4 items-start">
              <div className="w-14 h-14 rounded-xl flex-shrink-0" style={{background:item.color}}/>
              <div className="flex-1 min-w-0">
                <p className="text-forest text-sm font-medium leading-tight" style={{fontFamily:'DM Sans, sans-serif'}}>{item.name}</p>
                <p className="text-forest/50 text-xs mt-0.5" style={{fontFamily:'DM Sans, sans-serif'}}>{item.range}</p>
                <p className="text-forest font-serif mt-1" style={{fontFamily:'Cormorant Garamond, serif'}}>{formatPrice(item.price)}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={()=>onUpdate(item.id,item.qty-1)} className="w-7 h-7 rounded-full border border-forest/20 flex items-center justify-center text-forest/60 hover:border-forest hover:text-forest transition-colors text-sm">−</button>
                <span className="w-4 text-center text-forest text-sm" style={{fontFamily:'DM Sans, sans-serif'}}>{item.qty}</span>
                <button onClick={()=>onUpdate(item.id,item.qty+1)} className="w-7 h-7 rounded-full border border-forest/20 flex items-center justify-center text-forest/60 hover:border-forest hover:text-forest transition-colors text-sm">+</button>
              </div>
            </div>
          ))}
        </div>
        {cart.length>0 && (
          <div className="px-6 py-5 border-t border-gray-100 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-forest/60 text-sm" style={{fontFamily:'DM Sans, sans-serif',fontWeight:300}}>Subtotal</span>
              <span className="font-serif text-forest text-xl" style={{fontFamily:'Cormorant Garamond, serif',fontWeight:500}}>{formatPrice(total)}</span>
            </div>
            <button onClick={onCheckout} disabled={checking}
              className="w-full bg-forest text-cream py-4 rounded-full text-sm tracking-wide hover:bg-forest/90 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
              style={{fontFamily:'DM Sans, sans-serif'}}>
              {checking ? <><Loader2 size={15} className="animate-spin"/> Processing...</> : <>Checkout — {formatPrice(total)} <ArrowRight size={14}/></>}
            </button>
            <p className="text-center text-forest/40 text-xs" style={{fontFamily:'DM Sans, sans-serif',fontWeight:300}}>
              Secure checkout · SSL encrypted
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Checkout Modal — two-step: (1) order + details  (2) payment ───────────────
function CheckoutModal({ cart: initialCart, onClose, onSuccess }: {
  cart: CartItem[]
  onClose: ()=>void
  onSuccess: (orderNum:string)=>void
}){
  const [localCart, setLocalCart] = useState<CartItem[]>(initialCart)
  const total = localCart.reduce((s,i)=>s+i.price*i.qty,0)

  // steps: 'bag' → 'payment' → 'processing' → 'done'
  const [step, setStep] = useState<'bag'|'payment'|'processing'|'done'>('bag')

  // Step 1 fields
  const [name,setName]       = useState('')
  const [email,setEmail]     = useState('')
  const [address,setAddress] = useState('')

  // Step 2 fields
  const [cardNum,setCardNum] = useState('')
  const [expiry,setExpiry]   = useState('')
  const [cvv,setCvv]         = useState('')

  const [error,setError]     = useState('')
  const [orderNum,setOrderNum] = useState('')

  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) setLocalCart(p => p.filter(i => i.id !== id))
    else setLocalCart(p => p.map(i => i.id === id ? { ...i, qty } : i))
  }

  const canContinue = name.trim() && email.trim() && address.trim()

  const handlePay = async () => {
    setError('')
    if(!cardNum||!expiry||!cvv){ setError('Please fill in your card details.'); return }
    const rawCard = cardNum.replace(/\s/g,'')
    if(rawCard !== DEMO_CARD){ setError('Card declined. Use the demo card shown below.'); return }
    if(expiry.length < 5){ setError('Invalid expiry date.'); return }
    if(cvv.length < 3){ setError('Invalid CVV.'); return }
    setStep('processing')
    try {
      const cartId = getCartId()
      await fetch(`${API_BASE}/shop/public/${SLUG}/checkout`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ cart_id: cartId, customer: { name, email }, shipping: { address }, payment_method: 'demo', fulfilment_method: 'shipping' })
      })
    } catch { /* backend optional for demo */ }
    await new Promise(r=>setTimeout(r,2800))
    const num = 'RJ-'+Math.floor(100000+Math.random()*900000)
    setOrderNum(num)
    setStep('done')
    onSuccess(num)
  }

  const headerLabel = step === 'bag' ? 'Your Basket' : step === 'payment' ? 'Payment' : step === 'processing' ? 'Processing...' : 'Order Confirmed'

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white w-full sm:rounded-3xl sm:max-w-lg shadow-2xl overflow-hidden flex flex-col"
        style={{maxHeight:'92vh'}}
        onClick={e=>e.stopPropagation()}
      >

        {/* ── PROCESSING ── */}
        {step==='processing' && (
          <div className="p-16 flex flex-col items-center justify-center flex-1">
            <div className="w-14 h-14 rounded-full border-4 border-forest/20 border-t-forest animate-spin mb-6"/>
            <p className="text-forest font-serif text-2xl mb-2" style={{fontFamily:'Cormorant Garamond, serif'}}>Processing payment...</p>
            <p className="text-forest/50 text-sm" style={{fontFamily:'DM Sans, sans-serif'}}>Please wait, do not refresh.</p>
          </div>
        )}

        {/* ── DONE ── */}
        {step==='done' && (
          <div className="p-10 flex flex-col items-center text-center flex-1">
            <div className="w-16 h-16 rounded-full bg-[#2d5a3d]/10 flex items-center justify-center mb-5">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2d5a3d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h2 className="font-serif text-forest text-2xl mb-2" style={{fontFamily:'Cormorant Garamond, serif',fontWeight:500}}>Order Confirmed</h2>
            <p className="text-forest/60 text-sm mb-1" style={{fontFamily:'DM Sans, sans-serif'}}>Thank you, {name.split(' ')[0]}!</p>
            <p className="text-forest/40 text-xs mb-5" style={{fontFamily:'DM Sans, sans-serif'}}>Ref: <span className="font-semibold text-forest/60">{orderNum}</span></p>
            <div className="bg-[#f9f6f1] rounded-2xl p-4 w-full mb-6 text-left space-y-2">
              {localCart.map(i=>(
                <div key={i.id} className="flex justify-between text-sm">
                  <span className="text-forest/70" style={{fontFamily:'DM Sans, sans-serif'}}>{i.name} ×{i.qty}</span>
                  <span className="text-forest font-medium" style={{fontFamily:'DM Sans, sans-serif'}}>{formatPrice(i.price*i.qty)}</span>
                </div>
              ))}
              <div className="border-t border-forest/10 pt-2 flex justify-between">
                <span className="text-forest text-sm font-semibold" style={{fontFamily:'DM Sans, sans-serif'}}>Total paid</span>
                <span className="text-forest font-semibold" style={{fontFamily:'Cormorant Garamond, serif',fontSize:'1.1rem'}}>{formatPrice(total)}</span>
              </div>
            </div>
            <p className="text-forest/40 text-xs mb-6" style={{fontFamily:'DM Sans, sans-serif'}}>Confirmation sent to {email}</p>
            <button onClick={onClose} className="w-full py-3.5 rounded-full text-white text-sm tracking-wide" style={{background:'#2d5a3d',fontFamily:'DM Sans, sans-serif'}}>
              Continue Shopping
            </button>
          </div>
        )}

        {/* ── STEP 1: BAG + DETAILS ── */}
        {step==='bag' && (
          <>
            <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-forest/10 flex-shrink-0">
              <h2 className="font-serif text-forest text-xl" style={{fontFamily:'Cormorant Garamond, serif',fontWeight:500}}>Your Basket</h2>
              <button onClick={onClose} className="text-forest/30 hover:text-forest transition-colors"><X size={20}/></button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

              {/* Cart items — editable qty */}
              <div className="space-y-3">
                {localCart.length === 0 && (
                  <p className="text-center text-forest/40 py-8 text-sm" style={{fontFamily:'DM Sans, sans-serif'}}>Your basket is empty</p>
                )}
                {localCart.map(item=>(
                  <div key={item.id} className="flex items-center gap-4 bg-[#f9f6f1] rounded-2xl px-4 py-3">
                    <div className="w-12 h-12 rounded-xl flex-shrink-0" style={{background:item.color}}/>
                    <div className="flex-1 min-w-0">
                      <p className="text-forest text-sm font-medium leading-tight truncate" style={{fontFamily:'DM Sans, sans-serif'}}>{item.name}</p>
                      <p className="text-forest/50 text-xs mt-0.5" style={{fontFamily:'DM Sans, sans-serif'}}>{item.range}</p>
                      <p className="text-forest font-medium text-sm mt-1" style={{fontFamily:'Cormorant Garamond, serif'}}>{formatPrice(item.price)}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button onClick={()=>updateQty(item.id,item.qty-1)} className="w-7 h-7 rounded-full border border-forest/20 flex items-center justify-center text-forest/60 hover:border-forest hover:text-forest transition-colors text-sm">−</button>
                      <span className="w-5 text-center text-forest text-sm font-medium" style={{fontFamily:'DM Sans, sans-serif'}}>{item.qty}</span>
                      <button onClick={()=>updateQty(item.id,item.qty+1)} className="w-7 h-7 rounded-full border border-forest/20 flex items-center justify-center text-forest/60 hover:border-forest hover:text-forest transition-colors text-sm">+</button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order total */}
              {localCart.length > 0 && (
                <div className="flex justify-between items-center py-2 border-t border-forest/10">
                  <span className="text-forest/60 text-sm" style={{fontFamily:'DM Sans, sans-serif'}}>Subtotal</span>
                  <span className="text-forest font-semibold" style={{fontFamily:'Cormorant Garamond, serif',fontSize:'1.2rem'}}>{formatPrice(total)}</span>
                </div>
              )}

              {/* Your details */}
              {localCart.length > 0 && (
                <div>
                  <p className="text-forest text-xs tracking-widest uppercase mb-3" style={{fontFamily:'DM Sans, sans-serif'}}>Your Details</p>
                  <div className="space-y-3">
                    <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name *"
                      className="w-full border border-forest/20 rounded-xl px-4 py-3 text-sm text-forest placeholder:text-forest/30 focus:outline-none focus:border-forest transition-colors"
                      style={{fontFamily:'DM Sans, sans-serif'}}/>
                    <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address *" type="email"
                      className="w-full border border-forest/20 rounded-xl px-4 py-3 text-sm text-forest placeholder:text-forest/30 focus:outline-none focus:border-forest transition-colors"
                      style={{fontFamily:'DM Sans, sans-serif'}}/>
                    <input value={address} onChange={e=>setAddress(e.target.value)} placeholder="Delivery address *"
                      className="w-full border border-forest/20 rounded-xl px-4 py-3 text-sm text-forest placeholder:text-forest/30 focus:outline-none focus:border-forest transition-colors"
                      style={{fontFamily:'DM Sans, sans-serif'}}/>
                  </div>
                </div>
              )}
            </div>

            {localCart.length > 0 && (
              <div className="px-6 pb-6 pt-4 border-t border-forest/10 flex-shrink-0 space-y-2">
                <button
                  onClick={() => { if(canContinue) setStep('payment') }}
                  disabled={!canContinue}
                  className="w-full py-4 rounded-full text-sm tracking-wide flex items-center justify-center gap-2 transition-all"
                  style={{background: canContinue ? '#2d5a3d' : '#d1d5db', color: canContinue ? '#fff' : '#9ca3af', fontFamily:'DM Sans, sans-serif', cursor: canContinue ? 'pointer' : 'not-allowed'}}>
                  Continue to Payment <ArrowRight size={14}/>
                </button>
                {!canContinue && <p className="text-center text-forest/40 text-xs" style={{fontFamily:'DM Sans, sans-serif'}}>Fill in your details above to continue</p>}
              </div>
            )}
          </>
        )}

        {/* ── STEP 2: PAYMENT ── */}
        {step==='payment' && (
          <>
            <div className="px-6 pt-6 pb-4 flex items-center gap-3 border-b border-forest/10 flex-shrink-0">
              <button onClick={()=>setStep('bag')} className="text-forest/40 hover:text-forest transition-colors">
                <ChevronLeft size={20}/>
              </button>
              <h2 className="font-serif text-forest text-xl flex-1" style={{fontFamily:'Cormorant Garamond, serif',fontWeight:500}}>Payment</h2>
              <button onClick={onClose} className="text-forest/30 hover:text-forest transition-colors"><X size={20}/></button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

              {/* Order summary (read-only) */}
              <div className="bg-[#f9f6f1] rounded-2xl p-4 space-y-1.5">
                <p className="text-forest text-xs tracking-widest uppercase mb-3" style={{fontFamily:'DM Sans, sans-serif'}}>Order Summary</p>
                {localCart.map(i=>(
                  <div key={i.id} className="flex justify-between text-sm">
                    <span className="text-forest/70" style={{fontFamily:'DM Sans, sans-serif'}}>{i.name} ×{i.qty}</span>
                    <span className="text-forest font-medium" style={{fontFamily:'DM Sans, sans-serif'}}>{formatPrice(i.price*i.qty)}</span>
                  </div>
                ))}
                <div className="border-t border-forest/10 pt-2 flex justify-between">
                  <span className="text-forest text-sm font-semibold" style={{fontFamily:'DM Sans, sans-serif'}}>Total</span>
                  <span className="text-forest font-semibold" style={{fontFamily:'Cormorant Garamond, serif',fontSize:'1.15rem'}}>{formatPrice(total)}</span>
                </div>
              </div>

              {/* Card input */}
              <div>
                <p className="text-forest text-xs tracking-widest uppercase mb-3" style={{fontFamily:'DM Sans, sans-serif'}}>Card Details</p>
                <div className="border border-forest/20 rounded-2xl overflow-hidden">
                  <div className="px-4 py-3.5 border-b border-forest/10 flex items-center gap-3">
                    <CreditCard size={16} className="text-forest/40 flex-shrink-0"/>
                    <input
                      value={cardNum}
                      onChange={e=>setCardNum(formatCard(e.target.value))}
                      placeholder="Card number"
                      className="flex-1 text-sm text-forest placeholder:text-forest/30 focus:outline-none bg-transparent"
                      style={{fontFamily:'DM Sans, sans-serif', letterSpacing:'0.08em'}}
                      maxLength={19}
                    />
                    {cardNum.replace(/\s/g,'').length===16 && cardNum.replace(/\s/g,'')===DEMO_CARD && (
                      <Check size={14} className="text-emerald-500 flex-shrink-0"/>
                    )}
                  </div>
                  <div className="flex">
                    <input
                      value={expiry}
                      onChange={e=>setExpiry(formatExpiry(e.target.value))}
                      placeholder="MM / YY"
                      className="flex-1 px-4 py-3.5 text-sm text-forest placeholder:text-forest/30 focus:outline-none bg-transparent border-r border-forest/10"
                      style={{fontFamily:'DM Sans, sans-serif'}}
                      maxLength={5}
                    />
                    <input
                      value={cvv}
                      onChange={e=>setCvv(e.target.value.replace(/\D/g,'').slice(0,3))}
                      placeholder="CVV"
                      className="w-24 px-4 py-3.5 text-sm text-forest placeholder:text-forest/30 focus:outline-none bg-transparent"
                      style={{fontFamily:'DM Sans, sans-serif'}}
                      maxLength={3}
                    />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1.5 bg-amber-50 border border-amber-200/60 rounded-xl px-3 py-2">
                  <Lock size={10} className="text-amber-600 flex-shrink-0"/>
                  <p className="text-amber-700 text-xs" style={{fontFamily:'DM Sans, sans-serif'}}>Demo card: <span className="font-semibold tracking-wider">4242 4242 4242 4242</span> · Any expiry · Any CVV</p>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm" style={{fontFamily:'DM Sans, sans-serif'}}>
                  {error}
                </div>
              )}
            </div>

            <div className="px-6 pb-6 pt-4 border-t border-forest/10 flex-shrink-0">
              <button onClick={handlePay}
                className="w-full py-4 rounded-full text-white text-sm tracking-wide flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                style={{background:'#2d5a3d',fontFamily:'DM Sans, sans-serif'}}>
                <Lock size={13}/> Pay {formatPrice(total)}
              </button>
            </div>
          </>
        )}

      </div>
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

  useEffect(() => {
    fetch(`${API_BASE}/shop/public/${SLUG}/products`)
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        const raw: Product[] = data?.products || data || []
        const normalised = raw
          .filter((p: any) => p.active !== false)
          .map((p: any, i: number) => ({
            id:          p._id || p.id || String(i),
            name:        p.name,
            description: p.description || '',
            price:       typeof p.price === 'number' ? p.price : parseFloat(p.price || '0'),
            category:    p.category || 'Other',
            range:       p.range || p.category || '',
            image_url:   p.image_url || FALLBACK_PRODUCTS.find(fp => fp.name.toLowerCase() === (p.name||'').toLowerCase())?.image_url || null,
            badge:       p.badge || null,
            color:       p.color || CARD_COLORS[i % CARD_COLORS.length],
            stock:       p.stock ?? 99,
          }))
        setProducts(normalised.length > 0 ? normalised : FALLBACK_PRODUCTS)
      })
      .catch(() => setProducts(FALLBACK_PRODUCTS))
      .finally(() => setLoading(false))
  }, [])

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))]
  const filtered = active === 'All' ? products : products.filter(p => p.category === active)

  const addToCart = useCallback(async (product: Product) => {
    setAdding(product.id)
    try {
      const cartId = getCartId()
      await fetch(`${API_BASE}/shop/public/${SLUG}/cart/${cartId}/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: product.id, quantity: 1 }),
      })
    } catch { }
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
    setAdding(null)
    setAdded(product.id)
    setTimeout(() => setAdded(null), 1800)
  }, [])

  const updateCart = useCallback((id: string, qty: number) => {
    if (qty <= 0) setCart(prev => prev.filter(i => i.id !== id))
    else setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
  }, [])

  const handleCheckout = useCallback(() => {
    sessionStorage.setItem('rejuvenate_checkout_cart', JSON.stringify(cart))
    setCartOpen(false)
    window.location.href = '/ecomwebdemos/rejuvenate-website/shop/checkout/'
  }, [cart])

  const handleOrderSuccess = useCallback((orderNum: string) => {
    setCart([])
    sessionStorage.removeItem('rejuvenate_cart_id')
  }, [])

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <main id="main-content" className="bg-cream">
      <Navigation />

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

      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdate={updateCart}
          onCheckout={handleCheckout}
          checking={checking}
        />
      )}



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

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 size={28} className="animate-spin text-forest/40" />
            </div>
          ) : (
            <>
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
                  <div>
                    <div className="group bg-cream rounded-3xl overflow-hidden border border-forest/8 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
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
                          <img src={product.image_url} alt={product.name} className="w-full h-full object-contain p-4" loading="lazy" />
                        ) : (
                          <div className="text-forest/20 text-sm text-center" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                            <ShoppingBag size={32} className="mx-auto mb-2 opacity-30" />
                          </div>
                        )}
                      </div>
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
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="py-24 bg-cream-dark">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div>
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
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
