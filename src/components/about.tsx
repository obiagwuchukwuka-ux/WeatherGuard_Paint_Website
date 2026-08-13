'use client';

import { motion } from 'framer-motion';
import { Shield, Award, Users, Clock } from 'lucide-react';

const stats = [
  { icon: Clock, value: '15+', label: 'Years of Excellence' },
  { icon: Users, value: '5,000+', label: 'Happy Clients' },
  { icon: Award, value: '50+', label: 'Industry Awards' },
  { icon: Shield, value: '10yr', label: 'Paint Warranty' },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-brand-teal/10 to-brand-amber/10">
              {/* Paint color blocks visual */}
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-4">
                <div className="rounded-lg bg-[#1E3A5F]" />
                <div className="rounded-lg bg-[#C2452D]" />
                <div className="rounded-lg bg-[#F5E6CC]" />
                <div className="rounded-lg bg-[#2D5A27]" />
                <div className="rounded-lg bg-[#0D9488]" />
                <div className="rounded-lg bg-[#F59E0B]" />
                <div className="rounded-lg bg-[#8B5E3C]" />
                <div className="rounded-lg bg-[#6B7280]" />
                <div className="rounded-lg bg-[#FAFAF9] border border-gray-200" />
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 sm:right-8 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-12 h-12 bg-brand-amber/10 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-brand-amber" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">A+ Rated</p>
                <p className="text-sm text-gray-500">Quality Certified</p>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-brand-teal font-semibold text-sm uppercase tracking-wider mb-3">
              About WeatherGuard
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Crafting Premium Paints Since 2011
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              WeatherGuard was founded with a simple mission: to produce paints that
              don't just look beautiful on day one, but stand strong against sun, rain,
              and time. Our state-of-the-art facility combines traditional craftsmanship
              with cutting-edge polymer technology to deliver unmatched durability and
              color retention.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              From our signature WeatherShield exterior line to our LuxeWash interior
              collection, every product is rigorously tested in extreme conditions. We
              complement our paints with professional color consultation services,
              helping homeowners, designers, and contractors choose the perfect palette
              for any space.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="text-center lg:text-left">
                  <stat.icon className="w-5 h-5 text-brand-teal mx-auto lg:mx-0 mb-1" />
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
