import { MessageCircle } from 'lucide-react'
import site from '../config/site.json'
import { buildWhatsAppLink } from '../lib/whatsapp'
import { useLanguage } from '../context/LanguageContext'

// General "say hello" WhatsApp link. Hidden until the business number is configured.
export default function WhatsAppButton({ message = 'Hello AMMORI! I would like to know more about your pickles.', className = 'btn-whatsapp' }) {
  const { t } = useLanguage()
  const href = buildWhatsAppLink(site.whatsappNumber, message)
  if (!href) return null
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      <MessageCircle size={18} /> {t('cta.whatsapp')}
    </a>
  )
}
