import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Sprout, Truck } from 'lucide-react'
import ProductImage from '../components/ProductImage'
import FoodMark from '../components/FoodMark'
import SpiceLevel from '../components/SpiceLevel'
import { getProduct, productName, isPlaceholder } from '../lib/catalog'
import { formatPrice } from '../lib/format'
import { useCart } from '../context/CartContext'
import { useLanguage } from '../context/LanguageContext'

const Sample = () => <span className="ml-2 rounded bg-turmeric/40 px-1.5 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-maroon">sample</span>

export default function ProductDetail() {
  const { id } = useParams()
  const product = getProduct(id)
  const { lang, t } = useLanguage()
  const { add } = useCart()
  const [size, setSize] = useState(product ? product.sizes[0].label : '')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <section className="container-page py-20 text-center">
        <p className="text-lg">{t('product.notFound')}</p>
        <Link to="/shop" className="btn-primary mt-6">{t('product.back')}</Link>
      </section>
    )
  }
  const selected = product.sizes.find((s) => s.label === size)
  const regional = productName(product, lang)

  return (
    <section className="container-page py-8 sm:py-12">
      <Link to="/shop" className="inline-flex items-center gap-1 text-sm font-semibold text-chilli hover:underline"><ArrowLeft size={16} /> {t('product.back')}</Link>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        {product.images.length > 0 ? (
          <figure>
            <ProductImage product={product} photoClassName="card aspect-[4/3] w-full" />
            {product.imageCredit && product.imageCredit.representative && (
              <figcaption className="mt-2 text-xs text-maroon/55">Representative image, not an AMMORI jar. Photo: {product.imageCredit.author}, {product.imageCredit.license} (<Link to="/credits" className="underline">credits</Link>).</figcaption>
            )}
          </figure>
        ) : (
          <div className="card grid place-items-center bg-cream-deep/60 p-8">
            <ProductImage product={product} size={size} className="h-80 w-auto sm:h-96" />
            <p className="mt-2 text-xs text-maroon/50">Illustration. Product photo coming soon.</p>
          </div>
        )}
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-leaf">
            <FoodMark category={product.category} /> {t(product.category)} · {product.region}
          </div>
          <h1 className="mt-3 text-4xl sm:text-5xl">{product.name}</h1>
          {regional !== product.name && <p className="mt-1 text-lg text-maroon/75">{regional}</p>}
          <div className="mt-3"><SpiceLevel level={product.spiceLevel} showLabel /></div>
          <p className="mt-5 text-maroon/85">{product.description}{isPlaceholder(product, 'description') && <Sample />}</p>

          <div className="mt-6">
            <p className="text-sm font-semibold">{t('product.size')}</p>
            <div role="radiogroup" aria-label={t('product.size')} className="mt-2 flex gap-2">
              {product.sizes.map((s) => (
                <button key={s.label} role="radio" aria-checked={size === s.label} onClick={() => setSize(s.label)}
                  className={`rounded-2xl border px-5 py-3 text-left ${size === s.label ? 'border-chilli bg-chilli/5 ring-2 ring-chilli' : 'border-maroon/20 hover:border-chilli'}`}>
                  <span className="block font-semibold">{s.label}</span>
                  <span className="block text-sm text-chilli">{formatPrice(s.price)}</span>
                </button>
              ))}
            </div>
            {isPlaceholder(product, 'prices') && <p className="mt-2 text-xs text-maroon/60">Prices shown are sample prices for this preview.</p>}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-maroon/20" aria-label={t('product.qty')}>
              <button className="p-3" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
              <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
              <button className="p-3" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity"><Plus size={16} /></button>
            </div>
            <button className="btn-primary flex-1 sm:flex-none" disabled={!product.available}
              onClick={() => { add(product.id, size, qty); setAdded(true); setTimeout(() => setAdded(false), 1600) }}>
              {added ? <><Check size={16} /> {t('product.added')}</> : product.available ? <><ShoppingBag size={16} /> {t('product.add')} · {formatPrice(selected.price * qty)}</> : t('product.soldOut')}
            </button>
            {added && <Link to="/cart" className="text-sm font-semibold text-chilli hover:underline">View order</Link>}
          </div>

          {product.madeToOrder ? (
            <p className="mt-6 flex gap-2 rounded-2xl bg-leaf/10 p-4 text-sm text-leaf"><Sprout size={18} className="mt-0.5 shrink-0" /> <span><b>{t('fresh.short')}.</b> {t('fresh.detail')}</span></p>
          ) : (
            <p className="mt-6 flex gap-2 text-sm text-maroon/75"><Truck size={18} className="shrink-0" /> {t('fresh.deliveryOnly')}</p>
          )}

          <dl className="mt-6 divide-y divide-maroon/10 rounded-2xl bg-cream-paper ring-1 ring-maroon/10">
            {[
              [t('product.ingredients'), product.ingredients.join(', '), 'ingredients'],
              [t('product.allergens'), product.allergens.length ? `Contains ${product.allergens.join(', ')}` : 'To be confirmed', 'allergens'],
              [t('product.storage'), product.storage, 'storage'],
              [t('product.shelfLife'), product.shelfLife || t('product.shelfLifeTbc'), null],
            ].map(([k, v, field]) => (
              <div key={k} className="grid gap-1 p-4 sm:grid-cols-[9rem_1fr]">
                <dt className="text-sm font-semibold text-maroon">{k}</dt>
                <dd className="text-sm text-maroon/80">{v}{field && isPlaceholder(product, field) && <Sample />}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
