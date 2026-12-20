import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { InstagramIcon } from '../components/Icons'
import WhatsAppButton from '../components/WhatsAppButton'
import PaymentInfo from '../components/PaymentInfo'
import site from '../config/site.json'
import { normaliseWhatsAppNumber } from '../lib/whatsapp'

export default function Contact() {
  const wa = normaliseWhatsAppNumber(site.whatsappNumber)
  const rows = [
    { icon: MessageCircle, label: 'WhatsApp', value: wa ? `+${wa}` : '', note: 'The fastest way to reach us and to order.' },
    { icon: InstagramIcon, label: 'Instagram', value: site.instagramHandle ? `@${site.instagramHandle}` : '', href: site.instagramHandle ? `https://instagram.com/${site.instagramHandle}` : '' },
    { icon: Mail, label: 'Email', value: site.email, href: site.email ? `mailto:${site.email}` : '' },
    { icon: MapPin, label: 'Based in', value: `${site.city} (roots in ${site.roots})`, note: 'Home kitchen. Orders are delivered; no walk-in shop.' },
  ]
  return (
    <section className="container-page py-12 sm:py-16">
      <h1 className="text-4xl sm:text-5xl">Say hello</h1>
      <p className="mt-3 max-w-xl text-maroon/80">Questions about a pickle, spice levels, bulk or gifting orders? Message us. You'll be talking to the family who makes them.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {rows.map(({ icon: Icon, label, value, href, note }) => (
          <div key={label} className="card flex gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-turmeric/30 text-chilli"><Icon size={20} /></span>
            <div>
              <p className="text-sm font-semibold text-leaf">{label}</p>
              {value ? (href ? <a href={href} className="font-semibold hover:text-chilli" target="_blank" rel="noreferrer">{value}</a> : <p className="font-semibold">{value}</p>) : <p className="text-maroon/50">Coming soon</p>}
              {note && <p className="mt-1 text-sm text-maroon/70">{note}</p>}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 max-w-xl"><PaymentInfo /></div>
      <div className="mt-8"><WhatsAppButton /></div>
    </section>
  )
}
