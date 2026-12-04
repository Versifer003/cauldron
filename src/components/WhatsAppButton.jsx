import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { whatsapp } from '../content'
import { WhatsAppIcon } from './ui'

// A small "message us" button that appears once the hero has scrolled away.
export default function WhatsAppButton() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(scrollY > innerHeight * 0.8)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsapp()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Cauldron 9¾ on WhatsApp"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-cream/15 bg-night/95 px-5 text-[0.9375rem] text-cream shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition-colors duration-150 hover:bg-espresso md:right-6 md:bottom-6"
        >
          <WhatsAppIcon size={18} className="text-gold" />
          <span className="hidden sm:inline">Message us</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
