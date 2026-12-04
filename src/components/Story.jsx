import { images } from '../content'
import { Bubbles, Photo, Reveal } from './ui'

export default function Story() {
  return (
    <section id="story" className="paper relative overflow-hidden py-24 md:py-32" aria-labelledby="story-title">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
        {/* photo column: offset hairline frame + a pinned polaroid */}
        <Reveal className="relative mb-12 lg:col-span-6 lg:mb-0">
          <div className="relative mr-6 md:mr-12">
            <div className="absolute -right-4 -bottom-4 h-full w-full border border-gold-ink/35 md:-right-6 md:-bottom-6" aria-hidden="true" />
            <div className="group relative aspect-[4/5] overflow-hidden">
              <Photo image={images.story} sizes="(min-width: 1024px) 45vw, 92vw" zoom />
            </div>
          </div>
          <figure className="absolute -bottom-12 -left-2 w-40 rotate-[-4deg] bg-cream p-2.5 pb-8 shadow-[0_8px_24px_rgba(48,35,30,0.18)] md:-left-8 md:w-52">
            <div className="aspect-square overflow-hidden">
              <Photo image={images.storyDetail} sizes="210px" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-2 text-center font-hand text-[0.6rem] whitespace-nowrap text-espresso/75 md:text-xs">a corner worth finding</figcaption>
          </figure>
        </Reveal>

        <div className="relative lg:col-span-6 lg:pl-6">
          <Reveal>
            <p className="text-sm text-espresso/60">Our story</p>
          </Reveal>
          <Reveal delay={0.04}>
            <h2 id="story-title" className="mt-3 font-display text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.04] font-medium text-balance text-espresso">
              <span className="block">A little place.</span> A whole lot of magic
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Bubbles className="mt-6 text-gold-ink" />
          </Reveal>

          <div className="mt-6 max-w-xl space-y-5 text-[1.0625rem] leading-[1.8] text-espresso/85">
            <Reveal as="p" delay={0.1} className="drop-cap">
              Some places are made for coffee. Some are made for conversations. And some are made for a little bit of magic.
            </Reveal>
            <Reveal as="p" delay={0.12}>
              Cauldron 9¾ brings together the enchanting world of wizardry and the simple joy of good food and great company.
            </Reveal>
            <Reveal as="p" delay={0.14}>
              Whether you're a lifelong Potterhead, a bubble tea enthusiast, or someone simply looking for a cozy place to unwind, there's always a little magic waiting for you here.
            </Reveal>
          </div>

          <Reveal delay={0.16}>
            <p className="mt-10 border-t border-espresso/10 pt-5 text-sm text-espresso/60">Est. 2024 · CDA Market Complex, Cuttack</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
