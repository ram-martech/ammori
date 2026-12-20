import { describe, expect, it } from 'vitest'
import { products } from '../lib/catalog'
import { LANGUAGES } from '../i18n'
import en from '../i18n/en.json'
import site from '../config/site.json'

describe('catalogue data', () => {
  it('has the 12 launch products with unique ids', () => {
    expect(products).toHaveLength(12)
    expect(new Set(products.map((p) => p.id)).size).toBe(12)
  })
  it.each(products.map((p) => [p.id, p]))('%s has every configurable field', (_id, p) => {
    expect(['veg', 'nonveg']).toContain(p.category)
    for (const k of ['name', 'description', 'shortDescription', 'region', 'storage', 'accent', 'fill']) expect(typeof p[k]).toBe('string')
    expect(Array.isArray(p.ingredients) && p.ingredients.length).toBeTruthy()
    expect(Array.isArray(p.images)).toBe(true)
    expect(p.spiceLevel).toBeGreaterThanOrEqual(1)
    expect(p.spiceLevel).toBeLessThanOrEqual(5)
    expect(typeof p.available).toBe('boolean')
    expect(p.madeToOrder).toBe(p.category === 'nonveg')
    expect(p.sizes.map((s) => s.label)).toEqual(['250g', '500g'])
    p.sizes.forEach((s) => expect(s.price).toBeGreaterThan(0))
    expect(Array.isArray(p.placeholder)).toBe(true)
  })
  it('every photo that is not our own has a full credit', () => {
    products.filter((p) => p.images.length).forEach((p) => {
      if (p.imageCredit) for (const k of ['title', 'author', 'license', 'licenseUrl', 'source']) expect(p.imageCredit[k], `${p.id}.${k}`).toBeTruthy()
    })
  })
  it('never ships an invented shelf life or FSSAI number, and the WhatsApp number is well formed', () => {
    products.forEach((p) => expect(p.shelfLife).toBe(''))
    expect(site.whatsappNumber).toMatch(/^91[6-9]\d{9}$/)
    expect(JSON.stringify(products)).not.toMatch(/fssai/i)
  })
  it('translation files only use keys that exist in English', () => {
    LANGUAGES.forEach((l) => Object.keys(l.dict).filter((k) => !k.startsWith('_')).forEach((k) => expect(en, `${l.code}:${k}`).toHaveProperty(k)))
  })
})
