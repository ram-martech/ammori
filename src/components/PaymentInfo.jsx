import { IndianRupee } from 'lucide-react'
import site from '../config/site.json'
import { useLanguage } from '../context/LanguageContext'

// UPI details, shown after WhatsApp confirmation. No payment is taken on the website.
export default function PaymentInfo() {
  const { t } = useLanguage()
  const p = site.payment || {}
  if (!p.upiNumber && !p.upiId) return null
  return (
    <div className="card p-5 text-sm" data-testid="payment-info">
      <h2 className="flex items-center gap-2 font-serif text-base font-bold text-maroon"><IndianRupee size={18} className="text-chilli" /> {t('pay.title')}</h2>
      <p className="mt-2 text-maroon/80">{t('pay.body')}</p>
      <dl className="mt-3 space-y-1">
        {p.upiNumber && <div className="flex gap-2"><dt className="font-semibold">{t('pay.number')}:</dt><dd className="font-bold tracking-wide text-chilli">{p.upiNumber}</dd></div>}
        {p.upiId && <div className="flex gap-2"><dt className="font-semibold">UPI ID:</dt><dd className="font-bold text-chilli">{p.upiId}</dd></div>}
      </dl>
      {p.apps && <p className="mt-1 text-xs text-maroon/65">{p.apps}</p>}
      {p.upiQrImage && (
        <figure className="mt-3">
          <img src={p.upiQrImage} alt={`UPI QR code for ${p.upiId || p.upiNumber}`} className="w-44 rounded-lg ring-1 ring-maroon/15" />
          <figcaption className="mt-1 text-xs text-maroon/65">Scan with any UPI app and enter the confirmed amount.</figcaption>
        </figure>
      )}
      {p.upiId && (
        <a href={`upi://pay?pa=${p.upiId}&pn=${encodeURIComponent(p.payeeName || site.brandName)}&cu=INR`} className="btn-ghost mt-3 sm:hidden">
          <IndianRupee size={16} /> Open UPI app
        </a>
      )}
    </div>
  )
}
