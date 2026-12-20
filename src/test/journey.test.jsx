import { describe, expect, it, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../App'
import { CartProvider } from '../context/CartContext'
import { LanguageProvider } from '../context/LanguageContext'

// Pretend the owner has configured a number (the real config ships empty).
vi.mock('../config/site.json', async (orig) => ({ default: { ...(await orig()).default, whatsappNumber: '910000000000' } }))

const renderAt = (path) => render(
  <LanguageProvider><CartProvider><MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter></CartProvider></LanguageProvider>,
)

describe('customer journeys', () => {
  beforeEach(() => { window.scrollTo = vi.fn() })

  it('home shows hero, featured products and collections', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1, name: /a little taste of home/i })).toBeInTheDocument()
    expect(screen.getByTestId('product-andhra-avakaya')).toBeInTheDocument()
    const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'))
    expect(hrefs).toContain('/shop?type=veg')
    expect(hrefs).toContain('/shop?type=nonveg')
  })

  it('shop filters by veg / non-veg and availability', async () => {
    const user = userEvent.setup()
    renderAt('/shop')
    expect(screen.getAllByRole('article')).toHaveLength(12)
    await user.click(screen.getAllByRole('tab')[2])
    expect(screen.getAllByRole('article')).toHaveLength(5)
    await user.click(screen.getByRole('checkbox', { name: /available now/i }))
    expect(screen.getAllByRole('article')).toHaveLength(4)
    await user.click(screen.getAllByRole('tab')[1])
    expect(screen.getAllByRole('article')).toHaveLength(7)
  })

  it('sold-out products cannot be added', () => {
    renderAt('/product/gongura-prawn-pickle')
    expect(screen.getByRole('button', { name: /not taking orders right now/i })).toBeDisabled()
  })

  it('add products, change quantities, remove, fill details and send a WhatsApp order', async () => {
    const user = userEvent.setup()
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    renderAt('/product/andhra-avakaya')
    await user.click(screen.getByRole('radio', { name: /500g/ }))
    await user.click(screen.getByRole('button', { name: /increase quantity/i }))
    await user.click(screen.getByRole('button', { name: /add to order/i }))
    await user.click(screen.getByRole('link', { name: /view order/i }))

    expect(screen.getAllByTestId('cart-line')).toHaveLength(1)
    expect(screen.getByTestId('cart-total')).toHaveTextContent('₹840')
    await user.click(screen.getByRole('button', { name: /increase andhra avakaya 500g/i }))
    expect(screen.getByTestId('cart-total')).toHaveTextContent('₹1,260')
    await user.click(screen.getByRole('button', { name: /decrease andhra avakaya 500g/i }))

    // validation blocks an incomplete form
    await user.click(screen.getByRole('button', { name: /send order request on whatsapp/i }))
    expect(open).not.toHaveBeenCalled()
    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument()

    await user.type(screen.getByLabelText(/your name/i), 'Lakshmi')
    await user.type(screen.getByLabelText(/mobile number/i), '9876543210')
    await user.type(screen.getByLabelText(/delivery address/i), '12 Temple Street, Mylapore, Chennai 600004')
    await user.type(screen.getByLabelText(/special instructions/i), 'Gift wrap please')
    await user.click(screen.getByRole('button', { name: /send order request on whatsapp/i }))

    expect(open).toHaveBeenCalledTimes(1)
    const url = open.mock.calls[0][0]
    expect(url.startsWith('https://wa.me/910000000000?text=')).toBe(true)
    const text = decodeURIComponent(url.split('text=')[1])
    expect(text).toContain('Andhra Avakaya (Veg), 500g x 2 @ ₹420 = ₹840')
    expect(text).toContain('Estimated total: ₹840')
    expect(text).toContain('Gift wrap please')
    expect(text).toContain('Expected delivery: about 1–2 days after confirmation.')
    expect(text).not.toContain('non-veg pickles are made fresh')
    expect(text).toContain('Lakshmi')
    expect(text).toContain('Payment: I will pay by UPI to sujatha.sujju56@okhdfcbank / 9344082616')
    expect(screen.getByTestId('payment-info')).toHaveTextContent('9344082616')

    // customer details are never written to storage
    expect(JSON.stringify(localStorage)).not.toContain('Lakshmi')
    expect(JSON.stringify(localStorage)).not.toContain('9876543210')

    await user.click(screen.getByRole('button', { name: /remove andhra avakaya 500g/i }))
    expect(screen.getByText(/your order is empty/i)).toBeInTheDocument()
  })

  it('language switch translates navigation and keeps the English wordmark', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.selectOptions(screen.getAllByRole('combobox')[0], 'te')
    expect(screen.getAllByText('పచ్చళ్ళు').length).toBeGreaterThan(0)
    expect(screen.getAllByAltText('AMMORI').length).toBeGreaterThan(0)
    expect(document.documentElement.lang).toBe('te')
  })
})
