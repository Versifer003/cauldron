import { ArrowUp, MapPin, Phone } from 'lucide-react'
import { business, whatsapp } from '../content'
import { InstagramIcon, WhatsAppIcon } from './ui'

const YEAR = new Date().getFullYear()

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Our story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Find us', href: '#find-us' },
]

// The logo with bubbles rising out of the cauldron (still for reduced motion).
function Emblem() {
  return (
    <div className="relative h-24 w-24">
      {[{ l: '42%', d: '0s', s: 6 }, { l: '54%', d: '1.3s', s: 4 }, { l: '47%', d: '2.6s', s: 5 }].map((b, i) => (
        <span key={i} className="bubble absolute top-1 rounded-full bg-gold/80" style={{ left: b.l, width: b.s, height: b.s, animationDelay: b.d }} aria-hidden="true" />
      ))}
      <img src={`${import.meta.env.BASE_URL}brand/cauldron-logo-512.jpg`} alt="Cauldron 9¾ logo" className="h-24 w-24 rounded-full ring-1 ring-cream/15" loading="lazy" />
    </div>
  )
}

const item = 'inline-flex items-center gap-3 transition-colors duration-150 hover:text-cream'

export default function Footer() {
  return (
    // pb-24: room so the floating WhatsApp button never covers the last row
    <footer className="relative bg-night pt-20 pb-24 text-[0.9375rem] text-cream/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <Emblem />
          <p className="mt-6 font-display text-3xl font-medium text-cream">Cauldron 9¾</p>
          <p className="mt-2 max-w-xs font-display text-xl text-cream/70">Every corner has a story. Every sip has a little magic.</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="text-sm text-cream/45">Explore</p>
          <ul className="mt-4 space-y-2">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className={item}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="text-sm text-cream/45">Say hello</p>
          <ul className="mt-4 space-y-3">
            <li><a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className={item}><InstagramIcon size={16} /> {business.instagramHandle}</a></li>
            <li><a href={whatsapp()} target="_blank" rel="noopener noreferrer" className={item}><WhatsAppIcon size={16} /> WhatsApp</a></li>
            <li><a href={business.phoneHref} className={`${item} tabular-nums`}><Phone size={16} strokeWidth={1.5} /> {business.phoneDisplay}</a></li>
            <li className="inline-flex items-center gap-3"><MapPin size={16} strokeWidth={1.5} /> Cuttack, Odisha, India</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-cream/8 px-5 pt-8 text-sm text-cream/45 md:flex-row md:px-8">
        <p>© {YEAR} Cauldron 9¾. All rights reserved.</p>
        <a href="#home" className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-cream">
          Back to top <ArrowUp size={16} strokeWidth={1.5} />
        </a>
      </div>
    </footer>
  )
}
