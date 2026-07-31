"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const handleScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      if ((window as any).lenis) {
        (window as any).lenis.scrollTo(target, { duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-40 pb-24">
      {/* Background Image with Dark Vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-interior.png"
          alt="Luxe Salon Interior"
          className="w-full h-full object-cover opacity-25 scale-105 filter brightness-[0.4] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/40 via-background/70 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(8,8,8,0.85)_80%)]" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center"
      >
        <motion.div
          variants={itemVariants}
          className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-md text-[10px] sm:text-xs font-semibold tracking-widest text-primary uppercase mb-8"
        >
          ✨ Welcome to Exclusivity
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-7xl lg:text-8xl font-serif text-foreground mb-8 text-balance leading-[1.1] tracking-tight font-light"
        >
          Where Beauty Meets{" "}
          <span className="font-serif italic font-normal text-primary">
            Luxury
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-16 pb-4 max-w-2xl mx-auto text-center text-balance leading-relaxed font-light"
        >
          Experience premium hair styling, skincare, spa therapies, and bespoke
          beauty treatments designed to enhance your natural grace.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-5 justify-center mb-10"
        >
          <motion.a
            href="#booking"
            onClick={(e) => handleScroll(e, "#booking")}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 12px 30px rgba(223, 177, 117, 0.3)",
            }}
            whileTap={{ scale: 0.98 }}
            className="px-10 py-4 bg-linear-to-r from-primary via-accent to-primary text-primary-foreground rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-500"
          >
            Book Appointment
          </motion.a>
          <motion.a
            href="#services"
            onClick={(e) => handleScroll(e, "#services")}
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(223, 177, 117, 0.08)",
            }}
            whileTap={{ scale: 0.98 }}
            className="px-10 py-4 border border-primary/40 text-primary rounded-full text-xs font-bold uppercase tracking-widest hover:border-primary transition-all duration-300"
          >
            Explore Services
          </motion.a>
        </motion.div>

        {/* Minimal Stats inline */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-28 max-w-4xl mx-auto border-t border-border/40 pt-10"
        >
          {[
            { value: "15+", label: "Years of Grace" },
            { value: "12K+", label: "Happy Clients" },
            { value: "4.9★", label: "Client Rating" },
            { value: "25+", label: "Master Stylists" },
          ].map((stat, i) => (
            <div
              key={i}
              className="px-2 py-3 rounded-xl border border-transparent hover:border-border/30 hover:bg-card/30 transition-all duration-300"
            >
              <div className="text-2xl sm:text-3xl font-serif text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.2, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 cursor-pointer"
        onClick={(e) => handleScroll(e, "#services")}
      >
        <ChevronDown
          className="text-primary/70 hover:text-primary transition-colors"
          size={24}
        />
      </motion.div>
    </section>
  );
}
