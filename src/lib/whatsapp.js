import { formatPrice } from './format'

// Digits only, e.g. "919XXXXXXXXX". Returns '' when the number is missing or clearly invalid.
export function normaliseWhatsAppNumber(raw) {
  const digits = String(raw || '').replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 15 ? digits : ''
}

export function orderTotal(lines) {
  return lines.reduce((sum, l) => sum + l.price * l.qty, 0)
}

// lines: [{ name, category, size, qty, price }]
// customer: { name, mobile, address, instructions }
export function buildOrderMessage({ brandName, lines, customer, payment, deliveryTime }) {
  const items = lines
    .map((l, i) => {
      const type = l.category === 'nonveg' ? 'Non-veg' : 'Veg'
      return `${i + 1}. ${l.name} (${type}), ${l.size} x ${l.qty} @ ${formatPrice(l.price)} = ${formatPrice(l.price * l.qty)}`
    })
    .join('\n')

  const parts = [
    `Hello ${brandName}! I would like to place an order request.`,
    '',
    `Name: ${customer.name.trim()}`,
    `Mobile: ${customer.mobile.trim()}`,
    '',
    '*Order*',
    items,
    '',
    `Estimated total: ${formatPrice(orderTotal(lines))} (delivery charges extra)`,
    '',
    '*Delivery address*',
    customer.address.trim(),
  ]
  if (customer.instructions && customer.instructions.trim()) {
    parts.push('', '*Special instructions*', customer.instructions.trim())
  }
  if (lines.some((l) => l.product && l.product.madeToOrder)) parts.push('', 'I understand the non-veg pickles are made fresh for this order.')
  if (deliveryTime) parts.push(`Expected delivery: about ${deliveryTime} after confirmation.`)
  const pay = paymentLine(payment)
  if (pay) parts.push('', `Payment: I will pay by ${pay} after you confirm the order.`)
  parts.push('', 'Please confirm availability, delivery charges and the final amount. Thank you!')
  return parts.join('\n')
}

export function buildWhatsAppLink(number, message) {
  const n = normaliseWhatsAppNumber(number)
  if (!n) return ''
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`
}

// Indian mobile: 10 digits starting 6-9, optional +91 / 0 prefix.
export function isValidIndianMobile(value) {
  const d = String(value || '').replace(/\D/g, '')
  const local = d.length === 12 && d.startsWith('91') ? d.slice(2) : d.length === 11 && d.startsWith('0') ? d.slice(1) : d
  return /^[6-9]\d{9}$/.test(local)
}

// "UPI to 9344082616 (GPay, PhonePe or Paytm)" or '' when no UPI details are set.
export function paymentLine(payment) {
  if (!payment) return ''
  const target = [payment.upiId, payment.upiNumber].filter(Boolean).join(' / ')
  if (!target) return ''
  return `UPI to ${target}${payment.apps ? ` (${payment.apps})` : ''}`
}
