import { Link } from 'react-router-dom'
import { ArrowRight, HandHeart, Home as HomeIcon, MessageCircle, Sprout, Truck } from 'lucide-react'
import hero from '../assets/hero-pickle-making.svg'
import stamp from '../assets/brand/ammori-stamp.svg'
import ProductCard from '../components/ProductCard'
import Jar from '../components/Jar'
import FoodMark from '../components/FoodMark'
import WhatsAppButton from '../components/WhatsAppButton'
import { products, getProduct } from '../lib/catalog'
import { useLanguage } from '../context/LanguageContext'
import site from '../config/site.json'

const WHY = [
  { icon: HomeIcon, title: 'Made at home', body: 'Every jar is prepared by hand in our family kitchen in Chennai, in small batches.' },
  { icon: HandHeart, title: 'Family recipes', body: 'Recipes carried from Vizag, the way they were taught to us: measured by hand and by taste.' },
  { icon: Sprout, title: 'Non-veg made fresh', body: `Chicken, mutton, prawn and fish pickles are cooked only after your order comes in. Every order is delivered in ${site.deliveryTime}.` },
  { icon: MessageCircle, title: 'Talk to us directly', body: 'You order from the family, on WhatsApp. Ask us anything about a pickle before you buy.' },
]

export default function Home() {
  const { t } = useLanguage()
  const featured = products.filter((p) => p.featured)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-page grid items-center gap-8 py-10 sm:py-16 md:grid-cols-2">
          <div>
            <p className="eyebrow">{t('hero.eyebrow')}</p>
            <h1 className="mt-3 text-5xl leading-[1.05] sm:text-6xl">{t('hero.title')}</h1>
            <p className="mt-3 font-serif text-xl italic text-maroon/90">{t('hero.subtitle')}</p>
            <p className="mt-5 max-w-md text-maroon/80">{t('hero.body')}</p>
            <p className="mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-leaf/10 px-4 py-2 text-sm font-semibold text-leaf">
              <span className="inline-flex items-center gap-1.5"><Sprout size={16} /> {t('fresh.badge')}</span>
              <span className="inline-flex items-center gap-1.5"><Truck size={16} /> {t('fresh.delivery')}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-primary">{t('cta.shop')} <ArrowRight size={16} /></Link>
              <WhatsAppButton />
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-6 -z-10 rounded-full bg-turmeric/25 blur-2xl" />
            <img src={hero} alt="Grandmother's hands mixing raw mango pickle in a brass vessel" className="mx-auto w-full max-w-lg" width="560" height="460" />
          </div>
        </div>
        <div className="seed-rule container-page" />
      </section>

      {/* Featured */}
      <section className="container-page py-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl">{t('featured.title')}</h2>
          <Link to="/shop" className="hidden items-center gap-1 text-sm font-semibold text-chilli hover:underline sm:inline-flex">{t('featured.viewAll')} <ArrowRight size={14} /></Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.slice(0, 6).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Collections */}
      <section className="container-page pb-14">
        <h2 className="text-3xl sm:text-4xl">{t('collections.title')}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            { type: 'veg', title: t('collections.veg'), body: t('collections.vegBody'), jars: ['andhra-avakaya', 'gongura-pickle', 'lemon-pickle'], bg: 'bg-leaf' },
            { type: 'nonveg', title: t('collections.nonveg'), body: t('collections.nonvegBody'), jars: ['chicken-pickle', 'prawn-pickle', 'mutton-pickle'], bg: 'bg-maroon' },
          ].map((c) => (
            <Link key={c.type} to={`/shop?type=${c.type}`} className={`${c.bg} group relative flex min-h-[15rem] flex-col justify-between overflow-hidden rounded-3xl p-7 text-cream`}>
              <div className="relative z-10 max-w-[62%] sm:max-w-[55%]">
                <span className="inline-flex items-center gap-2 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-maroon"><FoodMark category={c.type} size={14} /> {t(c.type)}</span>
                <h3 className="mt-4 font-display text-3xl text-cream">{c.title}</h3>
                <p className="mt-2 text-sm text-cream/80">{c.body}</p>
              </div>
              <span className="relative z-10 inline-flex items-center gap-1 text-sm font-semibold text-turmeric">{t('cta.shop')} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
              <div className="absolute -bottom-3 right-3 flex items-end opacity-95">
                {c.jars.map((id, i) => <Jar key={id} product={getProduct(id)} showLabel={false} className={`w-12 sm:w-20 ${i === 1 ? 'mb-3' : ''}`} />)}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream-deep/70">
        <div className="container-page grid items-center gap-10 py-16 md:grid-cols-[1fr_1.2fr]">
          <img src={stamp} alt="" className="mx-auto w-56 sm:w-72" />
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">The jar that was always in Ammamma's kitchen</h2>
            <div className="mt-5 space-y-4 text-maroon/85">
              <p>Every summer, when the raw mangoes arrived, the whole house gathered. Mangoes were cut on the verandah, mustard was pounded, chillies were dried on the terrace, and our grandmother mixed everything by hand in a big brass vessel.</p>
              <p>Those jars travelled with us from Vizag to Chennai and to every home since. AMMORI is our way of sharing them: the same recipes, made by hand, for families who miss that taste.</p>
            </div>
            <Link to="/about" className="mt-6 inline-flex items-center gap-1 font-semibold text-chilli hover:underline">{t('cta.story')} <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="container-page py-16">
        <h2 className="text-center text-3xl sm:text-4xl">Why AMMORI</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(({ icon: Icon, title, body }) => (
            <div key={title} className="card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-turmeric/30 text-chilli"><Icon size={22} /></span>
              <h3 className="mt-4 font-serif text-lg font-bold text-maroon">{title}</h3>
              <p className="mt-2 text-sm text-maroon/80">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews: shown only once genuine reviews are added to site.json */}
      {site.reviews.length > 0 && (
        <section className="container-page pb-16">
          <h2 className="text-center text-3xl sm:text-4xl">From our customers</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {site.reviews.map((r, i) => (
              <figure key={i} className="card p-6">
                <blockquote className="font-serif italic text-maroon/90">“{r.text}”</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-chilli">{r.name}{r.city ? `, ${r.city}` : ''}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* WhatsApp CTA */}
      <section className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-chilli px-6 py-12 text-center text-cream sm:px-12">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">Order the way you'd order from family</h2>
          <p className="mx-auto mt-3 max-w-xl text-cream/85">Pick your jars, and your order opens as a WhatsApp message to us. We confirm availability, delivery charges and the amount, you pay by UPI, and we deliver in {site.deliveryTime}. Non-veg pickles are cooked fresh for your order.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="btn bg-cream text-chilli hover:bg-cream-deep">{t('cta.shop')}</Link>
            <WhatsAppButton className="btn border border-cream/40 text-cream hover:bg-chilli-dark" />
          </div>
        </div>
      </section>
    </>
  )
}
