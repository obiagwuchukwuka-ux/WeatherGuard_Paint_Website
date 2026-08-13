'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowDown, Shield, Droplets, Palette } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-brand-teal-dark to-gray-900" />

      {/* Decorative paint swatches */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 0.15, x: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-brand-amber"
        />
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 0.1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-brand-coral"
        />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 0.08, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7 }}
          className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-brand-teal-light"
        />
        {/* Paint drip effect */}
        <div className="absolute top-0 left-[15%] w-3 h-40 bg-brand-amber/20 rounded-b-full" />
        <div className="absolute top-0 left-[15%+12px] w-2 h-56 bg-brand-coral/15 rounded-b-full" />
        <div className="absolute top-0 right-[20%] w-4 h-32 bg-brand-teal-light/20 rounded-b-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
        >
          <Shield className="w-4 h-4 text-brand-amber" />
          <span className="text-sm text-white/90 font-medium">
            Trusted by 5,000+ homeowners & contractors
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
        >
          Colors That{' '}
          <span className="text-brand-amber">Endure</span>
          <br />
          Beauty That{' '}
          <span className="text-brand-teal-light">Lasts</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-xl text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          From premium paint production to expert color consultation, we bring
          your vision to life — inside and out. Weather-tested. Fade-resistant.
          Uncompromising quality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            asChild
            size="lg"
            className="bg-brand-amber hover:bg-brand-coral text-white font-semibold px-8 py-6 text-base shadow-xl shadow-brand-amber/25 hover:shadow-brand-coral/30 transition-all"
          >
            <a href="#contact">
              Book Free Consultation
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/30 text-white hover:bg-white/10 hover:text-white px-8 py-6 text-base transition-all"
          >
            <a href="#colors">
              Explore Colors
            </a>
          </Button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
        >
          {[
            { icon: Shield, label: 'Weather Resistant', sub: '10-Year Warranty' },
            { icon: Droplets, label: 'Low VOC', sub: 'Eco-Friendly' },
            { icon: Palette, label: '500+ Shades', sub: 'Custom Matching' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <item.icon className="w-6 h-6 text-brand-amber mx-auto mb-2" />
              <p className="text-white text-sm font-semibold">{item.label}</p>
              <p className="text-white/50 text-xs">{item.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <a href="#about" className="text-white/40 hover:text-white/70 transition-colors">
            <ArrowDown className="w-6 h-6" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
