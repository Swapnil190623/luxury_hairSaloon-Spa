'use client'

import { motion } from 'framer-motion'

export default function Stats() {
  const stats = [
    { number: '15+', label: 'Years of Grace' },
    { number: '12K+', label: 'Loyal Clients' },
    { number: '4.9★', label: 'Client Rating' },
    { number: '25+', label: 'Master Stylists' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  }

  return (
    <section className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-card/45 border-y border-border/60">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Brand Story */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="text-xs font-bold uppercase tracking-widest text-primary">Our Philosophy</div>
          <h2 className="text-4xl sm:text-5xl font-serif font-light text-foreground leading-tight text-balance">
            Crafting Bespoke Beauty & Wellness Experiences
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed font-light">
            Luxe Salon is more than a beauty destination; it is a sanctuary of refined elegance. We believe that true luxury lies in the details—from personalized consultations to the exquisite touch of premium, organic products. Our master artists are dedicated to curating experiences that not only enhance your natural beauty but restore your sense of inner harmony.
          </p>
        </motion.div>

        {/* Statistics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 gap-x-8 gap-y-12 sm:gap-x-12"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="relative pl-6 border-l border-primary/20 hover:border-primary transition-colors duration-300"
            >
              <div className="text-4xl sm:text-5xl font-serif text-primary font-light mb-2">
                {stat.number}
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

