import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from '../lib/catalog'

// The cart keeps only product id, jar size and quantity in the browser.
// Customer details are never stored.
const CartContext = createContext(null)
const KEY = 'ammori-cart'

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(raw) ? raw.filter((i) => getProduct(i.id) && i.qty > 0) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(load)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* private mode */ }
  }, [items])

  const api = useMemo(() => {
    const add = (id, size, qty = 1) =>
      setItems((cur) => {
        const found = cur.find((i) => i.id === id && i.size === size)
        if (found) return cur.map((i) => (i === found ? { ...i, qty: Math.min(i.qty + qty, 20) } : i))
        return [...cur, { id, size, qty }]
      })
    const setQty = (id, size, qty) =>
      setItems((cur) =>
        qty <= 0 ? cur.filter((i) => !(i.id === id && i.size === size)) : cur.map((i) => (i.id === id && i.size === size ? { ...i, qty: Math.min(qty, 20) } : i)),
      )
    const remove = (id, size) => setItems((cur) => cur.filter((i) => !(i.id === id && i.size === size)))
    const clear = () => setItems([])

    // Resolve against the current catalogue so price changes apply immediately.
    const lines = items
      .map((i) => {
        const p = getProduct(i.id)
        const s = p && p.sizes.find((x) => x.label === i.size)
        return p && s ? { ...i, product: p, name: p.name, category: p.category, price: s.price } : null
      })
      .filter(Boolean)
    const count = lines.reduce((n, l) => n + l.qty, 0)
    return { items, lines, count, add, setQty, remove, clear }
  }, [items])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext)
