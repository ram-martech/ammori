import { useState } from 'react'
import { Download } from 'lucide-react'
import { logoFiles } from '../components/Logo'
import Jar from '../components/Jar'
import BackLabel from '../components/BackLabel'
import FoodMark from '../components/FoodMark'
import { products } from '../lib/catalog'

const COLOURS = [
  { name: 'Chilli red', hex: '#8E3027', use: 'Brand recognition, buttons, headings', text: '#F5EBDD' },
  { name: 'Turmeric yellow', hex: '#E5B642', use: 'Highlights and accents', text: '#612C2A' },
  { name: 'Warm cream', hex: '#F5EBDD', use: 'Primary background', text: '#612C2A' },
  { name: 'Leaf green', hex: '#526647', use: 'Vegetarian range, WhatsApp actions', text: '#F5EBDD' },
  { name: 'Deep maroon', hex: '#612C2A', use: 'Body text, non-vegetarian range', text: '#F5EBDD' },
]

const SCRIPTS = [
  ['English', 'A Little Taste of Home.'],
  ['Telugu', 'ఆంధ్ర ఆవకాయ'],
  ['Tamil', 'எலுமிச்சை ஊறுகாய்'],
  ['Kannada', 'ನಿಂಬೆ ಉಪ್ಪಿನಕಾಯಿ'],
  ['Hindi', 'नींबू का अचार'],
  ['Malayalam', 'നാരങ്ങ അച്ചാർ'],
]

export default function Brand() {
  const [pid, setPid] = useState(products[0].id)
  const [size, setSize] = useState('500g')
  const product = products.find((p) => p.id === pid)

  return (
    <div className="container-page space-y-16 py-12">
      <header>
        <p className="eyebrow">Brand kit</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">AMMORI identity &amp; packaging</h1>
        <p className="mt-3 max-w-2xl text-maroon/80">Logo concepts, colours, typography and label mockups. These are the working files for the website, printers and label designers.</p>
      </header>

      <section>
        <h2 className="text-3xl">Logo</h2>
        <p className="mt-2 max-w-2xl text-sm text-maroon/75">Concept: grandmother's hands holding a cloth-tied ceramic pickle jar (jaadi), with raw mango, chillies, mustard seeds and glass bangles.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            ['1. Primary emblem', logoFiles.emblem, 'ammori-emblem.svg', 'Website hero, About page, shop banners, large labels.'],
            ['2. Compact wordmark', logoFiles.wordmark, 'ammori-wordmark.svg', 'Header, invoices, small labels, social posts.'],
            ['3. Jar-lid stamp', logoFiles.stamp, 'ammori-stamp.svg', 'Lid stickers, seals, stamps, Instagram profile picture.'],
          ].map(([title, src, file, use]) => (
            <figure key={title} className="card flex flex-col p-5">
              <div className="grid h-64 place-items-center rounded-xl bg-cream"><img src={src} alt={title} className="max-h-56 max-w-full" /></div>
              <figcaption className="mt-4">
                <p className="font-serif font-bold">{title}</p>
                <p className="text-sm text-maroon/70">{use}</p>
                <a href={src} download={file} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-chilli hover:underline"><Download size={14} /> {file}</a>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="card mt-5 flex flex-wrap items-center gap-6 p-5">
          <p className="text-sm font-semibold">Small-size check</p>
          {[64, 40, 24].map((s) => <img key={s} src={logoFiles.mark} width={s} height={s} alt="" />)}
          <img src={logoFiles.stamp} width="40" height="40" alt="" />
          <img src={logoFiles.wordmark} width="110" alt="" />
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} width="24" height="24" alt="" />
          <span className="text-xs text-maroon/60">The last one is the simplified favicon for 16–32px.</span>
        </div>
      </section>

      <section>
        <h2 className="text-3xl">Colours</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {COLOURS.map((c) => (
            <div key={c.hex} className="overflow-hidden rounded-2xl ring-1 ring-maroon/15">
              <div className="h-24 p-3 text-sm font-semibold" style={{ background: c.hex, color: c.text }}>{c.hex}</div>
              <div className="bg-cream-paper p-3"><p className="font-semibold">{c.name}</p><p className="text-xs text-maroon/70">{c.use}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl">Typography</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="card p-6">
            <p className="eyebrow">Display: Rozha One</p>
            <p className="mt-3 font-display text-6xl text-chilli">AMMORI</p>
            <p className="mt-2 font-display text-2xl text-chilli">A Little Taste of Home.</p>
            <p className="mt-3 text-sm text-maroon/70">Wordmark and headings only. The English wordmark stays the same in every region.</p>
            <p className="mt-4 eyebrow">Accent: Noto Serif</p>
            <p className="mt-2 font-serif text-lg italic">Recipes from Her Kitchen. Memories in Every Jar.</p>
          </div>
          <div className="card p-6">
            <p className="eyebrow">Text: Noto Sans family</p>
            <ul className="mt-3 space-y-2">
              {SCRIPTS.map(([lang, sample]) => (
                <li key={lang} className="flex items-baseline justify-between gap-4 border-b border-maroon/10 pb-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-leaf">{lang}</span>
                  <span className="text-lg">{sample}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-maroon/60">Regional spellings are drafts. Have each one checked by a native speaker before printing.</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl">Packaging mockups</h2>
        <p className="mt-2 max-w-3xl text-sm text-maroon/75">Food-grade glass jar, red lid with turmeric tamper-evident band, oil-resistant label. Green label band for vegetarian and maroon for non-vegetarian, plus the FSSAI-style symbol, with a product-specific accent stripe. Highlighted fields on the back label must be filled with real, verified details before printing.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <select value={pid} onChange={(e) => setPid(e.target.value)} className="field w-auto" aria-label="Product">
            {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <div className="flex gap-1 rounded-full bg-cream-deep p-1">
            {['250g', '500g'].map((s) => <button key={s} onClick={() => setSize(s)} className={`rounded-full px-4 py-2 text-sm font-semibold ${size === s ? 'bg-chilli text-cream' : ''}`}>{s}</button>)}
          </div>
        </div>
        <div className="mt-6 grid items-center gap-8 rounded-3xl bg-cream-deep/70 p-6 md:grid-cols-3">
          <div className="text-center">
            <Jar product={product} size={size} className="mx-auto h-80 w-auto drop-shadow-sm" />
            <p className="mt-2 text-sm font-semibold">Front label · {size}</p>
          </div>
          <div className="flex flex-col items-center">
            <BackLabel product={product} size={size} />
            <p className="mt-2 text-sm font-semibold">Back label</p>
          </div>
          <div className="text-center">
            <img src={logoFiles.stamp} alt="Lid stamp" className="mx-auto w-48" />
            <p className="mt-2 text-sm font-semibold">Lid top sticker</p>
          </div>
        </div>
        <h3 className="mt-10 font-serif text-xl font-bold text-maroon">The full range</h3>
        <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {products.map((p) => (
            <button key={p.id} onClick={() => setPid(p.id)} className={`rounded-2xl p-2 text-center ${pid === p.id ? 'bg-cream-deep ring-2 ring-chilli' : 'hover:bg-cream-deep/60'}`}>
              <Jar product={p} size="250g" className="mx-auto h-36 w-auto" />
              <span className="mt-1 flex items-center justify-center gap-1 text-xs font-semibold"><FoodMark category={p.category} size={12} />{p.name}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
