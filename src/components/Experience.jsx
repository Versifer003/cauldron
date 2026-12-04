import { experience } from '../content'
import { Photo, Reveal } from './ui'

// Collage pinned to a 6-column grid on desktop (no holes); two-up on mobile.
// The last photo starts one column in, leaving a deliberate breath under the tall one.
const place = {
  0: 'col-span-1 row-span-2 md:col-start-1 md:col-span-2 md:row-start-1 md:row-span-4', // tall: Potterheads
  1: 'col-span-1 row-span-2 md:col-start-3 md:col-span-4 md:row-start-1 md:row-span-2', // wide: friends
  2: 'col-span-1 md:col-start-3 md:col-span-2 md:row-start-3 md:row-span-2', // square: boba
  3: 'col-span-1 md:col-start-5 md:col-span-2 md:row-start-3 md:row-span-2', // square: bun maska
  4: 'col-span-2 row-span-2 md:col-start-2 md:col-span-5 md:row-start-5 md:row-span-2', // wide: escape
}

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-burgundy py-24 text-cream md:py-32" aria-labelledby="exp-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal><p className="text-sm text-cream/60">The experience</p></Reveal>
            <Reveal delay={0.04}>
              <h2 id="exp-title" className="mt-3 font-display text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.04] font-medium text-balance">
                More than just a café
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-sm text-[1.0625rem] leading-[1.8] text-cream/75">
                It's the corner you drag your friends to, the drink you can't stop thinking about, and the hour that slips by while you're not looking.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <ul className="mt-8 border-l border-cream/15 pl-5 text-[0.9375rem] text-cream/70">
                {experience.map((e) => <li key={e.title} className="py-1.5">{e.title}</li>)}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="grid auto-rows-[9.5rem] grid-cols-2 gap-3 md:auto-rows-[7.5rem] md:grid-cols-6 md:gap-4 lg:col-span-8">
          {experience.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.05} className={place[i]}>
              <figure className="group relative h-full overflow-hidden bg-night">
                <Photo image={e.image} sizes="(min-width: 1024px) 40vw, 50vw" zoom />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 via-night/40 to-transparent p-4 pt-12 md:p-5 md:pt-16">
                  <span className="block font-display text-lg leading-tight font-medium md:text-2xl">{e.title}</span>
                  <span className="mt-1 hidden text-sm text-cream/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block">{e.note}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
