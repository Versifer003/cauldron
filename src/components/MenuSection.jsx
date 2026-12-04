import { ArrowUpRight } from 'lucide-react'
import { business, menu } from '../content'
import { Button, Photo, Reveal, SectionTitle, WhatsAppIcon } from './ui'

// Each category: a picture, its wizarding name, its plain name, one line, and its items once supplied.
function Category({ c, layout, sizes }) {
  return (
    <article className={`group relative overflow-hidden ${layout}`}>
      <Photo image={c.image} sizes={sizes} zoom className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/70 to-night/0" />
      <div className="relative flex h-full flex-col justify-end p-6 md:p-8">
        <p className="text-sm text-cream/60 tabular-nums">{c.no} · {c.plain}</p>
        <h3 className="mt-2 font-display text-[clamp(2rem,3vw,2.75rem)] leading-none font-medium text-cream">{c.magical}</h3>
        <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-cream/75">{c.line}</p>
        {c.items.length > 0 && (
          <ul className="mt-4 space-y-2 text-[0.9375rem] text-cream/90">
            {c.items.map((it) => (
              <li key={it.name} className="flex items-baseline gap-3">
                <span>{it.name}</span>
                <span className="flex-1 border-b border-dotted border-cream/25" />
                {it.price && <span className="text-gold tabular-nums">{it.price}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export default function MenuSection() {
  const [boba, coffee, bun, dessert] = menu
  return (
    <section id="menu" className="relative bg-forest py-24 text-cream md:py-32" aria-labelledby="menu-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle
          tone="light"
          eyebrow="The menu"
          title={<span id="menu-title">Concoctions from our kitchen</span>}
          sub="A little sweetness, a little comfort, and a whole lot of flavour"
        />

        {/* asymmetric spread: one tall feature, two stacked, one wide band */}
        <div className="mt-12 grid gap-4 md:grid-cols-12">
          <Reveal className="md:col-span-7 md:row-span-2">
            <Category c={boba} layout="h-[30rem] md:h-full md:min-h-[40rem]" sizes="(min-width: 768px) 58vw, 100vw" />
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.06}>
            <Category c={coffee} layout="h-96 md:h-[19.5rem]" sizes="(min-width: 768px) 42vw, 100vw" />
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.12}>
            <Category c={bun} layout="h-96 md:h-[19.5rem]" sizes="(min-width: 768px) 42vw, 100vw" />
          </Reveal>
          <Reveal className="md:col-span-12" delay={0.06}>
            <Category c={dessert} layout="h-96 md:h-80" sizes="100vw" />
          </Reveal>
        </div>

        <Reveal className="mt-12 flex flex-col items-start gap-6 border-t border-cream/10 pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-[0.9375rem] leading-relaxed text-cream/70">
            The full menu with prices is coming to this page soon. Until then, see what's new on Instagram, or order ahead on WhatsApp.
            <span className="mt-2 block text-sm text-cream/45">Photos are illustrative</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="#order">
              <WhatsAppIcon size={16} /> Order ahead
            </Button>
            <Button href={business.instagramUrl} external variant="ghost">
              Discover our menu <ArrowUpRight size={16} strokeWidth={1.5} />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
