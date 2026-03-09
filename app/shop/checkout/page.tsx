"use client"
import { useState, useEffect } from 'react'
import { ArrowLeft, Lock, CreditCard, Check, Minus, Plus, ShoppingBag } from 'lucide-react'

const DEMO_CARD = '4242424242424242'
const API_BASE  = process.env.NEXT_PUBLIC_API_URL || 'https://portal.rezvo.app/api'
const SLUG      = 'rejuvenate-skin-experts'

const formatPrice = (p: number) => `£${(p/100).toFixed(2)}`
const formatCard  = (v: string) => v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()
const formatExpiry= (v: string) => { const d=v.replace(/\D/g,'').slice(0,4); return d.length>2?d.slice(0,2)+' / '+d.slice(2):d }

interface CartItem { id:string; name:string; brand:string; price:number; qty:number; image?:string }

export default function CheckoutPage() {
  const [cart, setCart]         = useState<CartItem[]>([])
  const [step, setStep]         = useState<'details'|'payment'|'processing'|'done'>('details')
  const [name, setName]         = useState('')
  const [email, setEmail]       = useState('')
  const [address, setAddress]   = useState('')
  const [cardNum, setCardNum]   = useState('')
  const [expiry, setExpiry]     = useState('')
  const [cvv, setCvv]           = useState('')
  const [error, setError]       = useState('')
  const [orderNum, setOrderNum] = useState('')

  useEffect(() => {
    const stored = sessionStorage.getItem('rejuvenate_checkout_cart')
    if (stored) { try { setCart(JSON.parse(stored)) } catch {} }
  }, [])

  const total = cart.reduce((s,i) => s + i.price * i.qty, 0)

  const updateQty = (id: string, delta: number) => {
    setCart(prev => {
      const updated = prev
        .map(i => i.id===id ? {...i, qty: Math.max(0, i.qty+delta)} : i)
        .filter(i => i.qty > 0)
      sessionStorage.setItem('rejuvenate_checkout_cart', JSON.stringify(updated))
      return updated
    })
  }

  const handlePayment = async () => {
    setError('')
    const rawCard = cardNum.replace(/\s/g,'')
    if (rawCard !== DEMO_CARD) { setError('Card declined. Use demo card: 4242 4242 4242 4242'); return }
    if (expiry.replace(/\D/g,'').length < 4) { setError('Invalid expiry date.'); return }
    if (cvv.length < 3)    { setError('Invalid CVV.'); return }
    setStep('processing')
    try {
      await fetch(`${API_BASE}/shop/public/${SLUG}/checkout`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ customer:{name,email}, shipping:{address}, payment_method:'demo', fulfilment_method:'shipping' })
      })
    } catch {}
    await new Promise(r => setTimeout(r, 2800))
    const num = 'RJ-'+Math.floor(100000+Math.random()*900000)
    setOrderNum(num)
    sessionStorage.removeItem('rejuvenate_checkout_cart')
    sessionStorage.removeItem('rejuvenate_cart_id')
    setStep('done')
  }

  if (!cart.length && step==='details') return (
    <main className="min-h-screen bg-[#faf9f6] flex items-center justify-center px-6" style={{fontFamily:'DM Sans, sans-serif'}}>
      <div className="text-center">
        <div className="w-20 h-20 rounded-full bg-[#f0ede6] flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={32} className="text-[#2d5a3d]/40"/>
        </div>
        <h2 className="text-2xl text-[#2d5a3d] mb-2" style={{fontFamily:'Cormorant Garamond, serif',fontWeight:400}}>Your basket is empty</h2>
        <p className="text-[#2d5a3d]/50 text-sm mb-8">Add some products before checking out.</p>
        <a href="/ecomwebdemos/rejuvenate-website/shop/" className="inline-flex items-center gap-2 bg-[#2d5a3d] text-[#f9f3e8] px-6 py-3 rounded-full text-sm no-underline">
          <ArrowLeft size={14}/> Back to Shop
        </a>
      </div>
    </main>
  )

  if (step==='processing') return (
    <main className="min-h-screen bg-[#faf9f6] flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 rounded-full border-4 border-[#2d5a3d]/20 border-t-[#2d5a3d] animate-spin mx-auto mb-8"/>
        <p className="text-[#2d5a3d] text-2xl mb-2" style={{fontFamily:'Cormorant Garamond, serif',fontWeight:400}}>Processing payment...</p>
        <p className="text-[#2d5a3d]/50 text-sm" style={{fontFamily:'DM Sans, sans-serif'}}>Please wait, do not refresh.</p>
      </div>
    </main>
  )

  if (step==='done') return (
    <main className="min-h-screen bg-[#faf9f6] flex items-center justify-center px-6" style={{fontFamily:'DM Sans, sans-serif'}}>
      <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-sm border border-[#e8e2d9]">
        <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
          <Check size={28} className="text-emerald-600" strokeWidth={2.5}/>
        </div>
        <h2 className="text-3xl text-[#2d5a3d] mb-2" style={{fontFamily:'Cormorant Garamond, serif',fontWeight:400}}>Order Confirmed</h2>
        <p className="text-[#2d5a3d]/60 text-sm mb-1">Thank you, {name.split(' ')[0]}!</p>
        <p className="text-[#2d5a3d]/40 text-xs mb-6">Reference: <span className="font-medium text-[#2d5a3d]/60">{orderNum}</span></p>
        <div className="bg-[#f9f6f1] rounded-2xl p-5 mb-6 text-left space-y-2">
          {cart.map(i => (
            <div key={i.id} className="flex justify-between text-sm">
              <span className="text-[#2d5a3d]/70">{i.name} ×{i.qty}</span>
              <span className="text-[#2d5a3d] font-medium">{formatPrice(i.price*i.qty)}</span>
            </div>
          ))}
          <div className="border-t border-[#2d5a3d]/10 pt-3 flex justify-between">
            <span className="text-sm text-[#2d5a3d]">Total paid</span>
            <span className="text-[#2d5a3d] font-semibold" style={{fontFamily:'Cormorant Garamond, serif',fontSize:'1.1rem'}}>{formatPrice(total)}</span>
          </div>
        </div>
        <p className="text-[#2d5a3d]/50 text-xs mb-8">A confirmation has been sent to <strong className="text-[#2d5a3d]/70">{email}</strong>.</p>
        <a href="/ecomwebdemos/rejuvenate-website/shop/" className="block w-full py-3.5 rounded-full bg-[#2d5a3d] text-[#f9f3e8] text-sm text-center no-underline">Continue Shopping</a>
      </div>
    </main>
  )

  return (
    <main className="min-h-screen bg-[#faf9f6]" style={{fontFamily:'DM Sans, sans-serif'}}>
      {/* Header */}
      <div className="border-b border-[#e8e2d9] bg-[#faf9f6] sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/ecomwebdemos/rejuvenate-website/shop/" className="flex items-center gap-2 text-[#2d5a3d]/60 hover:text-[#2d5a3d] no-underline text-sm">
            <ArrowLeft size={16}/> Back to shop
          </a>
          <p style={{fontFamily:'Cormorant Garamond, serif',fontSize:'1.1rem',color:'#2d5a3d',fontWeight:400,margin:0}}>Rejuvenate Skin Experts</p>
          <div className="flex items-center gap-1.5 text-xs" style={{color:'rgba(45,90,61,0.4)'}}>
            <Lock size={11}/> Secure checkout
          </div>
        </div>
        {/* Steps */}
        <div className="max-w-5xl mx-auto px-6 pb-4 flex items-center gap-3">
          {(['details','payment'] as const).map((s,i) => (
            <div key={s} className="flex items-center gap-2">
              {i>0 && <div style={{height:1,width:32,background:step==='payment'?'#2d5a3d':'#e8e2d9'}}/>}
              <div className="flex items-center gap-1.5 text-xs font-medium" style={{color:step===s?'#2d5a3d':'rgba(45,90,61,0.35)'}}>
                <div style={{width:20,height:20,borderRadius:99,display:'flex',alignItems:'center',justifyContent:'center',fontSize:11,background:step===s?'#2d5a3d':(i===0&&step==='payment')?'#22c55e':'transparent',border:step===s||( i===0&&step==='payment')?'none':'1px solid #e8e2d9',color:step===s||( i===0&&step==='payment')?'#fff':'rgba(45,90,61,0.3)'}}>
                  {i===0&&step==='payment'?<Check size={10} strokeWidth={3}/>:i+1}
                </div>
                {s==='details'?'Your Details':'Payment'}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">

        {/* ── Form ── */}
        <div>
          {step==='details' && (
            <div className="space-y-6">
              <div>
                <h1 style={{fontFamily:'Cormorant Garamond, serif',fontWeight:400,fontSize:'2rem',color:'#2d5a3d',margin:'0 0 4px'}}>Your Details</h1>
                <p style={{fontSize:14,color:'rgba(45,90,61,0.5)',margin:0}}>Enter your contact and delivery information.</p>
              </div>
              <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 space-y-3">
                <p style={{fontSize:11,letterSpacing:'0.1em',textTransform:'uppercase',fontWeight:600,color:'#2d5a3d',margin:'0 0 4px'}}>Contact</p>
                <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name *"
                  className="w-full border border-[#e8e2d9] rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#2d5a3d] transition-colors bg-transparent" style={{color:'#2d5a3d'}}/>
                <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address *" type="email"
                  className="w-full border border-[#e8e2d9] rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#2d5a3d] transition-colors bg-transparent" style={{color:'#2d5a3d'}}/>
              </div>
              <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6 space-y-3">
                <p style={{fontSize:11,letterSpacing:'0.1em',textTransform:'uppercase',fontWeight:600,color:'#2d5a3d',margin:'0 0 4px'}}>Delivery Address</p>
                <input value={address} onChange={e=>setAddress(e.target.value)} placeholder="Full delivery address *"
                  className="w-full border border-[#e8e2d9] rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#2d5a3d] transition-colors bg-transparent" style={{color:'#2d5a3d'}}/>
              </div>
              {error && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm">{error}</div>}
              <button onClick={()=>{if(!name||!email||!address){setError('Please fill in all fields.');return}setError('');setStep('payment')}}
                className="w-full py-4 rounded-full text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                style={{background:'#2d5a3d',color:'#f9f3e8',border:'none',cursor:'pointer'}}>
                Continue to Payment <ArrowLeft size={14} style={{transform:'rotate(180deg)'}}/>
              </button>
            </div>
          )}

          {step==='payment' && (
            <div className="space-y-6">
              <div>
                <button onClick={()=>setStep('details')} className="flex items-center gap-2 text-sm mb-4 bg-transparent border-none cursor-pointer p-0" style={{color:'rgba(45,90,61,0.5)'}}>
                  <ArrowLeft size={14}/> Back to details
                </button>
                <h1 style={{fontFamily:'Cormorant Garamond, serif',fontWeight:400,fontSize:'2rem',color:'#2d5a3d',margin:'0 0 4px'}}>Payment</h1>
                <p style={{fontSize:14,color:'rgba(45,90,61,0.5)',margin:0}}>Demo mode — use card 4242 4242 4242 4242.</p>
              </div>
              <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6">
                <p style={{fontSize:11,letterSpacing:'0.1em',textTransform:'uppercase',fontWeight:600,color:'#2d5a3d',margin:'0 0 16px'}}>Card Details</p>
                <div className="border border-[#e8e2d9] rounded-2xl overflow-hidden">
                  <div className="px-4 py-3.5 border-b border-[#e8e2d9] flex items-center gap-3">
                    <CreditCard size={16} style={{color:'rgba(45,90,61,0.3)'}}/>
                    <input value={cardNum} onChange={e=>setCardNum(formatCard(e.target.value))} placeholder="Card number" maxLength={19}
                      className="flex-1 text-sm focus:outline-none bg-transparent" style={{color:'#2d5a3d',letterSpacing:'0.05em'}}/>
                    {cardNum.replace(/\s/g,'').length===16 && cardNum.replace(/\s/g,'')===DEMO_CARD && <Check size={14} className="text-emerald-500"/>}
                  </div>
                  <div className="flex">
                    <input value={expiry} onChange={e=>setExpiry(formatExpiry(e.target.value))} placeholder="MM / YY" maxLength={7}
                      className="flex-1 px-4 py-3.5 text-sm focus:outline-none bg-transparent border-r border-[#e8e2d9]" style={{color:'#2d5a3d'}}/>
                    <input value={cvv} onChange={e=>setCvv(e.target.value.replace(/\D/g,'').slice(0,3))} placeholder="CVV" maxLength={3}
                      className="w-24 px-4 py-3.5 text-sm focus:outline-none bg-transparent" style={{color:'#2d5a3d'}}/>
                  </div>
                </div>
                <p className="flex items-center gap-1 mt-3" style={{fontSize:11,color:'rgba(45,90,61,0.3)'}}>
                  <Lock size={10}/> Demo: 4242 4242 4242 4242 · Any expiry · Any CVV
                </p>
              </div>
              {error && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm">{error}</div>}
              <button onClick={handlePayment} className="w-full py-4 rounded-full text-sm font-medium flex items-center justify-center gap-2"
                style={{background:'#2d5a3d',color:'#f9f3e8',border:'none',cursor:'pointer'}}>
                <Lock size={13}/> Pay {formatPrice(total)}
              </button>
              <p className="text-center text-xs" style={{color:'rgba(45,90,61,0.3)'}}>Klarna &amp; Clearpay available at checkout</p>
            </div>
          )}
        </div>

        {/* ── Order summary ── */}
        <div style={{position:'sticky',top:'6rem',alignSelf:'start'}}>
          <div className="bg-white rounded-2xl border border-[#e8e2d9] p-6">
            <h3 style={{fontFamily:'Cormorant Garamond, serif',fontSize:'1.2rem',fontWeight:400,color:'#2d5a3d',margin:'0 0 20px'}}>Order Summary</h3>
            <div className="space-y-4 mb-6">
              {cart.map(item => (
                <div key={item.id} className="flex gap-3 items-start">
                  <div style={{width:64,height:64,borderRadius:12,background:'#f0ede6',flexShrink:0,overflow:'hidden'}}>
                    {item.image && <img src={item.image} alt={item.name} style={{width:'100%',height:'100%',objectFit:'cover'}}/>}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{fontSize:13,fontWeight:500,color:'#2d5a3d',margin:'0 0 2px',lineHeight:1.3}}>{item.name}</p>
                    <p style={{fontSize:11,color:'rgba(45,90,61,0.4)',margin:'0 0 8px'}}>{item.brand}</p>
                    {step==='details' && (
                      <div className="flex items-center gap-2">
                        <button onClick={()=>updateQty(item.id,-1)} style={{width:24,height:24,borderRadius:99,border:'1px solid #e8e2d9',background:'transparent',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',color:'rgba(45,90,61,0.5)'}}>
                          <Minus size={10}/>
                        </button>
                        <span style={{fontSize:13,color:'#2d5a3d',width:16,textAlign:'center'}}>{item.qty}</span>
                        <button onClick={()=>updateQty(item.id,1)} style={{width:24,height:24,borderRadius:99,border:'1px solid #e8e2d9',background:'transparent',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',color:'rgba(45,90,61,0.5)'}}>
                          <Plus size={10}/>
                        </button>
                      </div>
                    )}
                    {step==='payment' && <span style={{fontSize:11,color:'rgba(45,90,61,0.4)'}}>Qty: {item.qty}</span>}
                  </div>
                  <p style={{fontSize:13,fontWeight:500,color:'#2d5a3d',flexShrink:0}}>{formatPrice(item.price*item.qty)}</p>
                </div>
              ))}
            </div>
            <div style={{borderTop:'1px solid #e8e2d9',paddingTop:16}}>
              <div className="flex justify-between mb-2" style={{fontSize:13}}>
                <span style={{color:'rgba(45,90,61,0.5)'}}>Subtotal</span>
                <span style={{color:'#2d5a3d'}}>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between mb-3" style={{fontSize:13}}>
                <span style={{color:'rgba(45,90,61,0.5)'}}>Shipping</span>
                <span style={{color:'#22c55e',fontWeight:500}}>Free</span>
              </div>
              <div className="flex justify-between" style={{borderTop:'1px solid #e8e2d9',paddingTop:12}}>
                <span style={{fontSize:14,fontWeight:500,color:'#2d5a3d'}}>Total</span>
                <span style={{fontFamily:'Cormorant Garamond, serif',fontSize:'1.2rem',color:'#2d5a3d'}}>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}
