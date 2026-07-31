'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function WhyChooseUs() {
  const reasons = [
    'Certified Master Stylists & Aesthetic Artists',
    'Exclusively Organic & Premium Luxury Products',
    'Private VIP Consultation Rooms Available',
    'State-of-the-Art Wellness & Hair Equipment',
    'Rigorous Cleanliness & Sterile Standards',
    'Relaxing, Sensory-Calming Spa Atmosphere',
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
  }

  return (
    <section id="why-luxe" className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-card/45 border-y border-border/60">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left: Text Content & List */}
        <div className="space-y-10">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Why Luxe Salon</span>
            <h2 className="text-4xl sm:text-5xl font-serif text-foreground font-light leading-tight text-balance">
              Redefining the Art of Personal Care
            </h2>
            <p className="text-muted-foreground font-light leading-relaxed">
              We compile the absolute best talent, finest tools, and sensory relaxation techniques to deliver custom treatments that feel uniquely yours.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-4"
          >
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="flex items-center gap-4 py-3 border-b border-border/20 last:border-b-0"
              >
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 border border-primary/20">
                  <Check className="text-primary" size={14} />
                </div>
                <span className="text-foreground text-sm font-light tracking-wide">{reason}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right: Image Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-lg mx-auto lg:mx-0"
        >
          {/* Decorative frame elements */}
          <div className="absolute -inset-4 border border-primary/20 rounded-2xl pointer-events-none z-0 translate-x-3 translate-y-3" />
          <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl z-10 bg-background">
            <img
              src="/gallery-skincare.png"
              alt="Luxe Salon Treatment"
              className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
            />
            {/* Soft gold gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

