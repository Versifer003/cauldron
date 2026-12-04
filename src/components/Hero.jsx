import { motion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { images } from '../content'
import { Button, Photo } from './ui'
import { Dust, Snitch } from './Magic'

const spell = [0.22, 1, 0.36, 1]
const rise = (d) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: spell, delay: d } })

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden bg-night text-cream lg:items-center">
      <motion.div className="absolute inset-0" initial={{ scale: 1.04 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: spell }}>
        <Photo image={images.hero} eager fetchPriority="high" className="object-[60%_center]" />
      </motion.div>
      {/* a neutral shade so the type sits on calm dark space; the photo keeps its own colour on the right */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(27,17,14,0.94)_0%,rgba(27,17,14,0.8)_38%,rgba(27,17,14,0.2)_72%,rgba(27,17,14,0.3)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night/80 to-transparent" />
      <Dust count={18} />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-16 md:px-8 md:pt-32 md:pb-24">
        {/* Below lg the snitch takes its own row above the text, so it can never cover it; from lg it floats over the shelves. */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: spell, delay: 0.6 }}
          className="pointer-events-none mb-6 ml-auto w-20 sm:w-24 lg:absolute lg:top-1/4 lg:right-12 lg:mb-0 lg:w-40 xl:right-20"
        >
          <Snitch />
        </motion.div>
        <div className="max-w-2xl">
          <motion.p {...rise(0.1)} className="flex items-center gap-3 text-sm text-cream/70">
            <span className="h-px w-8 bg-gold/70" />
            Odisha's first Harry Potter themed café
          </motion.p>

          <h1 className="mt-6 font-display leading-[1.02] font-medium">
            <motion.span {...rise(0.16)} className="block text-[clamp(2.5rem,6vw,4.75rem)] text-balance">
              Not all those who wander are lost
            </motion.span>
            <motion.span {...rise(0.22)} className="mt-3 block text-[clamp(1.6rem,3.2vw,2.6rem)] font-medium text-balance text-gold">
              Some are just looking for a little magic
            </motion.span>
          </h1>

          <motion.p {...rise(0.28)} className="mt-6 max-w-[34rem] text-lg leading-relaxed text-cream/75">
            From creamy bubble teas to warm bun maska, discover a cozy little corner where every visit feels like stepping into another world.
          </motion.p>

          <motion.div {...rise(0.34)} className="mt-10 flex flex-wrap gap-3">
            <Button href="#menu">Explore our menu</Button>
            <Button href="#find-us" variant="ghost">Find our café</Button>
          </motion.div>
        </div>
      </div>

      <a href="#story" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm text-cream/55 transition-colors hover:text-cream lg:flex">
        Step inside <ArrowDown size={16} strokeWidth={1.5} />
      </a>
    </section>
  )
}
