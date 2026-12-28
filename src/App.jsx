import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight, BadgeCheck, Banknote, BookOpen, Briefcase, Check, ChevronDown,
  Church, Clock, Copy, CreditCard, Download, ExternalLink, Facebook, GraduationCap,
  HeartHandshake, Instagram, Landmark, Mail, Menu, MessageCircle, Minus, Music2,
  Package, Plus, Quote, ShieldCheck, ShoppingBag, ShoppingCart, Smartphone,
  Sparkles, Trash2, Twitter, Users, X, Youtube,
} from 'lucide-react'
import {
  CONFIG, BOOKS, BUNDLE, naira, formatLabel, unitPrice, itemTitle, itemSelar, waLink,
} from './config.js'

const WHO_FOR = [
  { icon: GraduationCap, title: 'Students & Young People', text: 'Start adult life with money sense and time discipline most people learn too late.' },
  { icon: Briefcase, title: 'Entrepreneurs & Professionals', text: 'Earn more, manage better, and turn busy days into measurable progress.' },
  { icon: Users, title: 'Parents & Families', text: 'Break the silence around money and teach your children what you were never told.' },
  { icon: Church, title: 'Pastors, Leaders & Ministry Workers', text: 'Teach stewardship, purpose and productivity with biblical depth and practical steps.' },
  { icon: Clock, title: 'Anyone Tired of Procrastination', text: 'Stop postponing your future. Convert your hours into skills, ideas and impact.' },
  { icon: HeartHandshake, title: 'Believers Who Want Wealth with Purpose', text: 'Build wealth that honours God, blesses people and leaves a legacy.' },
]

const FAQS = [
  {
    q: 'How do I pay for a book?',
    a: 'Three ways: pay instantly by card or transfer on Selar, pay by bank transfer and send your proof on WhatsApp, or place your order on WhatsApp and we will guide you through payment. Every option is in the checkout — add a book to your cart and tap Checkout.',
  },
  {
    q: 'What is the difference between the paperback and the eBook?',
    a: 'The paperback is the printed book, delivered to you. The eBook is the digital edition you can read on your phone, tablet or computer, delivered after payment so you can start reading right away. The content is the same.',
  },
  {
    q: 'Can I order in bulk for my church, school or team?',
    a: 'Yes. Bulk and church orders are welcome — they make excellent gifts for members, students, staff and mentees. Message us on WhatsApp with the quantity you need and we will arrange pricing and delivery.',
  },
  {
    q: 'I have made a bank transfer. What next?',
    a: 'Tap "I have paid, send proof on WhatsApp" in the checkout. It opens WhatsApp with your order already written — just attach your transfer receipt or screenshot and send. We confirm and process your order from there.',
  },
  {
    q: 'Is the bundle really cheaper?',
    a: `Yes. All three paperbacks together are ${naira(CONFIG.prices.bundlePaperback)} instead of ${naira(CONFIG.prices.bundlePaperbackWas)}, and all three eBooks are ${naira(CONFIG.prices.bundleEbook)} instead of ${naira(CONFIG.prices.bundleEbookWas)}.`,
  },
]

const NAV_LINKS = [
  { label: 'Books', href: '#books' },
  { label: 'Bundle', href: '#bundle' },
  { label: 'About the Author', href: '#about' },
  { label: 'How to Buy', href: '#how-to-buy' },
  { label: 'FAQ', href: '#faq' },
]

const SOCIAL_LINKS = [
  { icon: Facebook, label: 'Facebook', href: CONFIG.socials.facebook },
  { icon: Instagram, label: 'Instagram', href: CONFIG.socials.instagram },
  { icon: Youtube, label: 'YouTube', href: CONFIG.socials.youtube },
  { icon: Music2, label: 'TikTok', href: CONFIG.socials.tiktok },
  { icon: Twitter, label: 'X', href: CONFIG.socials.x },
]

const GENERIC_WA_MSG = `Hello ${CONFIG.authorName}, I am interested in your books. Please send me details on how to order.`

