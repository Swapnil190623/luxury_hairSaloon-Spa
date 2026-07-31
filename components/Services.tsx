'use client'

import { motion } from 'framer-motion'
import { Scissors, Sparkles, Droplet, Hand, Zap, ShieldCheck } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Scissors,
      title: 'Hair Styling',
      description: 'Expert couture cuts, bespoke coloring, Balayage, and luxury styling designed for your silhouette.',
      duration: '1-3 Hours',
    },
    {
      icon: Sparkles,
      title: 'Hair Treatments',
      description: 'Nourishing Keratin, caviar scalp therapies, botox repairs, and premium deep conditioning treatments.',
      duration: '2-4 Hours',
    },
    {
      icon: Droplet,
      title: 'Skincare',
      description: 'Custom organic facials, advanced hydra-therapy, peeling, and cell-rejuvenating treatments.',
      duration: '1-2 Hours',
    },
    {
      icon: Hand,
      title: 'Nail Artistry',
      description: 'Delicate manicures, luxury spa pedicures, extensions, and high-end minimalist nail designs.',
      duration: '1-1.5 Hours',
    },
    {
      icon: Zap,
      title: 'Makeup Artistry',
      description: 'Professional high-definition makeup, bridal masterclass packages, and special occasion styling.',
      duration: '1-2 Hours',
    },
    {
      icon: ShieldCheck,
      title: 'Massage & Spa',
      description: 'Indulgent aromatherapy, hot stone muscle release, and relaxing body massage treatments.',
      duration: '1-2 Hours',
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
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  }

  return (
    <section id="services" className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">Our Services</span>
          <h2 className="text-4xl sm:text-5xl font-serif text-foreground mb-6 font-light">
            Our Premium Services
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-center leading-relaxed font-light">
            Indulge in our signature salon and spa therapies curated by master aesthetic artists.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{
                  y: -10,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                }}
                className="bg-card/40 backdrop-blur-md p-8 rounded-2xl border border-border hover:border-primary/30 transition-all duration-500 group"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 border border-primary/10 group-hover:border-primary/45 group-hover:bg-primary/20 transition-all duration-300">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-serif text-foreground mb-3 font-medium">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed font-light">{service.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-border/40">
                  <span className="text-xs text-primary font-bold uppercase tracking-wider">⏱ {service.duration}</span>
                  <motion.a
                    href="#booking"
                    whileHover={{ x: 4 }}
                    className="text-xs text-primary hover:text-accent font-bold uppercase tracking-widest transition-colors flex items-center gap-1"
                  >
                    Reserve Now <span className="text-xs">→</span>
                  </motion.a>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

