import { Link } from 'react-router-dom'
import { products } from '../lib/catalog'

// Lists every photo that is not AMMORI's own, as its licence requires.
export default function Credits() {
  const credited = products.filter((p) => p.imageCredit)
  return (
    <section className="container-page py-12 sm:py-16">
      <h1 className="text-4xl sm:text-5xl">Photo credits</h1>
      <p className="mt-3 max-w-2xl text-maroon/80">Until we photograph our own jars, some products use representative photos of the same kind of pickle, shared by their photographers on Wikimedia Commons. They are not photos of AMMORI products. Each was cropped and resized for this site and is shared under its original licence.</p>
      {credited.length === 0 ? (
        <p className="mt-8 text-maroon/70">All product photos on this site are our own.</p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {credited.map((p) => {
            const c = p.imageCredit
            return (
              <li key={p.id} className="card flex gap-4 p-4">
                <img src={p.images[0]} alt="" className="h-20 w-24 shrink-0 rounded-lg object-cover" />
                <div className="text-sm">
                  <p className="font-serif font-bold"><Link to={`/product/${p.id}`} className="hover:text-chilli">{p.name}</Link></p>
                  <p className="text-maroon/80">“{c.title}” by {c.author}</p>
                  <p className="text-maroon/80"><a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline">{c.license}</a> · <a href={c.source} target="_blank" rel="noreferrer" className="underline">Wikimedia Commons</a></p>
                  {c.changes && <p className="text-xs text-maroon/60">{c.changes}</p>}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
