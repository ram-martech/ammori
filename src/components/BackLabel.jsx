import FoodMark from './FoodMark'
import { isPlaceholder } from '../lib/catalog'
import { formatPrice } from '../lib/format'

// Fields that must come from real, verified information. They are shown as
// highlighted blanks so a label can never be printed with invented details.
const Blank = ({ children }) => <span className="rounded bg-turmeric/40 px-1 font-semibold text-maroon">[{children}]</span>

export default function BackLabel({ product, size }) {
  const s = product.sizes.find((x) => x.label === size) || product.sizes[0]
  const veg = product.category === 'veg'
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl bg-cream-paper text-[11px] leading-snug text-maroon shadow-jar ring-1 ring-maroon/20">
      <div className={`${veg ? 'bg-leaf' : 'bg-maroon'} flex items-center justify-between px-4 py-2 text-cream`}>
        <span className="font-display text-base tracking-wider">AMMORI</span>
        <span className="flex items-center gap-1.5 rounded bg-cream px-1.5 py-0.5 text-[10px] font-semibold text-maroon"><FoodMark category={product.category} size={12} /> {veg ? 'VEG' : 'NON-VEG'}</span>
      </div>
      <div className="space-y-2 p-4">
        <p className="font-serif text-sm font-bold">{product.name}</p>
        <p><b>Ingredients:</b> {product.ingredients.join(', ')}. {isPlaceholder(product, 'ingredients') && <Blank>confirm recipe &amp; order by weight</Blank>}</p>
        <p><b>Allergen information:</b> Contains {product.allergens.join(', ')}. {isPlaceholder(product, 'allergens') && <Blank>confirm</Blank>}</p>
        <p><b>Nutritional information (per 100 g):</b> <Blank>from lab test, where required</Blank></p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1">
          <p><b>Net Qty:</b> {s.label}</p>
          <p><b>MRP:</b> {formatPrice(s.price)} <span className="text-maroon/60">(incl. of all taxes)</span> {isPlaceholder(product, 'prices') && <Blank>sample</Blank>}</p>
          <p><b>Batch No:</b> <Blank>batch</Blank></p>
          <p><b>Mfg. date:</b> <Blank>date</Blank></p>
          <p className="col-span-2"><b>Best before:</b> {product.shelfLife ? product.shelfLife : <Blank>only after validated shelf-life testing</Blank>}</p>
        </div>
        <p><b>Storage:</b> {product.storage}</p>
        <p><b>Manufactured &amp; packed by:</b> <Blank>registered name and full address</Blank></p>
        <div className="flex items-center gap-2 rounded border border-maroon/20 p-2">
          <span className="grid h-7 w-10 place-items-center rounded bg-white text-[8px] font-bold text-[#0a4a8a] ring-1 ring-maroon/20">logo</span>
          <span><b>Lic./Reg. No.:</b> <Blank>14-digit FSSAI number</Blank></span>
        </div>
        <p><b>Customer care:</b> <Blank>phone / email</Blank></p>
      </div>
    </div>
  )
}
