'use client';

import { Facebook, Instagram, Twitter, Linkedin, Phone, Mail } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';

const footerLinks = {
  services: [
    { label: 'Paint Production', href: '#services' },
    { label: 'Color Consultation', href: '#services' },
    { label: 'Interior Decoration', href: '#services' },
    { label: 'Exterior Decoration', href: '#services' },
  ],
  products: [
    { label: 'Emulsion', href: '#colors' },
    { label: 'Satin', href: '#colors' },
    { label: 'Matte', href: '#colors' },
    { label: 'Texcot', href: '#colors' },
    { label: 'Gravitex', href: '#colors' },
  ],
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* CTA Banner */}
      <div className="bg-brand-teal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Ready to Transform Your Space?
              </h3>
              <p className="text-white/80 mt-1">
                Book your free consultation today and let our experts guide you.
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 bg-white text-brand-teal-dark font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Get Started Free
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center shrink-0 ring-2 ring-white/30">
              <Image
                src="/logo.png"
                alt="WeatherGuard Logo"
                width={48}
                height={48}
                className="h-7 w-auto object-contain"
              />
            </div>
              <div>
                <span className="text-lg font-bold text-white">WeatherGuard</span>
                <p className="text-[10px] uppercase tracking-widest text-brand-amber leading-none">
                  Paints & Colors
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-4">
              Premium paint production and expert color consultation for
              residential and commercial projects. Protecting and beautifying
              spaces since 2011.
            </p>
            <div className="space-y-2 mb-6">
              <a href="tel:08033461821" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                08033461821
              </a>
              <a href="mailto:Obiagwuchukwuka@gmail.com" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                Obiagwuchukwuka@gmail.com
              </a>
            </div>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand-teal flex items-center justify-center transition-colors"
                  aria-label="Social media link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Products</h4>
            <ul className="space-y-2.5">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-white/10 my-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} WeatherGuard Paints. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

