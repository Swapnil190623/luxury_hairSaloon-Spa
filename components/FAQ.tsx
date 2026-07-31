'use client'

import { motion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'How do I book an appointment?',
      answer:
        'You can easily book through our online portal, call our reception directly, or send us a WhatsApp message. We recommend booking 1-2 weeks in advance to secure your preferred stylist.',
    },
    {
      question: 'What premium brands do you use?',
      answer:
        "We partner exclusively with luxury skincare and hair laboratories, including Kérastase, L'Oréal Professionnel, Olaplex, Wella, and luxury botanical facial lines.",
    },
    {
      question: 'How long does custom hair coloring take?',
      answer:
        'A custom coloring session, including our signature consultation and post-color blow dry, typically ranges between 2 to 3.5 hours depending on your hair depth and technique.',
    },
    {
      question: 'Do you offer bridal trial sessions?',
      answer:
        'Absolutely. We offer complete bridal consultation and hair/makeup trials to ensure every detail matches your vision prior to your wedding day.',
    },
    {
      question: 'What is your cancellation policy?',
      answer:
        'We value your time and request that any modifications or cancellations be made at least 24 hours prior to your scheduled reservation.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
  }

  return (
    <section id="faq" className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">FAQ</span>
          <h2 className="text-4xl sm:text-5xl font-serif text-foreground mb-4 font-light">
            Questions & Answers
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-center font-light">
            Curious about our services? Find details on reservations, treatments, and protocols.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="divide-y divide-border/60"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="py-4"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-4 flex items-center justify-between text-left focus:outline-none group"
              >
                <span className="text-lg sm:text-xl font-serif text-foreground font-light transition-colors group-hover:text-primary">
                  {faq.question}
                </span>
                <div className="flex-shrink-0 ml-4">
                  {openIndex === i ? (
                    <Minus className="text-primary" size={18} />
                  ) : (
                    <Plus className="text-muted-foreground group-hover:text-primary transition-colors" size={18} />
                  )}
                </div>
              </button>

              <motion.div
                initial={false}
                animate={{ height: openIndex === i ? 'auto' : 0, opacity: openIndex === i ? 1 : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="pb-6 pt-2 text-sm sm:text-base text-muted-foreground leading-relaxed font-light">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

