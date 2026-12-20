import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import FoodMark from '../components/FoodMark'
import { products } from '../lib/catalog'
import { useLanguage } from '../context/LanguageContext'

export default function Shop() {
  const { t } = useLanguage()
  const [params, setParams] = useSearchParams()
  const type = ['veg', 'nonveg'].includes(params.get('type')) ? params.get('type') : 'all'
  const availableOnly = params.get('available') === '1'

  const update = (next) => {
    const p = new URLSearchParams(params)
    Object.entries(next).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)))
    setParams(p, { replace: true })
  }

  const list = products.filter((p) => (type === 'all' || p.category === type) && (!availableOnly || p.available))
  const tabs = [['all', t('filter.all')], ['veg', t('filter.veg')], ['nonveg', t('filter.nonveg')]]

  return (
    <section className="container-page py-10 sm:py-14">
      <h1 className="text-4xl sm:text-5xl">{t('shop.title')}</h1>
      <p className="mt-3 max-w-2xl text-maroon/80">{t('shop.body')}</p>

      <div className="sticky top-16 z-20 -mx-4 mt-8 flex flex-wrap items-center gap-2 bg-cream/95 px-4 py-3 backdrop-blur sm:top-20 sm:mx-0 sm:px-0">
        <div role="tablist" aria-label="Category" className="flex gap-1 rounded-full bg-cream-deep p-1">
          {tabs.map(([key, label]) => (
            <button key={key} role="tab" aria-selected={type === key} onClick={() => update({ type: key === 'all' ? '' : key })}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold ${type === key ? 'bg-chilli text-cream' : 'text-maroon hover:text-chilli'}`}>
              {key !== 'all' && <FoodMark category={key} size={14} />} {label}
            </button>
          ))}
        </div>
        <label className="ml-auto inline-flex cursor-pointer items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={availableOnly} onChange={(e) => update({ available: e.target.checked ? '1' : '' })} className="h-4 w-4 accent-chilli" />
          {t('filter.availableOnly')}
        </label>
      </div>

      {list.length === 0 ? (
        <p className="mt-10 text-maroon/70">{t('shop.empty')}</p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </section>
  )
}
