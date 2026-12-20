import { describe, expect, it } from 'vitest'
import { buildOrderMessage, buildWhatsAppLink, isValidIndianMobile, normaliseWhatsAppNumber, orderTotal, paymentLine } from '../lib/whatsapp'

const lines = [
  { name: 'Andhra Avakaya', category: 'veg', size: '500g', qty: 2, price: 420 },
  { name: 'Chicken Pickle', category: 'nonveg', size: '250g', qty: 1, price: 380 },
]
const customer = { name: ' Lakshmi ', mobile: '98765 43210', address: '12 Temple St, Chennai 600001', instructions: '' }

describe('whatsapp order', () => {
  it('totals lines', () => expect(orderTotal(lines)).toBe(1220))
  it('builds a message with every required field', () => {
    const m = buildOrderMessage({ brandName: 'AMMORI', lines, customer })
    expect(m).toContain('Name: Lakshmi')
    expect(m).toContain('Mobile: 98765 43210')
    expect(m).toContain('1. Andhra Avakaya (Veg), 500g x 2 @ ₹420 = ₹840')
    expect(m).toContain('2. Chicken Pickle (Non-veg), 250g x 1 @ ₹380 = ₹380')
    expect(m).toContain('Estimated total: ₹1,220')
    expect(m).toContain('12 Temple St, Chennai 600001')
    expect(m).toContain('confirm availability, delivery charges and the final amount')
    expect(m).not.toContain('Payment:')
    expect(m).not.toContain('Special instructions')
  })
  it('includes special instructions when given', () => {
    const m = buildOrderMessage({ brandName: 'AMMORI', lines, customer: { ...customer, instructions: 'Less spicy' } })
    expect(m).toContain('*Special instructions*\nLess spicy')
  })
  it('refuses to build a link without a real number', () => {
    expect(buildWhatsAppLink('', 'hi')).toBe('')
    expect(buildWhatsAppLink('123', 'hi')).toBe('')
    expect(normaliseWhatsAppNumber('+91 90000 00000')).toBe('919000000000')
    expect(buildWhatsAppLink('+91 90000 00000', 'a b')).toBe('https://wa.me/919000000000?text=a%20b')
  })
  it('adds the UPI payment line when configured', () => {
    const payment = { upiNumber: '9344082616', upiId: '', apps: 'GPay, PhonePe or Paytm' }
    expect(paymentLine(payment)).toBe('UPI to 9344082616 (GPay, PhonePe or Paytm)')
    expect(paymentLine({ upiNumber: '', upiId: '' })).toBe('')
    const m = buildOrderMessage({ brandName: 'AMMORI', lines, customer, payment })
    expect(m).toContain('Payment: I will pay by UPI to 9344082616 (GPay, PhonePe or Paytm) after you confirm the order.')
  })
  it('mentions fresh preparation only when a made-to-order pickle is in the order', () => {
    const fresh = [{ ...lines[1], product: { madeToOrder: true } }]
    const veg = [{ ...lines[0], product: { madeToOrder: false } }]
    expect(buildOrderMessage({ brandName: 'AMMORI', lines: fresh, customer, deliveryTime: '1–2 days' })).toContain('non-veg pickles are made fresh for this order')
    const m = buildOrderMessage({ brandName: 'AMMORI', lines: veg, customer, deliveryTime: '1–2 days' })
    expect(m).not.toContain('made fresh')
    expect(m).toContain('Expected delivery: about 1–2 days after confirmation.')
  })
  it('validates Indian mobiles', () => {
    expect(isValidIndianMobile('9876543210')).toBe(true)
    expect(isValidIndianMobile('+91 98765 43210')).toBe(true)
    expect(isValidIndianMobile('09876543210')).toBe(true)
    expect(isValidIndianMobile('1234567890')).toBe(false)
    expect(isValidIndianMobile('98765')).toBe(false)
  })
})
