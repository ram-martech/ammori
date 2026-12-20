import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Plus, Sprout } from 'lucide-react'
import FoodMark from './FoodMark'
import SpiceLevel from './SpiceLevel'
import ProductImage, { hasPhoto } from './ProductImage'
import { productName, isPlaceholder } from '../lib/catalog'
import { formatPrice } from '../lib/format'
import { useCart } from '../context/CartContext'
import { useLanguage } from '../context/LanguageContext'

export default function ProductCard({ product }) {
  const { lang, t } = useLanguage()
  const { add } = useCart()
  const [size, setSize] = useState(product.sizes[0].label)
  const [added, setAdded] = useState(false)
  const selected = product.sizes.find((s) => s.label === size)
  const regional = lang !== 'en' ? productName(product, lang) : null

  const onAdd = () => {
    add(product.id, size, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="card group flex flex-col overflow-hidden" data-testid={`product-${product.id}`}>
      <Link to={`/product/${product.id}`} className={`relative block bg-cream-deep/60 ${hasPhoto(product) ? '' : 'px-6 pt-6'}`}>
        <ProductImage product={product} size={size} photoClassName="h-[13.5rem] w-full" className="mx-auto h-48 w-auto transition-transform duration-300 group-hover:-translate-y-1" />
        {!product.available && <span className="absolute left-3 top-3 rounded-full bg-maroon px-2.5 py-1 text-[11px] font-semibold text-cream">{t('product.soldOut')}</span>}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start gap-2">
          <FoodMark category={product.category} className="mt-1 shrink-0" />
          <div>
            <h3 className="font-serif text-lg font-bold leading-tight text-maroon">
              <Link to={`/product/${product.id}`} className="hover:text-chilli">{product.name}</Link>
            </h3>
            {regional && regional !== product.name && <p className="text-sm text-maroon/70">{regional}</p>}
            <p className="text-xs uppercase tracking-wider text-leaf">{product.region}</p>
          </div>
        </div>
        <p className="text-sm text-maroon/80">{product.shortDescription}</p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SpiceLevel level={product.spiceLevel} />
          {product.madeToOrder && <span className="inline-flex items-center gap-1 text-xs font-semibold text-leaf"><Sprout size={13} /> {t('fresh.short')}</span>}
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div role="radiogroup" aria-label={t('product.size')} className="flex gap-1.5">
            {product.sizes.map((s) => (
              <button key={s.label} role="radio" aria-checked={size === s.label} onClick={() => setSize(s.label)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${size === s.label ? 'border-chilli bg-chilli text-cream' : 'border-maroon/20 text-maroon hover:border-chilli'}`}>
                {s.label}
              </button>
            ))}
          </div>
          <p className="text-right">
            <span className="block text-lg font-bold text-chilli">{formatPrice(selected.price)}</span>
            {isPlaceholder(product, 'prices') && <span className="block text-[10px] uppercase tracking-wide text-maroon/50">sample price</span>}
          </p>
        </div>
        <button className="btn-primary mt-2 w-full" onClick={onAdd} disabled={!product.available} aria-label={`${t('product.add')}: ${product.name} ${size}`}>
          {added ? <><Check size={16} /> {t('product.added')}</> : product.available ? <><Plus size={16} /> {t('product.add')}</> : t('product.soldOut')}
        </button>
      </div>
    </article>
  )
}
