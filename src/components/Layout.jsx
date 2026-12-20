import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingBag, Info } from 'lucide-react'
import { HeaderLogo } from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { useCart } from '../context/CartContext'
import { useLanguage } from '../context/LanguageContext'
import { InstagramIcon } from './Icons'
import site from '../config/site.json'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()
  const { t, draft } = useLanguage()
  const nav = [
    ['/', t('nav.home')],
    ['/shop', t('nav.shop')],
    ['/about', t('nav.about')],
    ['/contact', t('nav.contact')],
  ]
  const linkCls = ({ isActive }) => `px-3 py-2 rounded-full text-sm font-semibold ${isActive ? 'bg-chilli/10 text-chilli' : 'text-maroon hover:text-chilli'}`

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      {site.showPlaceholderNotice && (
        <div className="bg-turmeric/30 text-maroon">
          <p className="container-page flex items-start gap-2 py-2 text-xs sm:items-center">
            <Info size={14} className="mt-0.5 shrink-0 sm:mt-0" aria-hidden="true" /> {t('placeholder.notice')}
          </p>
        </div>
      )}
      <header className="sticky top-0 z-30 border-b border-maroon/10 bg-cream/95 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-3 sm:h-20">
          <Link to="/" aria-label="AMMORI home" onClick={() => setOpen(false)}><HeaderLogo /></Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={linkCls}>{label}</NavLink>)}
          </nav>
          <div className="flex items-center gap-1">
            <div className="hidden sm:block"><LanguageSwitcher /></div>
            <Link to="/cart" className="relative rounded-full p-2.5 text-maroon hover:bg-cream-deep" aria-label={`${t('nav.cart')} (${count})`}>
              <ShoppingBag size={22} />
              {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-chilli px-1 text-[11px] font-bold text-cream">{count}</span>}
            </Link>
            <button className="rounded-full p-2.5 md:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="container-page flex flex-col gap-1 border-t border-maroon/10 pb-4 pt-2 md:hidden" aria-label="Mobile">
            {nav.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={linkCls} onClick={() => setOpen(false)}>{label}</NavLink>)}
            <div className="pt-2 sm:hidden"><LanguageSwitcher /></div>
          </nav>
        )}
      </header>
      {draft && <p className="bg-leaf/10 py-1.5 text-center text-xs text-leaf">{t('lang.draft')}</p>}

      <main className="flex-1"><Outlet /></main>

      <footer className="mt-16 bg-maroon text-cream">
        <div className="container-page grid gap-8 py-12 sm:grid-cols-3">
          <div>
            <p className="font-display text-3xl tracking-wide text-turmeric">AMMORI</p>
            <p className="mt-1 font-serif text-sm italic text-cream/80">{site.tagline}</p>
            <p className="mt-4 text-sm text-cream/70">{t('footer.made')}</p>
          </div>
          <div className="text-sm">
            <p className="eyebrow !text-turmeric">Explore</p>
            <ul className="mt-3 space-y-2">
              {nav.map(([to, label]) => <li key={to}><Link to={to} className="hover:text-turmeric">{label}</Link></li>)}
              <li><Link to="/brand" className="hover:text-turmeric">{t('footer.brand')}</Link></li>
              <li><Link to="/credits" className="hover:text-turmeric">Photo credits</Link></li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="eyebrow !text-turmeric">Find us</p>
            <p className="mt-3 text-cream/80">{site.city}<br />Roots in {site.roots}</p>
            {site.instagramHandle && (
              <a href={`https://instagram.com/${site.instagramHandle}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 hover:text-turmeric">
                <InstagramIcon size={16} /> @{site.instagramHandle}
              </a>
            )}
          </div>
        </div>
        <div className="border-t border-cream/10 py-4 text-center text-xs text-cream/50">© {new Date().getFullYear()} AMMORI</div>
      </footer>
    </div>
  )
}
