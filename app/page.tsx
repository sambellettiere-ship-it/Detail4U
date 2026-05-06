'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Mail, Car, CheckCircle2, Star, Menu, X, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const SERVICES = [
  {
    title: 'Exterior Detailing',
    price: 'From $100',
    description: 'Complete exterior wash, clay bar treatment, wax application, and tire dressing to restore that showroom shine.',
    features: ['Hand Wash & Dry', 'Clay Bar Treatment', 'Premium Carnauba Wax', 'Wheel & Tire Cleaning', 'Window Cleaning'],
  },
  {
    title: 'Interior Detailing',
    price: 'From $120',
    description: 'Deep clean of all interior surfaces, vacuuming, upholstery extraction, and leather conditioning.',
    features: ['Thorough Vacuum', 'Carpet & Seat Extraction', 'Leather Cleaning & Conditioning', 'Dashboard & Console Detail', 'Odor Neutralizer'],
  },
  {
    title: 'Full Detail Package',
    price: 'From $200',
    description: 'The ultimate treatment. Combines our premium interior and exterior packages for a complete vehicle refresh.',
    features: ['Everything in Exterior', 'Everything in Interior', 'Engine Bay Wipe Down', 'Headlight Restoration', 'Air Freshener included'],
  }
];

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    text: 'Detail4U made my 5-year-old SUV look like it just rolled out of the dealership. They were professional and the attention to detail was unbelievable!',
    rating: 5,
  },
  {
    name: 'James T.',
    text: 'Best detailing service in Tolono. I drop my truck off every few months and Ty always does a phenomenal job.',
    rating: 5,
  },
  {
    name: 'Emily R.',
    text: 'They managed to get out coffee stains I thought were permanent. Excellent service and very friendly!',
    rating: 5,
  }
];

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-cyan-500/30 relative">
      
      {/* Background Atmosphere */}
      <div className="fixed top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-900/20 to-transparent pointer-events-none z-0"></div>
      <div className="fixed -bottom-48 -left-48 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                <Car className="h-6 w-6 text-black" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white uppercase italic text-shadow">Detail4U</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-sm font-medium hover:text-cyan-400 transition-colors uppercase tracking-widest text-cyan-400">Services</a>
              <a href="#testimonials" className="text-sm font-medium hover:text-cyan-400 transition-colors uppercase tracking-widest">Testimonials</a>
              <a href="#contact" className="text-sm font-medium hover:text-cyan-400 transition-colors uppercase tracking-widest">Contact</a>
              <a href="#booking" className="px-5 py-2.5 bg-cyan-500 text-neutral-950 font-bold rounded-lg hover:bg-cyan-400 transition-all shadow-[0_10px_30px_rgba(6,182,212,0.3)] uppercase text-sm tracking-wider">
                Book Now
              </a>
            </div>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-neutral-300 hover:text-cyan-400 transition-colors">
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-neutral-900 border-b border-neutral-800/50 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium hover:text-cyan-400 uppercase tracking-widest text-cyan-400">Services</a>
              <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium hover:text-cyan-400 uppercase tracking-widest">Testimonials</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium hover:text-cyan-400 uppercase tracking-widest">Contact</a>
              <a href="#booking" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-bold text-cyan-500 uppercase tracking-widest">Book Now</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden z-10">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2070&auto=format&fit=crop" 
            alt="Car detailing background" 
            fill
            className="object-cover opacity-20 filter contrast-125"
            referrerPolicy="no-referrer"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <MapPin className="h-4 w-4" /> Tolono, IL
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tight mb-6 uppercase">
              Showroom <br className="hidden md:block"/><span className="text-cyan-500 block">Finish.</span> Every Time.
            </h1>
            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto md:mx-0 font-medium">
              We bring your vehicle back to life with professional interior and exterior detailing services. High-end car care you can trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#booking" className="inline-flex items-center justify-center px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-bold uppercase tracking-wider transition-all shadow-[0_10px_30px_rgba(6,182,212,0.3)] rounded-lg">
                Book Appointment <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a href="tel:2174173080" className="inline-flex items-center justify-center px-8 py-4 bg-neutral-900/50 hover:bg-neutral-800 text-white font-bold uppercase tracking-wider transition-all border border-neutral-700/50 rounded-lg backdrop-blur-sm">
                <Phone className="ml-2 h-5 w-5 text-cyan-500" /> (217) 417-3080
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 border-y border-neutral-800/50 relative z-10 bg-neutral-900/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">Our Offerings</h2>
            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Detailing Packages</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-neutral-900/50 backdrop-blur-md border border-neutral-800 rounded-2xl p-8 flex flex-col group hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all"
              >
                <div className="mb-4">
                  <h4 className="text-2xl font-bold uppercase mb-2">{service.title}</h4>
                  <div className="text-cyan-500 font-bold uppercase tracking-widest text-sm">{service.price}</div>
                </div>
                <p className="text-neutral-400 mb-8 max-w-sm">{service.description}</p>
                <ul className="space-y-4 mb-8 flex-1">
                  {service.features.map(feature => (
                    <li key={feature} className="flex items-start text-sm text-neutral-300">
                      <CheckCircle2 className="h-5 w-5 text-cyan-500 mr-3 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href="#booking" className="w-full text-center py-3.5 border border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-neutral-950 font-bold uppercase tracking-widest text-xs rounded-lg transition-all">
                  Select Package
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">Client Feedback</h2>
            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight">What Our Customers Say</h3>
            <p className="text-neutral-400 mt-4 max-w-2xl mx-auto">Check out our public Testimonials folder for more reviews from our amazing local community.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-neutral-900/30 border border-neutral-800 p-8 rounded-xl relative backdrop-blur-sm hover:border-cyan-500/30 transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-cyan-500 text-cyan-500" />
                  ))}
                </div>
                <p className="text-sm text-neutral-300 italic mb-6 leading-relaxed">&quot;{testimonial.text}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-cyan-500/20 flex items-center justify-center rounded-full border border-cyan-500/50">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
                  </div>
                  <span className="font-bold text-neutral-500 uppercase tracking-widest text-[10px]">
                    {testimonial.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Booking Section */}
      <section id="contact" className="py-24 border-t border-neutral-800/50 relative z-10 bg-neutral-900/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Info */}
            <div className="lg:w-1/3">
              <h3 className="text-4xl font-black uppercase tracking-tight mb-8">Get In Touch</h3>
              <p className="text-sm text-neutral-400 mb-10 leading-relaxed text-balance">We are conveniently located in Tolono, IL. Reach out to schedule your detail or ask any questions about our services.</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <MapPin className="h-5 w-5 text-cyan-500 shrink-0" />
                  <p className="text-sm text-neutral-400">205 West Strong Street, Tolono, IL</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <Phone className="h-5 w-5 text-cyan-500 shrink-0" />
                  <p className="text-sm text-neutral-400 font-mono">
                    <a href="tel:2174173080" className="hover:text-cyan-400 transition-colors">(217) 417-3080</a>
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-cyan-500 shrink-0 mt-0.5" />
                  <div className="text-sm text-neutral-400 font-mono w-full max-w-[200px]">
                    <div className="flex justify-between mb-2">
                      <span>Mon - Fri</span>
                      <span className="text-white">6:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sat - Sun</span>
                      <span className="text-neutral-600">CLOSED</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Mail className="h-5 w-5 text-cyan-500 shrink-0" />
                  <p className="text-sm text-neutral-400 font-mono">
                    <a href="mailto:tygotti44@gmail.com" className="hover:text-cyan-400 transition-colors">tygotti44@gmail.com</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div id="booking" className="lg:w-2/3 bg-neutral-900/50 p-6 md:p-10 rounded-2xl border border-neutral-800 shadow-2xl backdrop-blur-md">
              <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-6 border-b border-neutral-800/50 pb-4">
                 Book Your Session
              </h3>
              
              {formStatus === 'success' ? (
                <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-8 rounded-xl text-center">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                  </div>
                  <h4 className="text-xl font-bold mb-2 uppercase tracking-wide">Request Sent</h4>
                  <p className="text-sm text-green-400/80">Thanks for reaching out. We will contact you shortly to confirm your appointment details.</p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      id="name" 
                      required
                      className="w-full bg-neutral-800/80 border border-neutral-800/50 rounded-lg p-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 text-neutral-200 placeholder:text-neutral-500 transition-colors"
                      placeholder="Full Name"
                    />
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      className="w-full bg-neutral-800/80 border border-neutral-800/50 rounded-lg p-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 text-neutral-200 placeholder:text-neutral-500 transition-colors font-mono"
                      placeholder="Phone Number"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full bg-neutral-800/80 border border-neutral-800/50 rounded-lg p-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 text-neutral-200 placeholder:text-neutral-500 transition-colors font-mono"
                      placeholder="Email Address (Optional)"
                    />
                    <input 
                      type="text" 
                      id="vehicle" 
                      required
                      className="w-full bg-neutral-800/80 border border-neutral-800/50 rounded-lg p-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 text-neutral-200 placeholder:text-neutral-500 transition-colors"
                      placeholder="Vehicle Make/Model"
                    />
                  </div>

                  <select 
                    id="service" 
                    className="w-full bg-neutral-800/80 border border-neutral-800/50 rounded-lg p-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 text-neutral-400 transition-colors appearance-none"
                  >
                    <option value="exterior">Exterior Detailing</option>
                    <option value="interior">Interior Detailing</option>
                    <option value="full">Full Detail Package</option>
                    <option value="other">Other / Not Sure</option>
                  </select>

                  <textarea 
                    id="message" 
                    rows={3}
                    className="w-full bg-neutral-800/80 border border-neutral-800/50 rounded-lg p-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 text-neutral-200 placeholder:text-neutral-500 transition-colors resize-none"
                    placeholder="Additional Notes / Preferred Date"
                  ></textarea>

                  <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className="w-full py-4 mt-2 bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-bold uppercase tracking-widest text-sm rounded-lg transition-all shadow-[0_10px_30px_rgba(6,182,212,0.3)] disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {formStatus === 'submitting' ? 'Processing...' : 'Confirm Appointment'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-4 md:px-10 py-6 border-t border-neutral-800/50 text-[10px] text-neutral-500 flex flex-col md:flex-row justify-between uppercase tracking-widest bg-neutral-950/80 backdrop-blur-sm gap-4 items-center md:items-start text-center md:text-left">
        <span>Detail4U &copy; {new Date().getFullYear()} - Tolono IL&apos;s Premiere Detailing Lab</span>
        <span className="font-mono">Contact: tygotti44@gmail.com</span>
      </footer>
    </div>
  );
}
