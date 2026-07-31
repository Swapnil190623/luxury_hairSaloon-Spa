'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import Services from '@/components/Services'
import WhyChooseUs from '@/components/WhyChooseUs'
import Testimonials from '@/components/Testimonials'
import Gallery from '@/components/Gallery'
import Packages from '@/components/Packages'
import Team from '@/components/Team'
import FAQ from '@/components/FAQ'
import Booking from '@/components/Booking'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    })

    // Expose Lenis globally for anchor linkages
    ;(window as any).lenis = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
      ;(window as any).lenis = undefined
    }
  }, [])


  return (
    <>
      <Header />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full bg-background overflow-hidden"
      >
        <Hero />
        <Stats />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <Gallery />
        <Packages />
        <Team />
        <FAQ />
        <Booking />
        <Contact />
        <Footer />
      </motion.main>
      <WhatsAppButton />
    </>
  )
}
