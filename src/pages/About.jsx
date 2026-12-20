import { Link } from 'react-router-dom'
import emblem from '../assets/brand/ammori-emblem.svg'
import hero from '../assets/hero-pickle-making.svg'

// DRAFT COPY: replace with the family's own words and memories before launch.
export default function About() {
  return (
    <>
      <section className="container-page grid items-center gap-10 py-12 md:grid-cols-[1fr_1.3fr] sm:py-16">
        <img src={emblem} alt="AMMORI emblem" className="mx-auto w-64 sm:w-80" />
        <div>
          <p className="eyebrow">Our story</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Recipes from her kitchen. Memories in every jar.</h1>
          <p className="mt-5 text-maroon/85">AMMORI began at a kitchen table in Chennai, with a family whose roots are in Vizag and a cupboard that was never without a jar of pickle.</p>
        </div>
      </section>
      <section className="bg-cream-deep/70">
        <div className="container-page grid gap-10 py-14 md:grid-cols-2">
          <div className="space-y-4 text-maroon/85">
            <h2 className="text-3xl">Summer, mangoes and a brass vessel</h2>
            <p>In our grandmother's house, pickle-making was an event. Raw mangoes were chosen one by one and cut on the verandah. Mustard was pounded fresh. Red chillies dried on the terrace for days. Then everything was mixed by hand in a big brass vessel, and the jars were tied with cloth and left to mature.</p>
            <p>Nobody wrote the recipes down. They were measured by hand, by smell and by taste, and taught by standing next to her in the kitchen.</p>
          </div>
          <div className="space-y-4 text-maroon/85">
            <h2 className="text-3xl">Why we started AMMORI</h2>
            <p>Friends and relatives would always ask for "just one more jar". Some had moved far from home and missed the taste of Andhra pickles. Others simply could not find pickles that tasted homemade.</p>
            <p>So we decided to share them. AMMORI pickles are made at home with the same recipes and the same care. Our non-veg pickles are cooked fresh only after you order on WhatsApp, and every order reaches you within a day or two.</p>
            <p className="font-serif text-lg italic text-chilli">We hope every jar reminds you of the food your grandmother used to make.</p>
          </div>
        </div>
      </section>
      <section className="container-page py-14 text-center">
        <img src={hero} alt="" className="mx-auto w-full max-w-md" />
        <Link to="/shop" className="btn-primary mt-6">Browse the pickles</Link>
      </section>
    </>
  )
}
