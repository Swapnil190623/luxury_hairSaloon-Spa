'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Compass } from 'lucide-react'

function InstagramIcon({ size = 16 }: { size?: number }) {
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

function FacebookIcon({ size = 16 }: { size?: number }) {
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
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

export default function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      label: 'Address',
      value: '123 Luxury Avenue, Beauty District, NY 10001',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@luxesalon.com',
    },
    {
      icon: Clock,
      label: 'Hours',
      value: 'Mon-Sun: 10:00 AM - 8:00 PM',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  }


  return (
    <section id="contact" className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">Location & Contact</span>
          <h2 className="text-4xl sm:text-5xl font-serif text-foreground mb-4 font-light">
            Get In Touch
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-center font-light">
            Visit our boutique sanctuary or speak with a concierge coordinator.
          </p>
        </motion.div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="w-full space-y-6"
          >
            {contactInfo.map((info, i) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="flex gap-6 p-6 rounded-2xl bg-card/40 border border-border/80 hover:border-primary/20 transition-all duration-300 group"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/25 group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors">
                      <Icon className="text-primary" size={20} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-1.5">{info.label}</h3>
                    <p className="text-foreground text-sm sm:text-base font-light tracking-wide">{info.value}</p>
                  </div>
                </motion.div>
              )
            })}

            {/* Concierge Socials */}
            <motion.div
              variants={itemVariants}
              className="pt-4 flex items-center gap-4"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground mr-2">Concierge:</span>
              {[InstagramIcon, FacebookIcon, Compass].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(223, 177, 117, 0.2)' }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center border border-primary/10 text-primary transition-all duration-300"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Luxury Stylized Dark Map Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-3xl overflow-hidden border border-border h-[430px] bg-[#0c0c0c] flex items-center justify-center p-8 group shadow-2xl"
          >
            {/* Visual background grid pattern simulating a map */}
            <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#dfb175_1px,transparent_1px),linear-gradient(to_bottom,#dfb175_1px,transparent_1px)] bg-[size:30px_30px]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(8,8,8,0.9)_90%)]" />

            {/* Abstract map elements */}
            <div className="absolute w-[200px] h-[2px] bg-primary/5 rotate-[30deg] top-1/4 left-1/4" />
            <div className="absolute w-[300px] h-[2px] bg-primary/5 -rotate-[45deg] bottom-1/3 right-1/4" />
            <div className="absolute w-[150px] h-[150px] rounded-full border border-primary/5 top-1/3 left-1/3" />

            <div className="relative text-center z-10 space-y-4">
              <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                {/* Gold Radar Ring */}
                <span className="absolute inset-0 rounded-full border border-primary/40 animate-ping opacity-60" />
                <span className="absolute w-12 h-12 rounded-full bg-primary/20 border border-primary/60" />
                <MapPin className="text-primary relative z-10" size={28} />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-foreground font-light mb-1">
                  Luxe Salon Sanctuary
                </h3>
                <p className="text-xs uppercase tracking-widest text-primary font-bold">
                  Exclusive Boutique District
                </p>
                <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed mt-3 font-light">
                  123 Luxury Avenue, Penthouse Level, Beauty District, NY 10001
                </p>
              </div>
              <motion.a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block mt-4 px-6 py-2.5 border border-primary/50 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full hover:border-primary hover:bg-primary/5 transition-all duration-300"
              >
                Open in Navigation
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

