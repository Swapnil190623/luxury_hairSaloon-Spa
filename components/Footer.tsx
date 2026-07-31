'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const footerSections = [
    {
      title: 'Services',
      links: ['Hair Couture', 'Skincare Renewal', 'Special Make-up', 'Massage Spa', 'Luxury Packages'],
    },
    {
      title: 'Bespoke',
      links: ['Our Story', 'Master Artists', 'Visual Gallery', 'Editorial Blog', 'Private VIP'],
    },
    {
      title: 'Concierge',
      links: ['Privacy Charter', 'Terms of Use', 'Cookie Settings', 'Contact Desk'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <footer className="w-full bg-card border-t border-border/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 md:py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16"
        >
          {/* Brand & Newsletter */}
          <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-serif tracking-widest text-primary uppercase">
              Luxe Salon
            </h3>
            <p className="text-muted-foreground text-sm font-light max-w-sm leading-relaxed">
              Bespoke beauty and wellness sanctuary for the discerning luxury lover. Explore sensory rejuvenation.
            </p>
            
            {/* Elegant Newsletter Box */}
            <div className="space-y-3 max-w-xs">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-primary">Newsletter Charter</label>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your luxury email"
                  className="flex-grow px-4 py-2.5 bg-background border border-border/80 rounded-xl text-xs text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-all duration-300"
                />
                <button className="px-4 py-2.5 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-accent transition-colors duration-300 cursor-pointer">
                  Join
                </button>
              </div>
            </div>
          </motion.div>

          {/* Sections */}
          {footerSections.map((section, i) => (
            <motion.div key={i} variants={itemVariants} className="space-y-5">
              <h4 className="text-xs font-bold uppercase tracking-widest text-foreground">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      whileHover={{ x: 4, color: '#dfb175' }}
                      href="#"
                      className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-all duration-300"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-border/40 mb-8 origin-left"
        />

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left text-muted-foreground text-xs uppercase tracking-wider"
        >
          <p>&copy; {new Date().getFullYear()} Luxe Salon Charter. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted with elegance & luxury <span className="text-primary text-sm">✨</span>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

