# AMMORI website: owner's guide

This guide is for updating the website without a developer. All changes happen in two small files on GitHub. After you save a change, the website updates by itself in 1 to 2 minutes.

## How to edit a file on GitHub

1. Open the AMMORI repository on github.com.
2. Click into the folder and then the file (for example `src` > `data` > `products.json`).
3. Click the **pencil icon** (Edit) at the top right of the file.
4. Make your change. Keep the quotes `" "`, commas `,` and brackets exactly as they are.
5. Click **Commit changes**, then **Commit changes** again.
6. Wait 1 to 2 minutes and refresh the website.

> If the site does not update, the file probably has a missing comma or quote. Open the **Actions** tab on GitHub (or the Netlify dashboard) to see the error, or paste the file into https://jsonlint.com to find the mistake.

## 1. Before launch: add your business details

File: `src/config/site.json`

```json
"whatsappNumber": "91XXXXXXXXXX",
"instagramHandle": "ammori.pickles",
"email": "hello@example.com",
```

* **whatsappNumber**: country code + number, digits only, no `+` or spaces. 91 is India. Until this is filled, the order button stays switched off.
* **instagramHandle**: without the `@`.
* When everything is real, change `"showPlaceholderNotice": true` to `false` to remove the yellow "Preview" banner.

## 1b. UPI payment details

Also in `site.json`, under `"payment"`:

```json
"upiNumber": "9344082616",
"upiId": "",
"upiQrImage": "",
```

* The site does not take payments. Customers see these details on the Cart and Contact pages, and the WhatsApp order message says they will pay by UPI after you confirm.
* **upiId**: add the full UPI ID (for example `name@okaxis`, exactly as shown in GPay/PhonePe) if you want it shown too.
* **upiQrImage**: the QR code at `public/images/upi-qr.png` is made from `upiId`. If the UPI ID changes, ask Claude to regenerate it (`node design/gen-upi-qr.mjs`), or upload the QR from your UPI app over that file.
* Leave a value as `""` to hide it.

## 2. Change a price

File: `src/data/products.json`. Find the product, then its `sizes`:

```json
"sizes": [{ "label": "250g", "grams": 250, "price": 220 }, { "label": "500g", "grams": 500, "price": 420 }],
```

Change the numbers after `"price":`. Numbers only, no ₹ sign.

When the prices are real, remove `"prices"` from that product's `placeholder` list so the **sample price** tag disappears:

```json
"placeholder": ["description", "ingredients", "allergens"],
```

When everything is verified for a product, the list becomes empty: `"placeholder": []`.

## 3. Mark a pickle sold out (or back in stock)

```json
"available": false,
```

`false` = shows "Not available right now" and cannot be ordered. `true` = can be ordered.

## 3b. Made fresh to order, and delivery time

* `"madeToOrder": true` shows **Made fresh to order** on that pickle and in the WhatsApp message. It is `true` for the non-veg pickles and `false` for veg ones. Change it per product.
* The delivery time shown everywhere ("Delivered in 1–2 days") is `"deliveryTime"` in `site.json`.

## 4. Change the description or ingredients

* `"shortDescription"`: one line on the product card.
* `"description"`: the longer text on the product page.
* `"ingredients"`: a list in quotes, separated by commas, in descending order of weight as it will appear on the label.
* `"allergens"`: for example `["Mustard", "Sesame"]`.
* `"spiceLevel"`: 1 (mild) to 5 (very hot).
* `"storage"`: storage instructions.

## 5. Shelf life

Leave `"shelfLife": ""` empty until the shelf life is **validated** (for example by lab testing). Then fill it in, for example `"shelfLife": "Best before 6 months from manufacture"`. Never guess this value.

## 6. Add product photos

1. On GitHub, open `public` > `images` > `products` (create it with **Add file > Upload files** if it doesn't exist).
2. Upload a photo, for example `andhra-avakaya.jpg`. Square photos around 1200 × 1200 px look best.
3. In `products.json`, set `"images": ["images/products/andhra-avakaya.jpg"]`.

The photo then replaces the illustrated jar for that product.

**Representative photos.** Andhra Avakaya, Lemon, Garlic and Gongura currently use free photos from Wikimedia Commons, labelled "Representative image" and credited on the Photo credits page (their licence requires the credit). When you upload your own photo for one of them, save it with the same file name (for example `andhra-avakaya.jpg`) and **delete that product's whole `"imageCredit": {...},` line** so the label and credit disappear.

## 7. Add a new product

Copy a whole product block, from `{` to the matching `},`, paste it after another product, and change:

* `"id"`: unique, lowercase, with dashes (it becomes the web address, e.g. `tomato-pickle`).
* `"category"`: `"veg"` or `"nonveg"`.
* `"accent"`: the label colour, as a hex code like `"#C8452F"`.
* `"fill"`: the illustration style: `mango`, `lemon`, `chilli`, `garlic`, `leaf`, `amla`, `ginger`, `meat`, `prawn` or `fish`.
* `"featured": true` shows it on the home page.

## 8. Add genuine customer reviews

Only add reviews that real customers gave you, with their permission. In `site.json`:

```json
"reviews": [
  { "name": "Priya", "city": "Bengaluru", "text": "Tastes exactly like my grandmother's avakaya." }
]
```

The reviews section appears on the home page automatically once there is at least one.

## 9. Translations

Files: `src/i18n/te.json` (Telugu), `ta.json` (Tamil), `kn.json` (Kannada), `hi.json` (Hindi), `ml.json` (Malayalam). Product names in each language are in each product's `"translations"` in `products.json`.

All of these are **drafts**. Ask a native speaker to check each one. When a language is approved, delete its `"_status"` line, which also removes the "draft translation" banner for that language.

## 10. How a WhatsApp order works

1. The customer adds jars, fills in name, mobile, address and optional instructions.
2. The site opens WhatsApp with a ready message: items, sizes, quantities, prices, estimated total, address and instructions.
3. The customer presses send. You receive it on the business number.
4. You reply to confirm availability, delivery charges and the final amount.
5. The customer pays by UPI to the number shown on the site, and you pack the order after payment arrives.

The website does not save customer details anywhere.

## Before you print labels

The **Brand kit** page (footer link) shows label mockups. Highlighted fields must be filled with real details: FSSAI licence/registration number, manufacturer name and address, batch number, manufacturing date, best-before (validated), nutrition information where required, MRP and customer-care contact. Check current FSSAI labelling rules with your food-safety consultant before printing.
