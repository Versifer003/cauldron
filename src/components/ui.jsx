import { motion } from 'motion/react'
import { photo, srcSet } from '../content'

const spell = [0.22, 1, 0.36, 1]

// Scroll reveal: a short fade and 12px rise, once. MotionConfig reducedMotion="user" drops the travel.
export function Reveal({ as = 'div', delay = 0, y = 12, className, children, ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.5, ease: spell, delay: Math.min(delay, 0.24) }}
      {...rest}
    >
      {children}
    </M>
  )
}

// Section label: sentence case, small, muted. No caps, no tracking.
export function Eyebrow({ children, className = '' }) {
  return <p className={`text-sm ${className}`}>{children}</p>
}

const btn = {
  gold: 'bg-gold text-night hover:bg-[#d4b47c]',
  ghost: 'border border-cream/25 text-cream hover:border-cream/45 hover:bg-cream/5',
  ink: 'bg-espresso text-cream hover:bg-night',
  line: 'border border-espresso/25 text-espresso hover:border-espresso/45 hover:bg-espresso/5',
}
export function Button({ href, variant = 'gold', children, className = '', external, ...rest }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex h-12 items-center justify-center gap-2 px-6 text-[0.9375rem] font-medium transition-[background-color,border-color,transform] duration-150 ease-(--ease-spell) active:scale-[0.98] ${btn[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}

// Responsive photo; `zoom` adds a gentle hover zoom on the image inside its frame (parent needs `group`).
export function Photo({ image, sizes = '100vw', className = '', zoom, eager, ...rest }) {
  return (
    <img
      src={photo(image, 1200)}
      srcSet={srcSet(image)}
      sizes={sizes}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-full w-full object-cover ${zoom ? 'transition-transform duration-700 ease-(--ease-spell) group-hover:scale-[1.03]' : ''} ${className}`}
      {...rest}
    />
  )
}

// lucide-react v1 dropped brand icons; simple glyphs in the same 1.8 stroke style.
export function InstagramIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
    </svg>
  )
}
export function WhatsAppIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4Z" />
      <path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .5-.1.6l-.5.6c.6 1.1 1.4 1.9 2.5 2.5l.6-.5c.2-.2.4-.2.6-.1l1.5.6c.3.1.4.3.4.5v.5c0 .3-.1.6-.6.8-.6.3-1.6.4-2.8-.2a8.5 8.5 0 0 1-3.6-3.6C8.6 10.2 8.7 9.2 9 8.6Z" />
    </svg>
  )
}

// The signature: three bubbles rising out of the logo's cauldron, the one divider mark on the site.
export function Bubbles({ className = '' }) {
  return (
    <svg viewBox="0 0 40 24" className={`h-6 w-10 ${className}`} aria-hidden="true">
      <circle cx="10" cy="19" r="4" fill="currentColor" />
      <circle cx="21" cy="11" r="2.8" fill="currentColor" opacity="0.8" />
      <circle cx="29" cy="4" r="1.8" fill="currentColor" opacity="0.6" />
    </svg>
  )
}

export function SectionTitle({ eyebrow, title, sub, align = 'left', tone = 'dark', className = '' }) {
  const light = tone === 'light'
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && (
        <Reveal>
          <Eyebrow className={light ? 'text-cream/60' : 'text-espresso/60'}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={0.04}>
        <h2 className={`mt-3 font-display text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.04] font-medium text-balance ${light ? 'text-cream' : 'text-espresso'}`}>
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.08}>
          <p className={`mt-4 text-lg ${light ? 'text-cream/70' : 'text-espresso/70'}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  )
}
