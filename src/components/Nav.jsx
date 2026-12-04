import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Phone, X } from 'lucide-react'
import { business, nav, whatsapp } from '../content'
import { WhatsAppIcon } from './ui'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 40)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    // underline the link of the section in the middle of the screen
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    nav.forEach(({ href }) => { const el = document.querySelector(href); if (el) io.observe(el) })
    return () => { removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-300 ease-(--ease-spell) ${
        scrolled || open ? 'bg-night/95 py-3 shadow-[0_1px_0_rgba(250,244,233,0.08)]' : 'bg-gradient-to-b from-night/70 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={`${import.meta.env.BASE_URL}brand/cauldron-logo-512.jpg`} alt="" className="h-10 w-10 rounded-full ring-1 ring-cream/15" />
          <span className="font-display text-2xl font-medium text-cream">Cauldron 9¾</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? 'true' : undefined}
              className="group relative py-1 text-[0.9375rem] text-cream/70 transition-colors duration-150 hover:text-cream aria-[current]:text-cream"
            >
              {l.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-(--ease-spell) group-aria-[current]:scale-x-100" />
            </a>
          ))}
          <a href="#find-us" className="inline-flex h-9 items-center border border-cream/25 px-4 text-[0.9375rem] text-cream transition-colors duration-150 hover:border-cream/45 hover:bg-cream/5">
            Visit the café
          </a>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center text-cream lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.16 } }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 flex flex-col justify-between bg-night px-6 pt-8 pb-10 lg:hidden"
          >
            <ul>
              {nav.map((l) => (
                <li key={l.href} className="border-b border-cream/8">
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-3xl text-cream">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="space-y-3">
              <a href="#find-us" onClick={() => setOpen(false)} className="flex h-12 items-center justify-center bg-gold text-[0.9375rem] font-medium text-night">
                Visit the café
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 border border-cream/20 text-[0.9375rem] text-cream">
                  <WhatsAppIcon size={16} /> WhatsApp
                </a>
                <a href={business.phoneHref} className="flex h-12 items-center justify-center gap-2 border border-cream/20 text-[0.9375rem] text-cream">
                  <Phone size={16} strokeWidth={1.5} /> Call
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