export default function App() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [checkoutTab, setCheckoutTab] = useState('whatsapp')
  const [detail, setDetail] = useState(null)
  const [detailView, setDetailView] = useState('spread')
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const [buyer, setBuyer] = useState({ name: '', phone: '', city: '' })
  const [copied, setCopied] = useState(false)

  const cartCount = cart.reduce((s, l) => s + l.qty, 0)
  const cartTotal = cart.reduce((s, l) => s + unitPrice(l.id, l.format) * l.qty, 0)
  const anyOverlay = cartOpen || checkoutOpen || Boolean(detail)

  useEffect(() => {
    if (!anyOverlay) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [anyOverlay])

  useEffect(() => {
    if (!anyOverlay && !menuOpen) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setCartOpen(false)
      setCheckoutOpen(false)
      setDetail(null)
      setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [anyOverlay, menuOpen])

  const orderLines = useMemo(
    () => cart.map((l) =>
      `• ${itemTitle(l.id)} (${formatLabel(l.format)}) x${l.qty} — ${naira(unitPrice(l.id, l.format) * l.qty)}`,
    ),
    [cart],
  )

  function addToCart(id, format) {
    const key = `${id}-${format}`
    setCart((prev) => {
      const existing = prev.find((l) => l.key === key)
      if (existing) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l))
      return [...prev, { key, id, format, qty: 1 }]
    })
    setDetail(null)
    setCartOpen(true)
  }

  function changeQty(key, delta) {
    setCart((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0),
    )
  }

  function removeLine(key) {
    setCart((prev) => prev.filter((l) => l.key !== key))
  }

  function openDetail(book) {
    setDetail(book)
    setDetailView('spread')
  }

  function openCheckout(tab) {
    setCartOpen(false)
    setCheckoutTab(tab)
    setCheckoutOpen(true)
  }

  const buyerBlock = [
    buyer.name.trim() ? `Name: ${buyer.name.trim()}` : '',
    buyer.phone.trim() ? `Phone: ${buyer.phone.trim()}` : '',
    buyer.city.trim() ? `City: ${buyer.city.trim()}` : '',
  ].filter(Boolean)

  const whatsappOrderMsg = [
    `Hello ${CONFIG.authorName}, I would like to order:`,
    '',
    ...orderLines,
    '',
    `Total: ${naira(cartTotal)}`,
    ...(buyerBlock.length ? ['', ...buyerBlock] : []),
    '',
    'Please confirm availability and delivery. Thank you!',
  ].join('\n')

  const bankProofMsg = [
    `Hello ${CONFIG.authorName}, I have paid by bank transfer for:`,
    '',
    ...orderLines,
    '',
    `Total paid: ${naira(cartTotal)}`,
    `Payment method: Bank Transfer (${CONFIG.bank.bankName})`,
    ...(buyerBlock.length ? ['', ...buyerBlock] : []),
    '',
    'I am attaching my payment proof here. Please confirm receipt. Thank you!',
  ].join('\n')

  async function copyAccountNumber() {
    const number = CONFIG.bank.accountNumber
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(number)
      } else {
        const input = document.createElement('textarea')
        input.value = number
        input.style.position = 'fixed'
        input.style.opacity = '0'
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        input.remove()
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className="min-h-screen overflow-x-clip bg-[var(--cream)] text-[var(--ink)]"
      style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }}
    >
      <header
        className="sticky z-40 border-b border-white/10 bg-[var(--navy)] text-white shadow-lg"
        style={{ top: 'var(--safe-area-inset-top)' }}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold)] text-lg font-bold text-[var(--gold)]">
              S
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-extrabold tracking-wide sm:text-base">
                Stephen Sako Books
              </span>
              <span className="block truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--gold)]">
                Money · Seed · Time
              </span>
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-6 text-sm font-semibold lg:flex" aria-label="Main">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-white/85 transition hover:text-[var(--gold)]">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-6">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
              className="relative flex items-center gap-2 rounded-full border border-white/25 px-3 py-2 text-sm font-bold transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--gold)] px-1 text-[11px] font-extrabold text-[var(--navy)]">
                  {cartCount}
                </span>
              )}
            </button>
            <a
              href="#books"
              className="hidden rounded-full bg-[var(--gold)] px-4 py-2 text-sm font-extrabold text-[var(--navy)] transition hover:bg-[var(--gold-deep)] hover:text-white sm:block"
            >
              Buy the Books
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="rounded-full border border-white/25 p-2 transition hover:border-[var(--gold)] hover:text-[var(--gold)] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 px-4 py-3 lg:hidden" aria-label="Mobile">
            <ul className="space-y-1">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2.5 font-semibold text-white/90 transition hover:bg-white/10 hover:text-[var(--gold)]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="navy-texture text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-12 sm:px-6 lg:grid-cols-2 lg:gap-6 lg:pb-20 lg:pt-16">
            <div className="rise">
              <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-[var(--gold)]">
                {CONFIG.authorName}
              </p>
              <h1 className="font-display mt-4 text-[clamp(2.4rem,7vw,4.4rem)] font-bold leading-[1.05]">
                Transformation begins with{' '}
                <span className="italic text-[var(--gold)]">knowledge.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                Three books on money, biblical wealth and time — written to help you earn,
                manage, multiply and live a life of purpose, service and lasting impact.
              </p>
              <blockquote className="mt-6 border-l-2 border-[var(--gold)] pl-4">
                <p className="font-display text-lg italic leading-snug text-white/95 sm:text-xl">
                  “You cannot buy back your time. But you can decide what to do with the time
                  you have left.”
                </p>
              </blockquote>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#books"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3.5 font-extrabold text-[var(--navy)] transition hover:bg-[var(--gold-deep)] hover:text-white"
                >
                  <BookOpen className="h-5 w-5" /> Browse the Books
                </a>
                <a
                  href="#bundle"
                  className="inline-flex items-center gap-2 rounded-full border border-gold-strong px-6 py-3.5 font-extrabold text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[var(--navy)]"
                >
                  <Sparkles className="h-5 w-5" /> Get All 3 — Save {naira(CONFIG.prices.bundlePaperbackWas - CONFIG.prices.bundlePaperback)}
                </a>
              </div>
              <ul className="mt-9 grid max-w-xl grid-cols-2 gap-3 text-sm font-semibold text-white/90 sm:grid-cols-4">
                {[
                  { icon: Package, label: 'Paperback & eBook' },
                  { icon: CreditCard, label: 'Pay on Selar' },
                  { icon: Landmark, label: 'Bank Transfer' },
                  { icon: MessageCircle, label: 'WhatsApp Order' },
                ].map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2">
                    <Icon className="h-5 w-5 shrink-0 text-[var(--gold)]" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rise relative mx-auto h-[340px] w-full max-w-[520px] sm:h-[460px]" aria-label="The three books">
              {BOOKS.map((book, i) => {
                const pos = [
                  'left-0 top-8 w-[46%] -rotate-[8deg] z-10 hover:z-30',
                  'left-1/2 top-0 w-[50%] -translate-x-1/2 z-20',
                  'right-0 top-8 w-[46%] rotate-[8deg] z-10 hover:z-30',
                ][i]
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => openDetail(book)}
                    aria-label={`View details: ${book.title}`}
                    className={`group absolute ${pos} transition duration-300 hover:-translate-y-2 ${i === 1 ? 'hover:-translate-x-1/2' : ''}`}
                  >
                    <img
                      src={book.cover}
                      alt={`${book.title} — front cover`}
                      className="cover-shadow aspect-[3/4] w-full rounded-md object-cover ring-1 ring-white/30"
                    />
                    <span className="mt-2 block text-center text-[11px] font-bold uppercase tracking-wider text-[var(--gold)] opacity-0 transition group-hover:opacity-100">
                      View details
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
          <div className="gold-rule h-[3px]" />
        </section>

        <div className="bg-[var(--gold)] text-[var(--navy)]">
          <p className="mx-auto max-w-7xl px-4 py-3 text-center text-[clamp(0.72rem,2.6vw,1rem)] font-extrabold tracking-[0.22em] sm:px-6">
            EARN <span aria-hidden="true">•</span> MANAGE <span aria-hidden="true">•</span> SAVE{' '}
            <span aria-hidden="true">•</span> INVEST <span aria-hidden="true">•</span> MULTIPLY{' '}
            <span aria-hidden="true">•</span> LEAVE A LEGACY
          </p>
        </div>

        <section id="books" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[clamp(1.9rem,5vw,2.9rem)] font-bold leading-tight text-[var(--navy)]">
              Three books. One transformed life.
            </h2>
            <p className="mt-3 text-[var(--muted)]">
              Tap any cover to see the front and back and everything inside. Choose paperback
              or eBook — checkout takes a minute.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {BOOKS.map((book) => (
              <article
                key={book.id}
                className="card-shadow flex flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)]"
              >
                <button
                  type="button"
                  onClick={() => openDetail(book)}
                  aria-label={`View details: ${book.title}`}
                  className="group relative block bg-[var(--navy)]"
                >
                  <img
                    src={book.spread}
                    alt={`${book.title} — front and back cover`}
                    className="mx-auto aspect-[4/3] w-full object-contain p-4 transition duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[var(--gold)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--navy)]">
                    {book.badge}
                  </span>
                  <span className="absolute bottom-4 right-4 rounded-full bg-[var(--gold)] px-3 py-1.5 text-xs font-extrabold text-[var(--navy)] opacity-0 transition group-hover:opacity-100">
                    See front &amp; back
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-[1.45rem] font-bold leading-snug text-[var(--navy)]">
                    {book.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold italic text-[var(--gold-deep)]">
                    {book.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{book.hook}</p>

                  <ul className="mt-4 space-y-2 text-sm">
                    {book.points.slice(0, 4).map((p) => (
                      <li key={p} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]" strokeWidth={3} />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => openDetail(book)}
                    className="mt-3 self-start text-sm font-bold text-[var(--navy)] underline decoration-[var(--gold)] decoration-2 underline-offset-4 hover:text-[var(--gold-deep)]"
                  >
                    See all 6 chapters of insight
                  </button>

                  <div className="mt-5 flex items-end gap-5 border-t border-[var(--line)] pt-4">
                    <p className="leading-tight">
                      <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">Paperback</span>
                      <span className="font-display text-2xl font-bold text-[var(--navy)]">{naira(CONFIG.prices.paperback)}</span>
                    </p>
                    <p className="leading-tight">
                      <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">eBook</span>
                      <span className="font-display text-2xl font-bold text-[var(--navy)]">{naira(CONFIG.prices.ebook)}</span>
                    </p>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => addToCart(book.id, 'paperback')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--navy)] px-3 py-3 text-sm font-extrabold text-white transition hover:bg-[var(--navy-3)]"
                    >
                      <ShoppingBag className="h-4 w-4" /> Buy Paperback
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(book.id, 'ebook')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[var(--navy)] px-3 py-3 text-sm font-extrabold text-[var(--navy)] transition hover:border-[var(--gold)] hover:bg-[var(--gold)]"
                    >
                      <Download className="h-4 w-4" /> Add eBook
                    </button>
                  </div>
                  <a
                    href={book.selar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center justify-center gap-1.5 text-sm font-bold text-[var(--emerald)] hover:underline"
                  >
                    <ZapIcon /> Instant checkout on Selar <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="bundle" className="emerald-texture text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--gold)]">
                <Sparkles className="h-4 w-4" /> Best Value — Complete Trilogy
              </p>
              <h2 className="font-display mt-4 text-[clamp(2rem,5.5vw,3.2rem)] font-bold leading-tight">
                Get all three books. <span className="italic text-[var(--gold)]">Save more, grow faster.</span>
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-white/85">
                Money wisdom, biblical wealth and mastery of time — the full journey in one
                order. Keep the set, or gift copies to people you are raising.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-semibold">
                {BOOKS.map((b) => (
                  <li key={b.id} className="flex gap-2">
                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--gold)]" />
                    <span>{b.title}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 grid max-w-lg gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/75">All 3 Paperbacks</p>
                  <p className="mt-1">
                    <span className="font-display text-3xl font-bold text-[var(--gold)]">{naira(CONFIG.prices.bundlePaperback)}</span>{' '}
                    <s className="text-white/60">{naira(CONFIG.prices.bundlePaperbackWas)}</s>
                  </p>
                  <button
                    type="button"
                    onClick={() => addToCart(BUNDLE.id, 'paperback')}
                    className="mt-3 w-full rounded-full bg-[var(--gold)] px-4 py-3 text-sm font-extrabold text-[var(--navy)] transition hover:bg-white"
                  >
                    Add Paperback Bundle
                  </button>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/75">All 3 eBooks</p>
                  <p className="mt-1">
                    <span className="font-display text-3xl font-bold text-[var(--gold)]">{naira(CONFIG.prices.bundleEbook)}</span>{' '}
                    <s className="text-white/60">{naira(CONFIG.prices.bundleEbookWas)}</s>
                  </p>
                  <button
                    type="button"
                    onClick={() => addToCart(BUNDLE.id, 'ebook')}
                    className="mt-3 w-full rounded-full border-2 border-[var(--gold)] px-4 py-3 text-sm font-extrabold text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[var(--navy)]"
                  >
                    Add eBook Bundle
                  </button>
                </div>
              </div>
              <a
                href={CONFIG.selarStore}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--gold)] hover:underline"
              >
                Or buy the bundle instantly on Selar <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="card-shadow rounded-3xl bg-[var(--cream)] p-6 text-[var(--ink)] sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--gold-deep)]">
                Inside the trilogy
              </p>
              <div className="mt-4 divide-y divide-[var(--line)]">
                {BOOKS.map((book, i) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => openDetail(book)}
                    aria-label={`View details: ${book.title}`}
                    className="group flex w-full items-center gap-4 py-4 text-left"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--navy)] text-base font-bold text-[var(--gold)]">
                      {['I', 'II', 'III'][i]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-display block text-lg font-bold leading-snug text-[var(--navy)]">
                        {book.title}
                      </span>
                      <span className="mt-0.5 block text-xs font-bold uppercase tracking-wider text-[var(--gold-deep)]">
                        {book.badge}
                      </span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-[var(--muted)] transition group-hover:translate-x-1 group-hover:text-[var(--emerald)]" />
                  </button>
                ))}
              </div>
              <p className="save-note mt-2 rounded-2xl px-4 py-3 text-center text-sm font-extrabold text-[var(--emerald-2)]">
                You save {naira(CONFIG.prices.bundlePaperbackWas - CONFIG.prices.bundlePaperback)} on
                paperbacks · {naira(CONFIG.prices.bundleEbookWas - CONFIG.prices.bundleEbook)} on eBooks
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[clamp(1.9rem,5vw,2.9rem)] font-bold leading-tight text-[var(--navy)]">
              Who these books are for
            </h2>
            <p className="mt-3 text-[var(--muted)]">
              If any of these sound like you, one of these books was written with you in mind.
            </p>
          </div>
          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHO_FOR.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--navy)] text-[var(--gold)]">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-4 text-xl font-bold text-[var(--navy)]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="navy-texture text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:py-20">
            <div>
              <figure className="w-44 overflow-hidden rounded-3xl border-2 border-[var(--gold)] bg-[var(--navy-2)] p-1.5 shadow-2xl sm:w-52">
                <img
                  src="/author/StephenSakoPix.png"
                  alt={`${CONFIG.authorName} — portrait`}
                  className="aspect-[2/3] w-full rounded-2xl object-cover"
                />
                <figcaption className="pt-2.5 pb-1 text-center text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--gold)]">
                  {CONFIG.authorName}
                </figcaption>
              </figure>
              <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.28em] text-[var(--gold)]">
                About the Author
              </p>
              <h2 className="font-display mt-3 text-[clamp(2rem,5.5vw,3.2rem)] font-bold leading-tight">
                Pastor Stephen <span className="italic text-[var(--gold)]">Sako</span>
              </h2>
              <div className="gold-rule mt-6 h-[3px] w-40" />
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold ring-1 ring-white/20">
                <Sparkles className="h-4 w-4 text-[var(--gold)]" />
                Founder &amp; Visionary, The Transformers International
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  'Christian Faith', 'Personal Development', 'Financial Intelligence',
                  'Leadership', 'Relationships', 'Family Life', 'Time Management',
                  'Purpose Discovery',
                ].map((t) => (
                  <span key={t} className="rounded-full border border-gold-soft px-3 py-1.5 text-xs font-bold text-[var(--gold)]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="leading-relaxed text-white/90">
                Pastor Stephen Sako is a Nigerian pastor, author, teacher, transformational
                leader, and passionate advocate of knowledge-driven living. He is deeply
                committed to inspiring individuals, transforming minds, developing leaders,
                and equipping people with the knowledge and principles they need to live
                purposeful, productive, and meaningful lives.
              </p>
              <p className="mt-4 leading-relaxed text-white/90">
                His writings cut across Christian faith and spirituality, personal development,
                financial intelligence, leadership, relationships, family life, time management,
                purpose discovery, and transformational living — bridging the gap between
                knowledge and application through practical teachings, biblical insights and
                relatable everyday experiences.
              </p>
              <p className="mt-4 leading-relaxed text-white/90">
                Through <strong className="text-[var(--gold)]">The Transformers International</strong>,
                he is raising a generation of spiritually grounded, intellectually developed,
                purpose-driven and socially responsible individuals. He believes that knowledge
                is a powerful instrument of transformation, that time is one of life’s greatest
                assets, and that every individual has the potential to make a lasting difference.
              </p>
              <figure className="mt-8 rounded-3xl bg-white/[0.07] p-6 ring-1 ring-white/15 sm:p-8">
                <Quote className="h-8 w-8 text-[var(--gold)]" />
                <blockquote className="font-display mt-3 text-[clamp(1.25rem,3.4vw,1.7rem)] italic leading-snug">
                  “Transformation begins with knowledge, develops through intentional action,
                  and finds its greatest expression in a life of purpose, service, and lasting
                  impact.”
                </blockquote>
                <figcaption className="mt-4 text-sm font-bold uppercase tracking-wider text-[var(--gold)]">
                  — {CONFIG.authorName}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="how-to-buy" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[clamp(1.9rem,5vw,2.9rem)] font-bold leading-tight text-[var(--navy)]">
              How buying works
            </h2>
            <p className="mt-3 text-[var(--muted)]">Three simple steps — no account, no stress.</p>
          </div>
          <ol className="mt-11 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: '1. Choose your book',
                text: 'Pick a single title or the complete trilogy, in paperback or eBook, and add it to your cart.',
              },
              {
                icon: Banknote,
                title: '2. Pay your way',
                text: 'Pay instantly on Selar, transfer to the bank account shown at checkout, or order on WhatsApp.',
              },
              {
                icon: BadgeCheck,
                title: '3. Receive & read',
                text: 'eBooks are delivered after payment. Paperbacks are processed for delivery once your order is confirmed.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="card-shadow rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-7 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--gold)] text-[var(--navy)]">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="font-display mt-4 text-xl font-bold text-[var(--navy)]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm font-semibold text-[var(--muted)]">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--emerald)]" />
            Secure payment on Selar, or verified bank transfer with WhatsApp confirmation.
          </p>
        </section>

        <section id="faq" className="tabs-bar border-y border-[var(--line)]">
          <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
            <h2 className="font-display text-center text-[clamp(1.9rem,5vw,2.9rem)] font-bold leading-tight text-[var(--navy)]">
              Frequently asked questions
            </h2>
            <div className="mt-10 space-y-3">
              {FAQS.map((faq, i) => {
                const open = openFaq === i
                return (
                  <div key={faq.q} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-[var(--navy)]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-[var(--gold-deep)] transition ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && (
                      <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--muted)]">{faq.a}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="navy-texture text-white">
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-20">
            <h2 className="font-display text-[clamp(2rem,6vw,3.4rem)] font-bold leading-tight">
              Your next level starts with{' '}
              <span className="italic text-[var(--gold)]">what you know.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/85">
              Order a single book from {naira(CONFIG.prices.ebook)}, or take the complete
              trilogy and save. Your future self will thank you for starting today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#books"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-7 py-3.5 font-extrabold text-[var(--navy)] transition hover:bg-[var(--gold-deep)] hover:text-white"
              >
                <BookOpen className="h-5 w-5" /> Order Your Books
              </a>
              <a
                href={waLink(GENERIC_WA_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-7 py-3.5 font-extrabold text-[#06351b] transition hover:brightness-110"
              >
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#04102a] text-white">
        <div className="mx-auto max-w-7xl px-4 pb-28 pt-12 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="font-display text-2xl font-bold">
                Stephen Sako <span className="italic text-[var(--gold)]">Books</span>
              </p>
              <p className="mt-1 text-sm text-white/70">
                {CONFIG.authorName} · The Transformers International
              </p>
              <a
                href={`mailto:${CONFIG.email}`}
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)] hover:underline"
              >
                <Mail className="h-4 w-4" /> {CONFIG.email}
              </a>
            </div>
            <nav className="flex flex-wrap gap-2.5" aria-label="Social media">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-bold transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
                >
                  <Icon className="h-5 w-5" /> {label}
                </a>
              ))}
            </nav>
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {CONFIG.authorName}. All rights reserved.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
              <a href="#books" className="hover:text-[var(--gold)]">Books</a>
              <a href="#bundle" className="hover:text-[var(--gold)]">Bundle</a>
              <a href={CONFIG.selarStore} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)]">
                Selar Store
              </a>
              <a href="#faq" className="hover:text-[var(--gold)]">FAQ</a>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={waLink(GENERIC_WA_MSG)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#25d366] py-3.5 pl-4 pr-5 font-extrabold text-[#06351b] shadow-2xl transition hover:brightness-110"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="hidden sm:inline">Order on WhatsApp</span>
      </a>

      {cartOpen && (
        <div
          className="overlay-scrim fixed inset-0 z-50 overflow-y-auto pt-[max(1rem,var(--safe-area-inset-top))]"
          role="dialog"
          aria-modal="true"
          aria-label="Your cart"
          onClick={(e) => { if (e.target === e.currentTarget) setCartOpen(false) }}
        >
          <div className="flex min-h-full items-stretch justify-end">
            <div className="flex w-full max-w-md flex-col bg-[var(--cream)] shadow-2xl">
              <div className="flex items-center justify-between bg-[var(--navy)] px-5 py-4 text-white">
                <h2 className="font-display text-xl font-bold">
                  Your Cart {cartCount > 0 && <span className="text-[var(--gold)]">({cartCount})</span>}
                </h2>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close cart"
                  className="rounded-full border border-white/25 p-2 transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
                  <ShoppingCart className="h-12 w-12 text-[var(--gold-deep)]" />
                  <p className="font-display mt-4 text-xl font-bold text-[var(--navy)]">Your cart is empty</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">Add a book and it will appear here, ready for checkout.</p>
                  <a
                    href="#books"
                    onClick={() => setCartOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-6 py-3 font-extrabold text-white transition hover:bg-[var(--navy-3)]"
                  >
                    <BookOpen className="h-5 w-5" /> Browse the Books
                  </a>
                </div>
              ) : (
                <>
                  <ul className="flex-1 divide-y divide-[var(--line)] overflow-y-auto px-5">
                    {cart.map((line) => {
                      const book = BOOKS.find((b) => b.id === line.id)
                      return (
                        <li key={line.key} className="flex gap-4 py-4">
                          {book ? (
                            <img src={book.cover} alt={`${book.title} — front cover`} className="h-20 w-14 shrink-0 rounded object-cover ring-1 ring-[var(--line)]" />
                          ) : (
                            <span className="flex h-20 w-14 shrink-0 items-center justify-center rounded bg-[var(--emerald)] text-[var(--gold)]">
                              <Package className="h-7 w-7" />
                            </span>
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="font-bold leading-snug text-[var(--navy)] [overflow-wrap:anywhere]">
                              {itemTitle(line.id)}
                            </p>
                            <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-[var(--gold-deep)]">
                              {formatLabel(line.format)} · {naira(unitPrice(line.id, line.format))} each
                            </p>
                            <div className="mt-2.5 flex items-center justify-between gap-3">
                              <div className="flex items-center rounded-full border border-[var(--line)] bg-white">
                                <button
                                  type="button"
                                  onClick={() => changeQty(line.key, -1)}
                                  aria-label={`Decrease quantity of ${itemTitle(line.id)} ${formatLabel(line.format)}`}
                                  className="p-2 text-[var(--navy)] transition hover:text-[var(--gold-deep)]"
                                >
                                  <Minus className="h-4 w-4" />
                                </button>
                                <span className="min-w-7 text-center font-extrabold" aria-label={`Quantity ${line.qty}`}>
                                  {line.qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => changeQty(line.key, 1)}
                                  aria-label={`Increase quantity of ${itemTitle(line.id)} ${formatLabel(line.format)}`}
                                  className="p-2 text-[var(--navy)] transition hover:text-[var(--gold-deep)]"
                                >
                                  <Plus className="h-4 w-4" />
                                </button>
                              </div>
                              <p className="font-display text-lg font-bold text-[var(--navy)]">
                                {naira(unitPrice(line.id, line.format) * line.qty)}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeLine(line.key)}
                            aria-label={`Remove ${itemTitle(line.id)} ${formatLabel(line.format)} from cart`}
                            className="self-start rounded-full p-1.5 text-[var(--muted)] transition hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </li>
                      )
                    })}
                  </ul>

                  <div className="border-t border-[var(--line)] bg-[var(--surface)] px-5 py-5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[var(--muted)]">Total</span>
                      <span className="font-display text-3xl font-bold text-[var(--navy)]">{naira(cartTotal)}</span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Delivery for paperbacks is confirmed with you at checkout.
                    </p>
                    <button
                      type="button"
                      onClick={() => openCheckout('whatsapp')}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 py-4 font-extrabold text-[var(--navy)] transition hover:bg-[var(--gold-deep)] hover:text-white"
                    >
                      Checkout <ArrowRight className="h-5 w-5" />
                    </button>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-bold">
                      <button type="button" onClick={() => openCheckout('whatsapp')} className="rounded-full border border-[var(--line)] bg-white px-2 py-2.5 text-[var(--navy)] transition hover:border-[#25d366]">
                        WhatsApp
                      </button>
                      <button type="button" onClick={() => openCheckout('bank')} className="rounded-full border border-[var(--line)] bg-white px-2 py-2.5 text-[var(--navy)] transition hover:border-[var(--gold-deep)]">
                        Bank Transfer
                      </button>
                      <button type="button" onClick={() => openCheckout('selar')} className="rounded-full border border-[var(--line)] bg-white px-2 py-2.5 text-[var(--navy)] transition hover:border-[var(--emerald)]">
                        Selar
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCartOpen(false)}
                      className="mt-3 w-full py-1 text-sm font-bold text-[var(--navy)] underline decoration-[var(--gold)] decoration-2 underline-offset-4"
                    >
                      Continue shopping
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {checkoutOpen && (
        <div
          className="overlay-scrim fixed inset-0 z-50 overflow-y-auto px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Checkout"
          onClick={(e) => { if (e.target === e.currentTarget) setCheckoutOpen(false) }}
        >
          <div className="flex min-h-full items-center justify-center">
            <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-[var(--cream)] shadow-2xl">
              <div className="flex items-center justify-between bg-[var(--navy)] px-5 py-4 text-white">
                <h2 className="font-display text-xl font-bold">Checkout</h2>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  aria-label="Close checkout"
                  className="rounded-full border border-white/25 p-2 transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <ShoppingCart className="mx-auto h-11 w-11 text-[var(--gold-deep)]" />
                  <p className="font-display mt-4 text-xl font-bold text-[var(--navy)]">Nothing to check out yet</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">Add a book to your cart first.</p>
                  <a
                    href="#books"
                    onClick={() => setCheckoutOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-6 py-3 font-extrabold text-white"
                  >
                    <BookOpen className="h-5 w-5" /> Browse the Books
                  </a>
                </div>
              ) : (
                <div className="px-5 py-5">
                  <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
                    <ul className="space-y-1.5 text-sm">
                      {cart.map((l) => (
                        <li key={l.key} className="flex justify-between gap-3">
                          <span className="[overflow-wrap:anywhere]">
                            {itemTitle(l.id)}{' '}
                            <span className="font-semibold text-[var(--muted)]">
                              ({formatLabel(l.format)}) ×{l.qty}
                            </span>
                          </span>
                          <span className="shrink-0 font-bold">{naira(unitPrice(l.id, l.format) * l.qty)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex justify-between border-t border-[var(--line)] pt-3">
                      <span className="font-bold text-[var(--muted)]">Total to pay</span>
                      <span className="font-display text-2xl font-bold text-[var(--navy)]">{naira(cartTotal)}</span>
                    </div>
                  </div>

                  <div className="tabs-bar mt-5 grid grid-cols-3 gap-1 rounded-full p-1" role="tablist" aria-label="Payment method">
                    {[
                      { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
                      { id: 'bank', label: 'Bank Transfer', icon: Landmark },
                      { id: 'selar', label: 'Selar', icon: CreditCard },
                    ].map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={checkoutTab === id}
                        onClick={() => setCheckoutTab(id)}
                        className={`flex items-center justify-center gap-1.5 rounded-full px-2 py-2.5 text-[13px] font-extrabold transition sm:text-sm ${
                          checkoutTab === id
                            ? 'bg-[var(--navy)] text-[var(--gold)] shadow'
                            : 'text-[var(--navy)] hover:bg-white/70'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{label}</span>
                      </button>
                    ))}
                  </div>

                  {checkoutTab === 'whatsapp' && (
                    <div className="mt-5">
                      <p className="text-sm text-[var(--muted)]">
                        Tell us who is ordering, then tap the button — WhatsApp opens with your
                        full order already written. Just press send.
                      </p>
                      <div className="mt-4 space-y-3">
                        <label className="block">
                          <span className="text-sm font-bold text-[var(--navy)]">Your name</span>
                          <input
                            type="text"
                            value={buyer.name}
                            onChange={(e) => setBuyer({ ...buyer, name: e.target.value })}
                            placeholder="e.g. Grace Adeyemi"
                            autoComplete="name"
                            className="field mt-1.5 w-full rounded-xl px-4 py-3"
                          />
                        </label>
                        <label className="block">
                          <span className="text-sm font-bold text-[var(--navy)]">Phone number</span>
                          <input
                            type="tel"
                            value={buyer.phone}
                            onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })}
                            placeholder="e.g. 0803 000 0000"
                            autoComplete="tel"
                            className="field mt-1.5 w-full rounded-xl px-4 py-3"
                          />
                        </label>
                        <label className="block">
                          <span className="text-sm font-bold text-[var(--navy)]">City / delivery location</span>
                          <input
                            type="text"
                            value={buyer.city}
                            onChange={(e) => setBuyer({ ...buyer, city: e.target.value })}
                            placeholder="e.g. Abuja"
                            autoComplete="address-level2"
                            className="field mt-1.5 w-full rounded-xl px-4 py-3"
                          />
                        </label>
                      </div>
                      <a
                        href={waLink(whatsappOrderMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-4 font-extrabold text-[#06351b] transition hover:brightness-110"
                      >
                        <MessageCircle className="h-5 w-5" /> Send Order on WhatsApp — {naira(cartTotal)}
                      </a>
                    </div>
                  )}

                  {checkoutTab === 'bank' && (
                    <div className="mt-5">
                      <p className="text-sm text-[var(--muted)]">
                        Transfer <strong className="text-[var(--navy)]">{naira(cartTotal)}</strong> to
                        the account below, then send your proof on WhatsApp.
                      </p>
                      <dl className="mt-4 space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
                        <div>
                          <dt className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">Bank</dt>
                          <dd className="font-display text-lg font-bold text-[var(--navy)]">{CONFIG.bank.bankName}</dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">Account Name</dt>
                          <dd className="font-display text-lg font-bold text-[var(--navy)] [overflow-wrap:anywhere]">{CONFIG.bank.accountName}</dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">Account Number</dt>
                          <dd className="mt-1.5 flex gap-2">
                            <input
                              type="text"
                              readOnly
                              value={CONFIG.bank.accountNumber}
                              aria-label="Bank account number"
                              onFocus={(e) => e.target.select()}
                              className="field min-w-0 flex-1 rounded-xl px-4 py-3 font-mono text-lg font-bold tracking-widest text-[var(--navy)]"
                            />
                            <button
                              type="button"
                              onClick={copyAccountNumber}
                              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-extrabold transition ${
                                copied
                                  ? 'bg-[var(--emerald)] text-white'
                                  : 'bg-[var(--navy)] text-[var(--gold)] hover:bg-[var(--navy-3)]'
                              }`}
                            >
                              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                              {copied ? 'Copied!' : 'Copy'}
                            </button>
                          </dd>
                        </div>
                      </dl>
                      {copied && (
                        <p className="mt-2 text-sm font-bold text-[var(--emerald)]" role="status">
                          Account number copied — paste it in your banking app.
                        </p>
                      )}
                      <a
                        href={waLink(bankProofMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-4 text-center font-extrabold text-[#06351b] transition hover:brightness-110"
                      >
                        <MessageCircle className="h-5 w-5 shrink-0" /> I have paid, send proof on WhatsApp
                      </a>
                    </div>
                  )}

                  {checkoutTab === 'selar' && (
                    <div className="mt-5">
                      <p className="text-sm text-[var(--muted)]">
                        Pay instantly and securely on Selar with card or transfer. Tap an item to
                        complete its purchase:
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {cart.map((l) => (
                          <li key={l.key}>
                            <a
                              href={itemSelar(l.id)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5 transition hover:border-[var(--emerald)]"
                            >
                              <span className="min-w-0">
                                <span className="block font-bold leading-snug text-[var(--navy)] [overflow-wrap:anywhere]">
                                  {itemTitle(l.id)}
                                </span>
                                <span className="text-xs font-semibold text-[var(--muted)]">
                                  {formatLabel(l.format)} ×{l.qty} · {naira(unitPrice(l.id, l.format) * l.qty)}
                                </span>
                              </span>
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--emerald)] px-3.5 py-2 text-sm font-extrabold text-white">
                                Pay <ExternalLink className="h-3.5 w-3.5" />
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={CONFIG.selarStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-6 py-4 font-extrabold text-[var(--gold)] transition hover:bg-[var(--navy-3)]"
                      >
                        <Smartphone className="h-5 w-5" /> Open the Selar Store
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {detail && (
        <div
          className="overlay-scrim fixed inset-0 z-50 overflow-y-auto px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Book details: ${detail.title}`}
          onClick={(e) => { if (e.target === e.currentTarget) setDetail(null) }}
        >
          <div className="flex min-h-full items-center justify-center">
            <div className="w-full max-w-3xl overflow-hidden rounded-3xl bg-[var(--cream)] shadow-2xl">
              <div className="flex items-start justify-between gap-4 bg-[var(--navy)] px-5 py-4 text-white">
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--gold)]">
                    {detail.badge}
                  </p>
                  <h2 className="font-display mt-1 text-[clamp(1.3rem,4.5vw,1.9rem)] font-bold leading-tight">
                    {detail.title}
                  </h2>
                  <p className="mt-1 text-sm font-semibold italic text-white/80">{detail.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setDetail(null)}
                  aria-label="Close book details"
                  className="shrink-0 rounded-full border border-white/25 p-2 transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="px-5 py-5">
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Cover view">
                  {[
                    { id: 'spread', label: 'Front & Back' },
                    { id: 'front', label: 'Front Cover' },
                    ...(detail.alternateCover
                      ? [{ id: 'alternate', label: 'Alternate Cover' }]
                      : []),
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={detailView === t.id}
                      onClick={() => setDetailView(t.id)}
                      className={`rounded-full px-4 py-2 text-sm font-extrabold transition ${
                        detailView === t.id
                          ? 'bg-[var(--navy)] text-[var(--gold)]'
                          : 'border border-[var(--line)] bg-white text-[var(--navy)] hover:border-[var(--gold-deep)]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex justify-center rounded-2xl bg-[var(--navy)] p-3 sm:p-5">
                  {detailView === 'spread' && (
                    <img
                      src={detail.spread}
                      alt={`${detail.title} — front and back cover spread`}
                      className="max-h-[calc(100dvh-var(--safe-area-inset-top)-16rem)] w-auto max-w-full rounded object-contain"
                    />
                  )}
                  {detailView === 'front' && (
                    <img
                      src={detail.cover}
                      alt={`${detail.title} — front cover`}
                      className="max-h-[calc(100dvh-var(--safe-area-inset-top)-16rem)] w-auto max-w-full rounded object-contain"
                    />
                  )}
                  {detailView === 'alternate' && detail.alternateCover && (
                    <img
                      src={detail.alternateCover}
                      alt={`${detail.title} — alternate green front cover`}
                      className="max-h-[calc(100dvh-var(--safe-area-inset-top)-16rem)] w-auto max-w-full rounded object-contain"
                    />
                  )}
                </div>

                <p className="mt-5 leading-relaxed text-[var(--muted)]">{detail.hook}</p>

                <h3 className="font-display mt-6 text-xl font-bold text-[var(--navy)]">
                  Inside this book
                </h3>
                <ul className="mt-3 grid gap-2.5 text-sm sm:grid-cols-2">
                  {detail.points.map((p) => (
                    <li key={p} className="flex gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]" strokeWidth={3} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => addToCart(detail.id, 'paperback')}
                    className="flex items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-5 py-4 font-extrabold text-white transition hover:bg-[var(--navy-3)]"
                  >
                    <ShoppingBag className="h-5 w-5" /> Buy Paperback — {naira(CONFIG.prices.paperback)}
                  </button>
                  <button
                    type="button"
                    onClick={() => addToCart(detail.id, 'ebook')}
                    className="flex items-center justify-center gap-2 rounded-full border-2 border-[var(--navy)] px-5 py-4 font-extrabold text-[var(--navy)] transition hover:border-[var(--gold)] hover:bg-[var(--gold)]"
                  >
                    <Download className="h-5 w-5" /> Add eBook — {naira(CONFIG.prices.ebook)}
                  </button>
                </div>
                <a
                  href={detail.selar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center justify-center gap-1.5 py-1 text-sm font-bold text-[var(--emerald)] hover:underline"
                >
                  Instant checkout on Selar <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ZapIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" />
    </svg>
  )
}
