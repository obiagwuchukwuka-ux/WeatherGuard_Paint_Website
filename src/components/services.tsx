'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import {
  Factory,
  Palette,
  Home,
  Building2,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    icon: Factory,
    title: 'Paint Production',
    description:
      'Our state-of-the-art facility produces over 200 paint formulations, from weather-resistant exterior coatings to zero-VOC interior finishes. Every batch undergoes 14 quality checks before leaving our plant.',
    features: ['WeatherShield Exterior Line', 'LuxeWash Interior Collection', 'Custom Color Matching'],
    color: 'bg-brand-teal/10 text-brand-teal',
    iconBg: 'bg-brand-teal',
  },
  {
    icon: Palette,
    title: 'Color Consultation',
    description:
      'Our certified color consultants help you navigate 500+ shades to find the perfect palette for your space. We consider lighting, architecture, and your personal style to create harmonious color schemes.',
    features: ['In-Home Consultation', 'Digital Visualization', 'Palette Coordination'],
    color: 'bg-brand-amber/10 text-brand-amber',
    iconBg: 'bg-brand-amber',
  },
  {
    icon: Home,
    title: 'Interior Decoration',
    description:
      'Transform your living spaces with our comprehensive interior painting services. Our professional crews deliver flawless finishes with minimal disruption, backed by our satisfaction guarantee.',
    features: ['Wall & Ceiling Painting', 'Trim & Wainscoting', 'Faux Finish Techniques'],
    color: 'bg-brand-coral/10 text-brand-coral',
    iconBg: 'bg-brand-coral',
  },
  {
    icon: Building2,
    title: 'Exterior Decoration',
    description:
      'Protect and beautify your property with our exterior solutions. From residential facades to commercial buildings, our WeatherShield technology ensures lasting beauty against the harshest elements.',
    features: ['Facade Painting', 'Weatherproof Coating', 'Deck & Fence Staining'],
    color: 'bg-[#1E3A5F]/10 text-[#1E3A5F]',
    iconBg: 'bg-[#1E3A5F]',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-brand-teal font-semibold text-sm uppercase tracking-wider mb-3">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Complete Paint & Decoration Solutions
          </h2>
          <p className="text-gray-600 text-lg">
            From manufacturing world-class paints to professionally applying them,
            we offer end-to-end solutions for every surface and every vision.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full border-0 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
                <CardContent className="p-6 lg:p-8">
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl ${service.iconBg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                    >
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feat, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                        <ArrowRight className={`w-4 h-4 ${service.color.split(' ')[1]}`} />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
