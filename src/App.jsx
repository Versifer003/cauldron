import { MotionConfig } from 'motion/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Story from './components/Story'
import MenuSection from './components/MenuSection'
import OrderForm from './components/OrderForm'
import Experience from './components/Experience'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    // reducedMotion="user": people who ask their OS for less motion get fades without travel
    <MotionConfig reducedMotion="user">
      <a href="#story" className="sr-only z-[70] bg-gold px-4 py-2 text-night focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Story />
        <MenuSection />
        <OrderForm />
        <Experience />
        <Gallery />
        <Testimonials />
        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  )
}
