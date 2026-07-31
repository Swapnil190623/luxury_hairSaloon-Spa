'use client'

import { motion } from 'framer-motion'

export default function Gallery() {
  const galleryItems = [
    { id: 1, title: 'Couture Styling', category: 'Hair', src: '/gallery-hair.png' },
    { id: 2, title: 'Grand Salon Interior', category: 'Ambience', src: '/hero-interior.png' },
    { id: 3, title: 'Spa Sanctuary', category: 'Wellness', src: '/gallery-massage.png' },
    { id: 4, title: 'Nail Artistry', category: 'Nails', src: '/gallery-nail.png' },
    { id: 5, title: 'Elite Master Stylists', category: 'Team', src: '/team-portrait.png' },
    { id: 6, title: 'Cellular Renewal', category: 'Skincare', src: '/gallery-skincare.png' },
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
    <section id="gallery" className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-card/45 border-y border-border/60">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">Visual Showcase</span>
          <h2 className="text-4xl sm:text-5xl font-serif text-foreground mb-6 font-light">
            Our Gallery
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-center leading-relaxed font-light">
            Step inside our world of elegant transformations and luxury aesthetic styling.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="relative group overflow-hidden rounded-2xl bg-background h-80 cursor-pointer border border-border"
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Elegant dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              </div>

              <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1.5">{item.category}</span>
                <h3 className="text-xl font-serif font-medium text-white">{item.title}</h3>
              </div>

              {/* Gold frame overlay on hover */}
              <div className="absolute inset-4 border border-primary/0 group-hover:border-primary/30 rounded-xl pointer-events-none transition-all duration-500 z-20" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

