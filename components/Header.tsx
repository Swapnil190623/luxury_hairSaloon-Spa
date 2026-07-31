'use client'

import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { label: 'Services', href: '#services' },
    { label: 'Why Luxe', href: '#why-luxe' },
    { label: 'Packages', href: '#packages' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ]

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      if ((window as any).lenis) {
        ;(window as any).lenis.scrollTo(target, { duration: 1.2 })
      } else {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
    setIsOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed w-[92%] max-w-7xl top-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-card/65 backdrop-blur-xl border border-border shadow-2xl shadow-black/50"
    >
      <div className="px-6 sm:px-8 py-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg font-serif font-medium tracking-widest text-primary uppercase flex items-center gap-2 cursor-pointer"
          onClick={() => {
            if ((window as any).lenis) {
              ;(window as any).lenis.scrollTo(0, { duration: 1.2 })
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
        >
          <span className="text-xl">✨</span> Luxe Salon
        </motion.div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 lg:gap-10">
          {menuItems.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05 * (i + 1), ease: 'easeOut' }}
              className="text-xs font-medium uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors duration-300 relative group py-1"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </nav>

        <motion.a
          href="#booking"
          onClick={(e) => handleScroll(e, '#booking')}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05, boxShadow: '0 8px 20px rgba(223, 177, 117, 0.15)' }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:block px-6 py-2.5 bg-primary text-primary-foreground rounded-full text-xs font-bold uppercase tracking-wider hover:bg-accent transition-colors"
        >
          Book Appointment
        </motion.a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-foreground hover:text-primary transition-colors"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-card/95 backdrop-blur-xl border-t border-border rounded-b-3xl overflow-hidden"
        >
          <div className="px-6 py-6 space-y-4">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleScroll(e, item.href)}
                className="block text-sm font-medium uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={(e) => handleScroll(e, '#booking')}
              className="block text-center w-full px-6 py-3 bg-primary text-primary-foreground rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Book Appointment
            </a>
          </div>
        </motion.nav>
      )}
    </motion.header>
  )
}


