import Jar from './Jar'

// Shows the first photo if the product has one (files in public/images/products/),
// otherwise the illustrated jar. Photos that are not AMMORI's own carry a
// "Representative image" label and are credited on the Photo credits page.
export default function ProductImage({ product, size = '250g', className = '', photoClassName = '', showLabel = true }) {
  const photo = product.images && product.images[0]
  if (photo) {
    const rep = product.imageCredit && product.imageCredit.representative
    return (
      <span className={`relative block overflow-hidden ${photoClassName}`}>
        <img src={photo} alt={`${product.name}${rep ? ' (representative image)' : ''}`} className="h-full w-full object-cover" loading="lazy" />
        {rep && showLabel && <span className="absolute bottom-2 right-2 rounded-full bg-maroon/75 px-2 py-0.5 text-[10px] font-semibold text-cream">Representative image</span>}
      </span>
    )
  }
  return <Jar product={product} size={size} className={className} />
}

export const hasPhoto = (product) => Boolean(product.images && product.images[0])
