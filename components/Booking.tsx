'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Booking submitted:', formData)
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, staggerChildren: 0.05, ease: [0.16, 1, 0.3, 1] as const },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="booking" className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-card/45 border-y border-border/60">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">Reservations</span>
          <h2 className="text-4xl sm:text-5xl font-serif text-foreground mb-4 font-light">
            Book Your Appointment
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-center font-light">
            Reserve your slot for a luxurious beauty and wellness experience tailored for you.
          </p>
        </motion.div>

        <motion.form
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          onSubmit={handleSubmit}
          className="bg-background/80 p-8 md:p-12 rounded-3xl border border-border shadow-2xl space-y-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={itemVariants}>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-card/50 border border-border/80 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-all duration-300 text-sm"
                placeholder="Your name"
                required
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-card/50 border border-border/80 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-all duration-300 text-sm"
                placeholder="Your phone"
                required
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-card/50 border border-border/80 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-all duration-300 text-sm"
                placeholder="Your email"
                required
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Service</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-card/50 border border-border/80 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all duration-300 text-sm cursor-pointer"
                required
              >
                <option value="" disabled className="bg-card">Select a service</option>
                <option value="hair-styling" className="bg-card">Hair Styling</option>
                <option value="hair-treatment" className="bg-card">Hair Treatment</option>
                <option value="skincare" className="bg-card">Skincare</option>
                <option value="makeup" className="bg-card">Makeup</option>
                <option value="spa" className="bg-card">Massage & Spa</option>
              </select>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Preferred Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-card/50 border border-border/80 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all duration-300 text-sm cursor-pointer"
                required
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Preferred Time</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-card/50 border border-border/80 rounded-xl text-foreground focus:outline-none focus:border-primary transition-all duration-300 text-sm cursor-pointer"
                required
              />
            </motion.div>
          </div>

          <motion.div variants={itemVariants}>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Special Notes & Requests</label>
            <textarea
              name="message"
              onChange={handleChange}
              className="w-full px-4 py-3 bg-card/50 border border-border/80 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-all duration-300 text-sm resize-none"
              placeholder="Any special requests or details we should know?"
              rows={4}
            />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-5 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 8px 25px rgba(223, 177, 117, 0.25)' }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="flex-1 py-4 bg-gradient-to-r from-primary via-accent to-primary text-primary-foreground rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              Book Appointment
            </motion.button>
            <motion.a
              href="https://wa.me/15551234567"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(223, 177, 117, 0.05)' }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-4 border border-primary/45 text-primary rounded-full text-xs font-bold uppercase tracking-widest text-center cursor-pointer"
            >
              WhatsApp Booking
            </motion.a>
          </motion.div>
        </motion.form>
      </div>
    </section>
  )
}

