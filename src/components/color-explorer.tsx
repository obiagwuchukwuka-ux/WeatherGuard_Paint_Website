'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Check, Copy, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface PaintColor {
  name: string;
  hex: string;
  category: string;
  finish: string;
}

type Category = 'All' | 'Neutrals' | 'Warm Tones' | 'Cool Tones' | 'Bold & Rich' | 'Pastels';

const categories: Category[] = ['All', 'Neutrals', 'Warm Tones', 'Cool Tones', 'Bold & Rich', 'Pastels'];

const paintColors: PaintColor[] = [
  // Neutrals
  { name: 'Cloud White', hex: '#F5F5F0', category: 'Neutrals', finish: 'Matte / Eggshell / Satin' },
  { name: 'Sandstone', hex: '#C2B280', category: 'Neutrals', finish: 'Matte / Eggshell' },
  { name: 'Warm Gray', hex: '#9E9E9E', category: 'Neutrals', finish: 'Matte / Eggshell / Satin / Semi-Gloss' },
  { name: 'Charcoal', hex: '#36454F', category: 'Neutrals', finish: 'Matte / Eggshell / Satin' },
  { name: 'Ivory Cream', hex: '#FFFFF0', category: 'Neutrals', finish: 'Matte / Eggshell' },
  { name: 'Slate', hex: '#708090', category: 'Neutrals', finish: 'Eggshell / Satin / Semi-Gloss' },
  // Warm Tones
  { name: 'Terracotta', hex: '#C2452D', category: 'Warm Tones', finish: 'Matte / Eggshell / Satin' },
  { name: 'Sunset Gold', hex: '#F59E0B', category: 'Warm Tones', finish: 'Matte / Eggshell' },
  { name: 'Rustic Brown', hex: '#8B5E3C', category: 'Warm Tones', finish: 'Matte / Eggshell / Satin' },
  { name: 'Coral Blush', hex: '#F08080', category: 'Warm Tones', finish: 'Matte / Eggshell' },
  { name: 'Burnt Sienna', hex: '#A0522D', category: 'Warm Tones', finish: 'Matte / Eggshell / Satin' },
  { name: 'Honey Amber', hex: '#D4A017', category: 'Warm Tones', finish: 'Matte / Eggshell' },
  // Cool Tones
  { name: 'Forest Teal', hex: '#0D9488', category: 'Cool Tones', finish: 'Matte / Eggshell / Satin / Semi-Gloss' },
  { name: 'Sage Green', hex: '#9CAF88', category: 'Cool Tones', finish: 'Matte / Eggshell' },
  { name: 'Deep Navy', hex: '#1E3A5F', category: 'Cool Tones', finish: 'Matte / Eggshell / Satin' },
  { name: 'Mint Fresh', hex: '#98FF98', category: 'Cool Tones', finish: 'Matte / Eggshell' },
  { name: 'Ocean Mist', hex: '#6B8E9B', category: 'Cool Tones', finish: 'Matte / Eggshell / Satin' },
  { name: 'Eucalyptus', hex: '#44AF69', category: 'Cool Tones', finish: 'Matte / Eggshell / Satin' },
  // Bold & Rich
  { name: 'Royal Crimson', hex: '#B22222', category: 'Bold & Rich', finish: 'Matte / Eggshell / Satin' },
  { name: 'Emerald City', hex: '#2D5A27', category: 'Bold & Rich', finish: 'Matte / Eggshell / Satin / Semi-Gloss' },
  { name: 'Midnight', hex: '#191970', category: 'Bold & Rich', finish: 'Matte / Eggshell / Satin' },
  { name: 'Plum Velvet', hex: '#6B2D5B', category: 'Bold & Rich', finish: 'Matte / Eggshell' },
  { name: 'Burnt Orange', hex: '#CC5500', category: 'Bold & Rich', finish: 'Matte / Eggshell / Satin' },
  { name: 'Deep Teal', hex: '#005F69', category: 'Bold & Rich', finish: 'Matte / Eggshell / Satin' },
  // Pastels
  { name: 'Lavender Dream', hex: '#C4A7E7', category: 'Pastels', finish: 'Matte / Eggshell' },
  { name: 'Petal Pink', hex: '#FFB6C1', category: 'Pastels', finish: 'Matte / Eggshell' },
  { name: 'Sky Blue', hex: '#87CEEB', category: 'Pastels', finish: 'Matte / Eggshell' },
  { name: 'Lemon Chiffon', hex: '#FFFACD', category: 'Pastels', finish: 'Matte / Eggshell' },
  { name: 'Pistachio', hex: '#93C572', category: 'Pastels', finish: 'Matte / Eggshell' },
  { name: 'Peach Blossom', hex: '#FFDAB9', category: 'Pastels', finish: 'Matte / Eggshell' },
];

function getContrastColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#1a1a1a' : '#ffffff';
}

export function ColorExplorer() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedColor, setSelectedColor] = useState<PaintColor | null>(null);
  const [copied, setCopied] = useState(false);

  const filtered =
    activeCategory === 'All'
      ? paintColors
      : paintColors.filter((c) => c.category === activeCategory);

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="colors" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block text-brand-teal font-semibold text-sm uppercase tracking-wider mb-3">
            Color Explorer
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Discover Your Perfect Shade
          </h2>
          <p className="text-gray-600 text-lg">
            Browse our curated collection of 500+ paint colors. Click any swatch
            to see details and copy the hex code for your project planning.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-brand-teal text-white shadow-md shadow-brand-teal/20'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Color Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4"
          >
            {filtered.map((color) => (
              <motion.button
                key={color.name}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedColor(color)}
                className="color-swatch group relative aspect-square rounded-xl overflow-hidden shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2"
                style={{ backgroundColor: color.hex }}
                aria-label={`View ${color.name} color details`}
              >
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <Eye className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow" />
                </div>
                {/* Name label at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-1.5 bg-gradient-to-t from-black/30 to-transparent">
                  <p
                    className="text-[10px] sm:text-xs font-medium leading-tight truncate"
                    style={{ color: getContrastColor(color.hex) }}
                  >
                    {color.name}
                  </p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="text-center text-sm text-gray-400 mt-6">
          Showing {filtered.length} colors &middot; 500+ shades available in-store
        </p>

        {/* Color Detail Dialog */}
        <Dialog open={!!selectedColor} onOpenChange={() => setSelectedColor(null)}>
          <DialogContent className="sm:max-w-md">
            {selectedColor && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-left text-gray-900">
                    {selectedColor.name}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  {/* Large swatch */}
                  <div
                    className="w-full h-40 rounded-xl shadow-inner"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  {/* Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Hex Code</p>
                      <div className="flex items-center gap-2">
                        <code className="text-sm font-mono font-semibold text-gray-900">
                          {selectedColor.hex}
                        </code>
                        <button
                          onClick={() => handleCopy(selectedColor.hex)}
                          className="p-1 rounded hover:bg-gray-100 transition-colors"
                          aria-label="Copy hex code"
                        >
                          {copied ? (
                            <Check className="w-3.5 h-3.5 text-green-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-gray-500" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Category</p>
                      <p className="text-sm font-medium text-gray-900">
                        {selectedColor.category}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Available Finishes</p>
                    <p className="text-sm font-medium text-gray-900">
                      {selectedColor.finish}
                    </p>
                  </div>
                  <Button
                    asChild
                    className="w-full bg-brand-amber hover:bg-brand-coral text-white font-semibold"
                  >
                    <a href="#contact">Request a Sample</a>
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
