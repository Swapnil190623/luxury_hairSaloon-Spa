'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Anderson',
      service: 'Bridal Makeup',
      review:
        'Absolutely stunning work! The team made me feel so special on my wedding day. The attention to detail was incredible.',
      rating: 5,
    },
    {
      name: 'Emily Johnson',
      service: 'Hair Color Treatment',
      review:
        'My hair has never looked better! The color is exactly what I wanted and the care shown during the process was exceptional.',
      rating: 5,
    },
    {
      name: 'Michelle Davis',
      service: 'Full Spa Package',
      review:
        'The most relaxing experience! The ambiance, the therapists, everything was perfect. I feel completely rejuvenated.',
      rating: 5,
    },
    {
      name: 'Jessica Brown',
      service: 'Hair Spa Treatment',
      review:
        'Professional, skilled, and incredibly friendly. My hair transformation was beyond expectations. Highly recommended!',
      rating: 5,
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  }

  return (
    <section className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">Testimonials</span>
          <h2 className="text-4xl sm:text-5xl font-serif text-foreground mb-6 font-light">
            Client Testimonials
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-center leading-relaxed font-light">
            Read stories of relaxation and beauty transformations from our cherished guests.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="w-full grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="relative bg-card/45 p-8 rounded-2xl border border-border/80 hover:border-primary/20 transition-all duration-300 overflow-hidden group"
            >
              {/* Large quote watermark */}
              <div className="absolute top-4 right-6 text-7xl font-serif text-primary/5 select-none pointer-events-none transition-colors duration-300 group-hover:text-primary/10">
                “
              </div>

              <div className="flex gap-1 mb-5">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="text-primary fill-primary" size={14} />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed font-light italic text-sm sm:text-base">
                &quot;{testimonial.review}&quot;
              </p>

              <div className="border-t border-border/40 pt-5 flex items-center justify-between">
                <div>
                  <div className="font-serif text-base text-foreground font-medium">{testimonial.name}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-primary mt-1">{testimonial.service}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

