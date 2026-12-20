import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <h1 className="text-4xl">This jar is empty</h1>
      <p className="mt-3 text-maroon/75">We couldn't find that page.</p>
      <Link to="/" className="btn-primary mt-8">Go home</Link>
    </section>
  )
}
