'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

function Instagram({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export default function Team() {
  const team = [
    {
      name: 'Victoria Laurent',
      role: 'Creative Director',
      specialty: 'Master Hair Transformation',
      experience: '18 Years Exp',
      src: '/team-portrait.png',
    },
    {
      name: 'Sophie Chen',
      role: 'Senior Stylist',
      specialty: 'Couture Coloring & Balayage',
      experience: '12 Years Exp',
      src: '/gallery-hair.png',
    },
    {
      name: 'Emma Roberts',
      role: 'Master Esthetician',
      specialty: 'Advanced Skincare Therapies',
      experience: '10 Years Exp',
      src: '/gallery-skincare.png',
    },
    {
      name: 'Lisa Anderson',
      role: 'Nail Artist',
      specialty: 'Bespoke Nail Artistry',
      experience: '14 Years Exp',
      src: '/gallery-nail.png',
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
    <section id="team" className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-card/45 border-y border-border/60">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">Artisans</span>
          <h2 className="text-4xl sm:text-5xl font-serif text-foreground mb-6 font-light">
            Meet Our Artists
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-center leading-relaxed font-light">
            Dedicated stylists, therapists, and cosmetic masters committed to tailoring your ideal look.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {team.map((member, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="group flex flex-col cursor-pointer"
            >
              {/* Image Frame */}
              <div className="relative h-80 rounded-2xl overflow-hidden mb-6 border border-border bg-card">
                <img
                  src={member.src}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Social Float on hover */}
                <div className="absolute bottom-4 right-4 z-10 flex gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <a href="#" className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-accent transition-colors">
                    <Instagram size={14} />
                  </a>
                </div>
              </div>

              <h3 className="text-xl font-serif text-foreground mb-1 font-medium">{member.name}</h3>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2 block">{member.role}</span>
              <p className="text-sm text-muted-foreground font-light mb-4">{member.specialty}</p>

              <div className="flex items-center justify-between pt-4 border-t border-border/40 mt-auto">
                <span className="text-xs text-muted-foreground font-light">✨ {member.experience}</span>
                <button className="text-primary hover:text-accent transition-colors">
                  <Heart size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

