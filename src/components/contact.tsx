'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

const contactInfo = [
  {
    label: 'Call Us',
    value: '08033461821',
    sub: 'Mon-Fri 8am-6pm, Sat 9am-4pm',
    icon: Phone,
  },
  {
    label: 'WhatsApp',
    value: '08074883518',
    sub: 'Chat with us anytime',
    icon: MessageCircle,
  },
  {
    label: 'Email Us',
    value: 'Obiagwuchukwuka@gmail.com',
    sub: 'We respond within 24 hours',
    icon: Mail,
  },
  {
    label: 'Working Hours',
    value: 'Mon-Sat: 8am - 6pm',
    sub: 'Sun: 10am - 4pm',
    icon: Clock,
  },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setIsSubmitting(false);
    setSubmitted(true);
    toast({
      title: 'Consultation Requested!',
      description: 'We will get back to you within 24 hours.',
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-gray-50">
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
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Book Your Free Consultation
          </h2>
          <p className="text-gray-600 text-lg">
            Whether you need help choosing the perfect color or want a full
            project quote, our team is ready to assist. Your first consultation
            is always free.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 sm:p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      <CheckCircle2 className="w-16 h-16 text-brand-teal mx-auto mb-4" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Thank You!
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Your consultation request has been received. Our team will
                      contact you within 24 hours to schedule your appointment.
                    </p>
                    <Button
                      onClick={() => setSubmitted(false)}
                      variant="outline"
                      className="border-brand-teal text-brand-teal hover:bg-brand-teal/5"
                    >
                      Submit Another Request
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="John Smith"
                          required
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          required
                          className="h-11"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="0800 000 0000"
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="service">Service Needed *</Label>
                        <Select required>
                          <SelectTrigger className="h-11">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="interior">
                              Interior Painting
                            </SelectItem>
                            <SelectItem value="exterior">
                              Exterior Painting
                            </SelectItem>
                            <SelectItem value="consultation">
                              Color Consultation
                            </SelectItem>
                            <SelectItem value="commercial">
                              Commercial Project
                            </SelectItem>
                            <SelectItem value="products">
                              Buy Paint Products
                            </SelectItem>
                            <SelectItem value="other">
                              Other
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Project Details</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your project — the space size, your timeline, any color preferences, etc."
                        rows={4}
                        className="resize-none"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-amber hover:bg-brand-coral text-white font-semibold h-12 text-base shadow-lg shadow-brand-amber/20 hover:shadow-brand-coral/20 transition-all"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Submitting...
                        </span>
                      ) : (
                        'Request Free Consultation'
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((info, i) => {
              const Icon = info.icon;

              return (
                <Card key={i} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 bg-brand-teal/10 rounded-xl flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-brand-teal" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {info.label}
                      </p>
                      <p className="text-gray-700 mt-0.5">{info.value}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{info.sub}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {/* Map placeholder */}
            <Card className="border-0 shadow-sm overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-brand-teal/10 to-brand-amber/10 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-brand-teal/40 mx-auto mb-2" />
                  <p className="text-sm text-gray-500 font-medium">
                    119 Okigwe Road, Aba, Abia State.
                  </p>
                  <p className="text-sm text-gray-500">Nigeria, 450211</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
