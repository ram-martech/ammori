import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, MessageCircle, ShieldCheck, Info } from 'lucide-react'
import ProductImage from '../components/ProductImage'
import PaymentInfo from '../components/PaymentInfo'
import FoodMark from '../components/FoodMark'
import { useCart } from '../context/CartContext'
import { useLanguage } from '../context/LanguageContext'
import { formatPrice } from '../lib/format'
import { buildOrderMessage, buildWhatsAppLink, isValidIndianMobile, normaliseWhatsAppNumber, orderTotal } from '../lib/whatsapp'
import site from '../config/site.json'

const EMPTY = { name: '', mobile: '', address: '', instructions: '' }

export default function Cart() {
  const { lines, setQty, remove } = useCart()
  const { t } = useLanguage()
  // Customer details live only in this component's memory; they are never saved.
  const [form, setForm] = useState(EMPTY)
  const [touched, setTouched] = useState(false)
  const hasNumber = Boolean(normaliseWhatsAppNumber(site.whatsappNumber))
  const available = lines.filter((l) => l.product.available)
  const unavailable = lines.filter((l) => !l.product.available)

  const errors = {
    name: form.name.trim().length < 2 ? 'Please enter your name.' : '',
    mobile: !isValidIndianMobile(form.mobile) ? 'Please enter a 10-digit mobile number.' : '',
    address: form.address.trim().length < 10 ? 'Please enter your full delivery address with pincode.' : '',
  }
  const valid = !errors.name && !errors.mobile && !errors.address

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setTouched(true)
    if (!valid || !hasNumber || available.length === 0) return
    const message = buildOrderMessage({ brandName: site.brandName, lines: available, customer: form, payment: site.payment, deliveryTime: site.deliveryTime })
    window.open(buildWhatsAppLink(site.whatsappNumber, message), '_blank', 'noopener')
  }

  if (lines.length === 0) {
    return (
      <section className="container-page py-20 text-center">
        <h1 className="text-4xl">{t('cart.title')}</h1>
        <p className="mt-4 text-maroon/75">{t('cart.empty')}</p>
        <Link to="/shop" className="btn-primary mt-8">{t('cta.shop')}</Link>
      </section>
    )
  }

  const err = (k) => (touched && errors[k] ? <p className="mt-1 text-xs font-semibold text-chilli" role="alert">{errors[k]}</p> : null)

  return (
    <section className="container-page py-10 sm:py-14">
      <h1 className="text-4xl sm:text-5xl">{t('cart.title')}</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <ul className="space-y-3" aria-label="Order items">
            {lines.map((l) => (
              <li key={`${l.id}-${l.size}`} className="card flex gap-4 p-3 sm:p-4" data-testid="cart-line">
                <Link to={`/product/${l.id}`} className="grid w-20 shrink-0 place-items-center rounded-xl bg-cream-deep/60 p-1 sm:w-24">
                  <ProductImage product={l.product} size={l.size} className="h-24 w-auto" photoClassName="h-24 w-full rounded-lg" showLabel={false} />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="flex items-center gap-1.5 font-serif font-bold"><FoodMark category={l.category} size={14} /> {l.name}</p>
                      <p className="text-sm text-maroon/70">{l.size} · {formatPrice(l.price)} each</p>
                      {!l.product.available && <p className="mt-1 text-xs font-semibold text-chilli">{t('product.soldOut')}. It won't be included in your order.</p>}
                    </div>
                    <button onClick={() => remove(l.id, l.size)} className="rounded-full p-2 text-maroon/60 hover:bg-cream-deep hover:text-chilli" aria-label={`${t('cart.remove')} ${l.name} ${l.size}`}><Trash2 size={18} /></button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex items-center rounded-full border border-maroon/20">
                      <button className="p-2" onClick={() => setQty(l.id, l.size, l.qty - 1)} aria-label={`Decrease ${l.name} ${l.size}`}><Minus size={14} /></button>
                      <span className="w-7 text-center text-sm font-semibold">{l.qty}</span>
                      <button className="p-2" onClick={() => setQty(l.id, l.size, l.qty + 1)} aria-label={`Increase ${l.name} ${l.size}`}><Plus size={14} /></button>
                    </div>
                    <p className="font-bold text-chilli">{formatPrice(l.price * l.qty)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="card mt-4 p-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{t('cart.subtotal')}</span>
              <span className="text-2xl font-bold text-chilli" data-testid="cart-total">{formatPrice(orderTotal(available))}</span>
            </div>
            <p className="mt-1 text-xs text-maroon/60">{t('cart.excl')} {site.deliveryNote}</p>
            {unavailable.length > 0 && <p className="mt-2 text-xs text-maroon/70">Items not available right now are not counted.</p>}
          </div>
        </div>

        <div className="space-y-5">
          <form onSubmit={submit} noValidate className="card space-y-4 p-5 sm:p-6" aria-labelledby="details-h">
            <h2 id="details-h" className="font-serif text-xl font-bold text-maroon">{t('cart.details')}</h2>
            <div>
              <label htmlFor="name" className="text-sm font-semibold">{t('cart.name')}</label>
              <input id="name" className="field mt-1" value={form.name} onChange={set('name')} autoComplete="name" maxLength={80} />
              {err('name')}
            </div>
            <div>
              <label htmlFor="mobile" className="text-sm font-semibold">{t('cart.mobile')}</label>
              <input id="mobile" className="field mt-1" value={form.mobile} onChange={set('mobile')} inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" maxLength={16} />
              {err('mobile')}
            </div>
            <div>
              <label htmlFor="address" className="text-sm font-semibold">{t('cart.address')}</label>
              <textarea id="address" className="field mt-1 min-h-[6rem]" value={form.address} onChange={set('address')} autoComplete="street-address" placeholder="House, street, area, city, pincode" maxLength={400} />
              {err('address')}
            </div>
            <div>
              <label htmlFor="instructions" className="text-sm font-semibold">{t('cart.instructions')}</label>
              <textarea id="instructions" className="field mt-1" value={form.instructions} onChange={set('instructions')} placeholder="E.g. less spicy, gift wrap, preferred delivery day" maxLength={300} />
            </div>
            {!hasNumber && (
              <p className="flex gap-2 rounded-xl bg-turmeric/25 p-3 text-sm" role="status"><Info size={16} className="mt-0.5 shrink-0" /> {t('cart.noNumber')}</p>
            )}
            <button type="submit" className="btn-whatsapp w-full py-4 text-base" disabled={!hasNumber || available.length === 0}>
              <MessageCircle size={20} /> {t('cart.send')}
            </button>
            <p className="flex gap-2 text-xs text-maroon/65"><ShieldCheck size={14} className="mt-0.5 shrink-0" /> {t('cart.privacy')}</p>
          </form>

          <div className="card p-5 text-sm">
            <h2 className="font-serif text-base font-bold text-maroon">{t('cart.howItWorks')}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-maroon/80">
              <li>{t('cart.how1')}</li>
              <li>{t('cart.how2')}</li>
              <li>{t('cart.how3')}</li>
              <li>{t('cart.how4')}</li>
              <li>{t('cart.how5')}</li>
            </ol>
          </div>
          <PaymentInfo />
        </div>
      </div>
    </section>
  )
}
