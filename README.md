# AMMORI storefront

*A Little Taste of Home.* Mobile-first storefront for AMMORI homemade pickles. Customers build an order and send it to the business on WhatsApp. There is no backend, no database and no paid service.

**Stack:** React 19 · Vite · Tailwind CSS 3 · Lucide icons · React Router (hash routing) · JSON data · Vitest

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # data checks + full customer-journey tests
npm run build    # static site in dist/
```

## Where things live

| What | File |
|---|---|
| Products, prices, sizes, availability | `src/data/products.json` |
| WhatsApp number, Instagram, email, reviews | `src/config/site.json` |
| Website text in each language | `src/i18n/*.json` |
| Logos (SVG) | `src/assets/brand/` (regenerate with `node design/gen-logos.mjs`) |
| Hero illustration | `src/assets/hero-pickle-making.svg` |
| Product photos (when you have them) | `public/images/products/` |
| Pages | `src/pages/` (Home, Shop, ProductDetail, Cart, About, Contact, Brand) |
| WhatsApp message builder | `src/lib/whatsapp.js` |
| Catalogue access | `src/lib/catalog.js` |

The owner's step-by-step guide is in **[OWNER_GUIDE.md](OWNER_GUIDE.md)**.

## Deploy for free

**Netlify (recommended):** New site > Import from GitHub > pick this repo. `netlify.toml` sets the build. Every push redeploys.

**GitHub Pages:** Settings > Pages > Source: *GitHub Actions*. `.github/workflows/deploy-pages.yml` tests, builds and publishes on every push to `main`.

Because of `base: './'` and hash routing (`/#/shop`), the same build works on either host with no rewrite rules.

## Placeholder data

Everything not yet verified is flagged, never invented:

* Each product has a `placeholder` list (`description`, `prices`, `ingredients`, `allergens`, ...). Those fields show a **sample** tag on the site.
* `shelfLife` is empty for every product. The site shows "To be confirmed after shelf-life testing" until a validated value is added.
* `whatsappNumber` is empty. Ordering is disabled, with a notice, until the real number is added.
* The back-label mockup shows FSSAI number, manufacturer address, batch, dates and nutrition as highlighted blanks.
* Regional-language text is a **draft**: every non-English file has a `_status` note and the site shows a "draft translation" banner. Have native speakers check them.
* The About page and home-page story are draft copy to be replaced with the family's own words.
* The site-wide preview banner is controlled by `showPlaceholderNotice` in `site.json`.

## Privacy

The cart stores only product id, size and quantity in the browser (`localStorage`). Name, mobile number and address live only in memory while the cart page is open and go nowhere except the WhatsApp message the customer chooses to send. A test checks this.

## Ready for later

* `src/lib/catalog.js` is the only module that reads products, so moving to a database or headless CMS means changing one file.
* `CartContext` already resolves prices from the live catalogue, which is what payments and order history need.
* Routes are grouped in `AppRoutes` (`src/App.jsx`). An `/admin` area (inventory, orders, customers, analytics) can be added there, backed by a free tier such as Supabase or Firebase when needed.
* Payments: add a Razorpay / UPI step after the WhatsApp confirmation, or replace the WhatsApp step entirely.
