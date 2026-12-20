import Jar from './Jar'

// Shows the first real photo if the product has one (put files in public/images/products/),
// otherwise the illustrated jar.
export default function ProductImage({ product, size = '250g', className = '' }) {
  if (product.images && product.images.length > 0) {
    return <img src={product.images[0]} alt={product.name} className={`${className} object-cover`} loading="lazy" />
  }
  return <Jar product={product} size={size} className={className} />
}
