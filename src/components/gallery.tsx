'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Eye, Maximize2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';

type ProjectCategory = 'All' | 'Residential Interior' | 'Residential Exterior' | 'Commercial' | 'Specialty';

interface Project {
  title: string;
  category: ProjectCategory;
  description: string;
  colors: string[];
 bgGradient: string;
}

const projectCategories: ProjectCategory[] = ['All', 'Residential Interior', 'Residential Exterior', 'Commercial', 'Specialty'];

const projects: Project[] = [
  {
    title: 'Modern Living Room Transformation',
    category: 'Residential Interior',
    description: 'A complete interior refresh using our LuxeWash Matte in Cloud White and Sage Green, creating a serene and modern living space with excellent natural light reflection.',
    colors: ['#F5F5F0', '#9CAF88', '#C2B280'],
    bgGradient: 'from-[#F5F5F0] via-[#9CAF88]/30 to-[#C2B280]/20',
  },
  {
    title: 'Victorian Home Facade Restoration',
    category: 'Residential Exterior',
    description: 'Full exterior restoration of a 1920s Victorian home using WeatherShield Satin in Deep Navy and Cloud White trim, providing 10+ years of weather protection.',
    colors: ['#1E3A5F', '#F5F5F0', '#F59E0B'],
    bgGradient: 'from-[#1E3A5F] via-[#1E3A5F]/80 to-[#F5F5F0]/20',
  },
  {
    title: 'Corporate Office Redesign',
    category: 'Commercial',
    description: 'Professional office space transformed with our Low-VOC collection in Warm Gray and Slate, improving air quality while maintaining a polished corporate aesthetic.',
    colors: ['#9E9E9E', '#708090', '#F5F5F0'],
    bgGradient: 'from-[#9E9E9E] via-[#708090]/40 to-[#F5F5F0]',
  },
  {
    title: 'Rustic Farmhouse Kitchen',
    category: 'Residential Interior',
    description: 'Farmhouse-style kitchen featuring Terracotta accents and Sandstone walls, creating a warm and inviting heart-of-home atmosphere.',
    colors: ['#C2452D', '#C2B280', '#8B5E3C'],
    bgGradient: 'from-[#C2B280] via-[#C2452D]/20 to-[#8B5E3C]/30',
  },
  {
    title: 'Boutique Hotel Lobby',
    category: 'Commercial',
    description: 'Luxury boutique hotel lobby featuring Royal Crimson accent walls and Charcoal wainscoting, creating an atmosphere of refined elegance and drama.',
    colors: ['#B22222', '#36454F', '#FFFFF0'],
    bgGradient: 'from-[#36454F] via-[#B22222]/30 to-[#FFFFF0]/20',
  },
  {
    title: 'Coastal Cottage Exterior',
    category: 'Residential Exterior',
    description: 'Beachfront cottage painted with our WeatherShield line in Ocean Mist and Cloud White, engineered to resist salt spray and UV degradation.',
    colors: ['#6B8E9B', '#F5F5F0', '#87CEEB'],
    bgGradient: 'from-[#87CEEB]/50 via-[#6B8E9B] to-[#F5F5F0]/30',
  },
  {
    title: 'Faux Finishing Master Suite',
    category: 'Specialty',
    description: 'Custom faux finishing techniques including Venetian plaster and color washing in Lavender Dream and Pistachio, creating a one-of-a-kind luxury master suite.',
    colors: ['#C4A7E7', '#93C572', '#F5F5F0'],
    bgGradient: 'from-[#C4A7E7]/40 via-[#93C572]/30 to-[#F5F5F0]',
  },
  {
    title: 'Restaurant Interior Refresh',
    category: 'Commercial',
    description: 'Trendy restaurant interior featuring Burnt Orange feature walls and Mint Fresh accents, creating a vibrant and appetizing dining atmosphere.',
    colors: ['#CC5500', '#98FF98', '#36454F'],
    bgGradient: 'from-[#CC5500] via-[#98FF98]/20 to-[#36454F]/30',
  },
  {
    title: 'Modern Deck & Fence',
    category: 'Residential Exterior',
    description: 'Complete deck and fence treatment using our transparent and semi-transparent exterior stains in Rustic Brown, protecting while enhancing the natural wood grain.',
    colors: ['#8B5E3C', '#D4A017', '#2D5A27'],
    bgGradient: 'from-[#2D5A27]/30 via-[#8B5E3C] to-[#D4A017]/30',
  },
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-gray-50">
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
            Our Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Project Gallery
          </h2>
          <p className="text-gray-600 text-lg">
            Explore our portfolio of completed residential and commercial projects.
            Every project tells a story of color, quality, and craftsmanship.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-brand-teal text-white shadow-md shadow-brand-teal/20'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full text-left group cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 rounded-2xl"
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm group-hover:shadow-lg transition-shadow">
                    {/* Project visual placeholder */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.bgGradient}`}>
                      {/* Color blocks preview */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex gap-1.5">
                          {project.colors.map((color, j) => (
                            <div
                              key={j}
                              className="w-8 h-8 rounded-lg border-2 border-white shadow-sm"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2">
                        <Maximize2 className="w-4 h-4 text-gray-700" />
                        <span className="text-sm font-medium text-gray-700">View Details</span>
                      </div>
                    </div>
                  </div>

                  {/* Project info */}
                  <div className="mt-3 px-1">
                    <h3 className="font-semibold text-gray-900 group-hover:text-brand-teal transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5">{project.category}</p>
                  </div>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Project Detail Dialog */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="sm:max-w-lg">
            {selectedProject && (
              <div className="space-y-4">
                {/* Visual */}
                <div className={`w-full aspect-video rounded-xl bg-gradient-to-br ${selectedProject.bgGradient} relative`}>
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    {selectedProject.colors.map((color, j) => (
                      <div
                        key={j}
                        className="w-10 h-10 rounded-lg border-2 border-white shadow-md"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-xs font-semibold text-brand-teal uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {selectedProject.description}
                </p>
                <div>
                  <p className="text-sm text-gray-500 mb-2">Colors Used</p>
                  <div className="flex gap-2">
                    {selectedProject.colors.map((color, j) => (
                      <div key={j} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
                        <div
                          className="w-4 h-4 rounded-full border border-gray-200"
                          style={{ backgroundColor: color }}
                        />
                        <code className="text-xs font-mono text-gray-700">{color}</code>
                      </div>
                    ))}
                  </div>
                </div>
                <Button
                  asChild
                  className="w-full bg-brand-amber hover:bg-brand-coral text-white font-semibold"
                >
                  <a href="#contact">Start a Similar Project</a>
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
