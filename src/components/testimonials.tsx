'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    name: 'Chioma Nwosu',
    role: 'Homeowner, Aba',
    text: 'WeatherGuard transformed our family home in Aba inside and out. The color consultation was invaluable — they helped us choose a palette we never would have considered, and we absolutely love it. Even after two harsh harmattan seasons, the exterior still looks freshly painted.',
    rating: 5,
    initials: 'CN',
    color: 'bg-brand-teal',
  },
  {
    name: 'Adebayo Johnson',
    role: 'Interior Designer, Lagos',
    text: 'As a designer, I need paint brands I can trust for color accuracy and durability. WeatherGuard has become my go-to recommendation for clients across Lagos. Their LuxeWash line has incredible coverage, and the color matching system is remarkably precise. My clients are always impressed.',
    rating: 4,
    initials: 'AJ',
    color: 'bg-brand-amber',
  },
  {
    name: 'Ngozi Okafor',
    role: 'Property Manager, Port Harcourt',
    text: 'We manage over 200 rental units across Rivers State and switched to WeatherGuard three years ago. The exterior durability is outstanding — even with our heavy rainfall, we have seen a 40% reduction in repainting frequency. The cost savings alone have been significant.',
    rating: 5,
    initials: 'NO',
    color: 'bg-brand-coral',
  },
  {
    name: 'Ibrahim Musa',
    role: 'Contractor, Abuja',
    text: 'I have been in the painting business for 18 years and WeatherGuard is easily the best product I have worked with. Great coverage, excellent workability, and the WeatherShield line handles the Abuja dry heat and dust beautifully. My crews love working with it on every project.',
    rating: 5,
    initials: 'IM',
    color: 'bg-[#1E3A5F]',
  },
  {
    name: 'Folake Adeyemi',
    role: 'Homeowner, Enugu',
    text: 'We hired WeatherGuard for a full interior repaint after our renovation in Enugu. The team was professional, clean, and finished ahead of schedule. The color consultation helped us tie together our new tiles and cabinets perfectly. Could not be happier with the result.',
    rating: 4,
    initials: 'FA',
    color: 'bg-brand-teal',
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setCurrent((prev) => {
        if (newDirection === 1) return (prev + 1) % testimonials.length;
        return (prev - 1 + testimonials.length) % testimonials.length;
      });
    },
    []
  );

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-brand-teal font-semibold text-sm uppercase tracking-wider mb-3">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Our clients love the results — and the experience. Here is what they
              have to say about working with WeatherGuard.
            </p>

            {/* Stats */}
            <div className="flex gap-8">
              <div>
                <p className="text-3xl font-bold text-gray-900">4.9/5</p>
                <div className="flex gap-0.5 mt-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-brand-amber text-brand-amber" />
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-1">320+ Reviews</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">98%</p>
                <p className="text-sm text-gray-500 mt-1">Would Recommend</p>
              </div>
            </div>
          </motion.div>

          {/* Right - Testimonial Card */}
          <div className="relative">
            <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 min-h-[280px] flex flex-col justify-between">
              <Quote className="w-10 h-10 text-brand-teal/20 mb-4" />
              
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="flex-1"
                >
                  <p className="text-gray-700 leading-relaxed mb-6 italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-full ${t.color} flex items-center justify-center`}
                    >
                      <span className="text-white text-sm font-bold">
                        {t.initials}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{t.name}</p>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star
                          key={j}
                          className="w-3.5 h-3.5 fill-brand-amber text-brand-amber"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-4">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDirection(i > current ? 1 : -1);
                      setCurrent(i);
                    }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === current
                        ? 'w-6 bg-brand-teal'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => paginate(-1)}
                  className="rounded-full"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => paginate(1)}
                  className="rounded-full"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
