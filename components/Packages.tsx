'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function Packages() {
  const packages = [
    {
      name: 'Hair Transformation',
      price: '$150',
      duration: '3 Hours',
      services: [
        'Custom Couture Hair Cut',
        'Master Color or Highlights',
        'Deep Hydrating Hair Spa',
        'Signature Styling & Blowout',
      ],
    },
    {
      name: 'Luxury Spa Escape',
      price: '$220',
      duration: '2.5 Hours',
      featured: true,
      services: [
        'Full Body Aromatherapy Massage',
        'Organic Cellular Renewal Facial',
        'Detoxifying Scalp Therapy',
        'Champagne & Fruit Platter Refreshment',
      ],
    },
    {
      name: 'Bridal Radiance',
      price: '$350',
      duration: '4 Hours',
      services: [
        'Bespoke Bridal Makeup Artistry',
        'Couture Wedding Updo & Hair Styling',
        'Radiance Skincare Treatment',
        'Bridal Touch-up & Styling Kit',
      ],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  }

  return (
    <section id="packages" className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">Bespoke Curation</span>
          <h2 className="text-4xl sm:text-5xl font-serif text-foreground mb-6 font-light">
            Signature Packages
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-center leading-relaxed font-light">
            Indulge in our curated beauty and wellness journeys designed for complete rejuvenation.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
        >
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{
                y: -8,
                boxShadow: pkg.featured
                  ? '0 25px 50px rgba(223, 177, 117, 0.2)'
                  : '0 20px 40px rgba(0,0,0,0.3)',
              }}
              className={`relative p-8 rounded-2xl border transition-all duration-500 ${
                pkg.featured
                  ? 'bg-card/90 border-primary shadow-2xl md:scale-105 shadow-primary/5'
                  : 'bg-card/45 border-border hover:border-primary/20'
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-serif text-foreground mb-3 font-medium">
                  {pkg.name}
                </h3>
                <div className="text-4xl font-serif font-light text-primary mb-2">
                  {pkg.price}
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                  <span>⏱ {pkg.duration}</span>
                </div>
              </div>

              <div className="space-y-4 mb-10 border-t border-border/40 pt-6">
                {pkg.services.map((service, j) => (
                  <div
                    key={j}
                    className="flex items-start gap-3"
                  >
                    <Check
                      size={16}
                      className="text-primary flex-shrink-0 mt-0.5"
                    />
                    <span className="text-sm font-light text-muted-foreground leading-normal">
                      {service}
                    </span>
                  </div>
                ))}
              </div>

              <motion.a
                href="#booking"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`block text-center w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  pkg.featured
                    ? 'bg-primary text-primary-foreground hover:bg-accent'
                    : 'border border-primary/45 text-primary hover:border-primary hover:bg-primary/5'
                }`}
              >
                Book Package
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

