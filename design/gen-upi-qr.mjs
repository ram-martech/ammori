// Regenerates public/images/upi-qr.png from the UPI ID in src/config/site.json.
// Run: node design/gen-upi-qr.mjs
import fs from 'node:fs'
import QRCode from 'qrcode'
const site = JSON.parse(fs.readFileSync(new URL('../src/config/site.json', import.meta.url)))
const { upiId, payeeName } = site.payment
if (!upiId) throw new Error('payment.upiId is empty in site.json')
const uri = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName || site.brandName)}&cu=INR`
await QRCode.toFile(new URL('../public/images/upi-qr.png', import.meta.url).pathname, uri, { width: 480, margin: 2, color: { dark: '#612C2A', light: '#FFFFFF' } })
console.log('QR for', uri)
