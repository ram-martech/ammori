import data from '../data/products.json'

// Single place the app reads products from. When a backend or admin
// dashboard arrives later, only this module needs to change.
export const products = data.products

export const getProduct = (id) => products.find((p) => p.id === id)

export const productName = (product, lang = 'en') =>
  (product.translations && product.translations[lang] && product.translations[lang].name) || product.name

export const isPlaceholder = (product, field) =>
  Array.isArray(product.placeholder) && product.placeholder.includes(field)

export const lowestPrice = (product) => Math.min(...product.sizes.map((s) => s.price))
