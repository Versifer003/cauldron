import { testimonials } from '../content'
import { Bubbles, Reveal, SectionTitle } from './ui'

const Quote = ({ className = '' }) => (
  <svg viewBox="0 0 48 36" className={className} aria-hidden="true">
    <path fill="currentColor" d="M0 36V22C0 9 7 2 19 0l2 5c-7 2-10 6-10 13h9v18H0Zm27 0V22C27 9 34 2 46 0l2 5c-7 2-10 6-10 13h9v18H27Z" />
  </svg>
)

export default function Testimonials() {
  const [lead, ...rest] = testimonials
  return (
    <section className="paper relative py-24 md:py-32" aria-labelledby="love-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionTitle align="center" eyebrow="Customer love" title={<span id="love-title">Words from our visitors</span>} />
        <Reveal className="mt-5 flex justify-center"><Bubbles className="text-gold-ink" /></Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-8">
          {/* the lead quote, framed like a page from an old book */}
          <Reveal as="figure" className="antique-frame relative bg-parchment px-8 py-12 md:col-span-7 md:row-span-2 md:px-12 md:py-16">
            <Quote className="h-8 w-10 text-gold-ink/60" />
            <blockquote className="mt-6 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.15] font-medium text-espresso">
              {lead}
            </blockquote>
            <figcaption className="mt-8 text-sm text-espresso/60">A visitor</figcaption>
          </Reveal>

          {rest.map((q, i) => (
            <Reveal
              as="figure"
              key={q}
              delay={0.08 + i * 0.06}
              className={`relative border-l border-espresso/20 py-2 pl-7 md:col-span-5 ${i === 1 ? 'md:ml-10' : 'md:mt-6'}`}
            >
              <blockquote className="font-display text-[1.75rem] leading-snug font-medium text-espresso">{q}</blockquote>
              <figcaption className="mt-4 text-sm text-espresso/60">A visitor</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
