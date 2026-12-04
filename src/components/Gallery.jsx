import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { business, gallery, photo } from '../content'
import { Button, InstagramIcon, Photo, Reveal, SectionTitle } from './ui'

function Lightbox({ index, setIndex }) {
  const close = useCallback(() => setIndex(null), [setIndex])
  const step = useCallback((d) => setIndex((i) => (i + d + gallery.length) % gallery.length), [setIndex])
  const closeRef = useRef(null)

  useEffect(() => {
    const opener = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    addEventListener('keydown', onKey)
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = ''; opener?.focus?.() }
  }, [close, step])

  const img = gallery[index]
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-night/95 p-4 md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={close}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={img.id}
          src={photo(img, 1800)}
          alt={img.alt}
          className="max-h-[82vh] max-w-full object-contain shadow-2xl"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        />
      </AnimatePresence>
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-cream/60 tabular-nums">
        {index + 1} / {gallery.length}
      </p>
      <button ref={closeRef} type="button" aria-label="Close" onClick={close} className="absolute top-4 right-4 grid h-12 w-12 place-items-center text-cream hover:text-gold">
        <X size={28} strokeWidth={1.4} />
      </button>
      <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-2 grid h-14 w-14 place-items-center text-cream hover:text-gold md:left-6">
        <ChevronLeft size={34} strokeWidth={1.2} />
      </button>
      <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-2 grid h-14 w-14 place-items-center text-cream hover:text-gold md:right-6">
        <ChevronRight size={34} strokeWidth={1.2} />
      </button>
    </motion.div>
  )
}

export default function Gallery() {
  const [index, setIndex] = useState(null)
  return (
    <section id="gallery" className="paper-cream py-24 md:py-32" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <SectionTitle
            className="md:col-span-8"
            eyebrow="Gallery"
            title={<span id="gallery-title">Moments from our little magical world</span>}
          />
          <Reveal className="md:col-span-4">
            <p className="text-[0.9375rem] leading-relaxed text-espresso/70 md:text-right">
              A mood board for now, while we gather photos from the café itself. For the real thing, follow along on Instagram.
            </p>
          </Reveal>
        </div>

        {/* editorial masonry: CSS columns keep each photo's own shape */}
        <div className="mt-12 columns-2 gap-3 md:columns-3 md:gap-4">
          {gallery.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 0.05} className="mb-3 break-inside-avoid md:mb-4">
              <button
                type="button"
                onClick={() => setIndex(i)}
                className={`group relative block w-full overflow-hidden bg-parchment ${g.ratio === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
                aria-label={`Open photo: ${g.alt}`}
              >
                <Photo image={g} sizes="(min-width: 768px) 32vw, 50vw" zoom />
                <span className="absolute inset-0 bg-night/0 transition-colors duration-300 group-hover:bg-night/10" />
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <Button href={business.instagramUrl} external variant="ink">
            <InstagramIcon size={16} /> Follow {business.instagramHandle}
          </Button>
        </Reveal>
      </div>

      <AnimatePresence>{index !== null && <Lightbox index={index} setIndex={setIndex} />}</AnimatePresence>
    </section>
  )
}
