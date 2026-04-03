/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  CheckCircle2, 
  MessageCircle,
  Stethoscope,
  Sparkles,
  User,
  ShieldCheck,
  HeartPulse,
  Smile,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const CLINIC_INFO = {
  name: "Shree Shyam Tooth & Aesthetic Care",
  tagline: "Premium Dental, Skin & Hair Clinic",
  doctor: "Dr. Aanchal Agrawal",
  qualification: "Cosmetic Dentist & Cosmetologist",
  phone: "+91 88275 59189",
  whatsapp: "918827559189",
  address: "Electronic Market, near Patnipura Square, Indore, MP – 452011",
  rating: 4.9,
  reviews: 70
};

const SERVICES = [
  { 
    title: "Dental Care", 
    benefit: "Painless root canals & extractions", 
    icon: Smile,
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1470&auto=format&fit=crop"
  },
  { 
    title: "Cosmetic Dentistry", 
    benefit: "Smile makeovers & veneers", 
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1074&auto=format&fit=crop"
  },
  { 
    title: "Teeth Whitening", 
    benefit: "Instant 5-shade brighter smile", 
    icon: HeartPulse,
    image: "https://images.unsplash.com/photo-1667133295352-ef4c83620e8e?q=80&w=729&auto=format&fit=crop"
  },
  { 
    title: "Skin Treatments", 
    benefit: "Advanced glow & anti-aging", 
    icon: Stethoscope,
    image: "https://images.unsplash.com/photo-1667133295308-9ef24f71952e?q=80&w=757&auto=format&fit=crop"
  },
  { 
    title: "Hair Care", 
    benefit: "Effective hair fall solutions", 
    icon: User,
    image: "https://images.unsplash.com/photo-1667133295315-820bb6481730?q=80&w=687&auto=format&fit=crop"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      lenis.destroy();
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-navy selection:bg-teal/10 selection:text-teal">
      {/* Header */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "bg-white/80 backdrop-blur-xl py-4 border-b border-slate-100 shadow-sm" : "bg-transparent py-8"
      )}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-10 h-10 bg-navy rounded-xl flex items-center justify-center shadow-lg">
              <Stethoscope className="text-teal w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl leading-none text-navy">Shree Shyam</span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-teal mt-1">Tooth & Aesthetic</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-10">
            {['Services', 'About', 'Testimonials', 'Contact'].map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="text-sm font-bold text-navy/60 hover:text-teal transition-colors tracking-wide uppercase">{item}</button>
            ))}
            <button onClick={() => scrollTo('contact')} className="bg-navy text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-teal transition-all shadow-xl shadow-navy/10 active:scale-95">Book Appointment</button>
          </div>

          <button className="lg:hidden text-navy" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="fixed inset-0 z-40 bg-white pt-32 px-8 lg:hidden">
            <div className="flex flex-col gap-8">
              {['Services', 'About', 'Testimonials', 'Contact'].map((item) => (
                <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="text-4xl font-display font-bold text-navy text-left">{item}</button>
              ))}
              <div className="pt-8 flex flex-col gap-4">
                <a href={`tel:${CLINIC_INFO.phone}`} className="bg-navy text-white py-5 rounded-2xl font-bold text-center text-lg">Call Now</a>
                <a href={`https://wa.me/${CLINIC_INFO.whatsapp}`} className="bg-teal text-white py-5 rounded-2xl font-bold text-center text-lg">WhatsApp Us</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="relative pt-40 pb-24 lg:pt-56 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img 
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1074&auto=format&fit=crop" 
            alt="Modern Dental and Aesthetic Clinic Interior in Indore" 
            className="w-full h-full object-cover opacity-10 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/90 to-white" />
        </div>
        
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
              <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-100 px-4 py-2 rounded-full mb-8">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200" />)}
                </div>
                <span className="text-xs font-bold text-navy/60 uppercase tracking-widest ml-2">⭐ 4.9 Rating | 70+ Patients</span>
              </div>
              
              <h1 className="text-5xl lg:text-8xl font-display font-bold text-navy leading-[1.05] mb-8 text-balance">
                Advanced Dental & <span className="text-teal">Aesthetic Care</span> in Indore
              </h1>
              
              <p className="text-xl lg:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                Precision treatments with a gentle, patient-first approach. Experience the future of healthcare.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button onClick={() => scrollTo('contact')} className="w-full sm:w-auto bg-navy text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-navy/20 hover:bg-teal hover:-translate-y-1 transition-all">Book Appointment</button>
                <a href={`tel:${CLINIC_INFO.phone}`} className="w-full sm:w-auto bg-white text-navy border border-slate-200 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
                  <Phone size={20} className="text-teal" /> Call Now
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <div className="bg-navy py-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "4.9 ★ Rated Clinic",
              "Gentle & Painless",
              "Modern Equipment",
              "Hygienic Environment"
            ].map((text, i) => (
              <div key={i} className="flex items-center justify-center gap-3 text-white/80 text-sm font-bold uppercase tracking-widest text-center">
                <CheckCircle2 size={18} className="text-teal shrink-0" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <section id="services" className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-teal font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Our Expertise</span>
              <h2 className="text-4xl lg:text-6xl font-display font-bold text-navy">Premium Services</h2>
            </div>
            <p className="text-slate-600 max-w-md lg:text-right">We offer a curated selection of dental and aesthetic treatments designed for lasting results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-[2.5rem] border border-slate-100 premium-shadow hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={`${service.title} treatment at Shree Shyam Clinic Indore`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/0 transition-colors duration-500" />
                </div>
                <div className="p-10">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal group-hover:text-white transition-colors duration-500">
                    <service.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-navy mb-3">{service.title}</h3>
                  <p className="text-slate-500 mb-8 font-medium">{service.benefit}</p>
                  <div className="flex items-center gap-2 text-teal font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More <ArrowRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Doctor */}
      <section id="about" className="py-32 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 relative">
              <div className="aspect-[4/5] bg-slate-100 rounded-[3rem] overflow-hidden relative z-10 shadow-2xl">
                <img 
                  src="https://images.pexels.com/photos/5738735/pexels-photo-5738735.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                  alt={`${CLINIC_INFO.doctor} - Best Cosmetic Dentist and Cosmetologist in Indore`} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl -z-10" />
              <div className="absolute top-1/2 -left-10 -translate-y-1/2 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 hidden lg:block z-20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-teal/10 rounded-full flex items-center justify-center text-teal"><ShieldCheck size={24} /></div>
                  <span className="font-bold text-navy">Certified Expert</span>
                </div>
                <p className="text-sm text-slate-500 font-medium">10+ Years of Excellence</p>
              </div>
            </div>

            <div className="lg:w-1/2">
              <span className="text-teal font-bold uppercase tracking-[0.3em] text-xs mb-4 block">The Specialist</span>
              <h2 className="text-4xl lg:text-6xl font-display font-bold text-navy mb-8 leading-tight">{CLINIC_INFO.doctor}</h2>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed italic font-medium">
                “Every patient deserves clarity, comfort, and confidence in their healthcare journey.”
              </p>
              <p className="text-lg text-slate-500 mb-12 leading-relaxed">
                As a dedicated Cosmetic Dentist & Cosmetologist, Dr. Aanchal Agrawal combines clinical precision with an artistic eye to deliver transformative results. Her patient-first approach ensures every visit is comfortable and rewarding.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div>
                  <h4 className="font-bold text-navy mb-2">Experience</h4>
                  <p className="text-slate-500">Expertise in complex aesthetic procedures.</p>
                </div>
                <div>
                  <h4 className="font-bold text-navy mb-2">Approach</h4>
                  <p className="text-slate-500">Comfort-focused, painless treatments.</p>
                </div>
              </div>
              <button onClick={() => scrollTo('contact')} className="bg-navy text-white px-10 py-5 rounded-2xl font-bold hover:bg-teal transition-all shadow-xl shadow-navy/10">Consult Dr. Aanchal</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 bg-navy text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-6xl font-display font-bold mb-6">Patient Stories</h2>
            <p className="text-white/60 max-w-xl mx-auto">Real experiences from our valued patients who found their confidence with us.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "Very gentle and professional experience. Best dental care in Indore.", author: "Rahul S." },
              { text: "Best dental care for families. The hygiene standards are world-class.", author: "Priya M." },
              { text: "Doctor explains everything clearly. Made me feel very comfortable.", author: "Amit K." }
            ].map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-lg p-10 rounded-[2.5rem] border border-white/10"
              >
                <div className="flex gap-1 text-teal mb-6">
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} className="fill-teal" />)}
                </div>
                <p className="text-xl font-medium mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-teal/20 rounded-full flex items-center justify-center font-bold text-teal">{t.author[0]}</div>
                  <span className="font-bold tracking-widest uppercase text-xs text-white/60">{t.author}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: User, title: "Experienced Doctor", desc: "Expertise you can trust." },
              { icon: ShieldCheck, title: "Hygienic Clinic", desc: "Safety is our priority." },
              { icon: HeartPulse, title: "Personalized Care", desc: "Tailored to your needs." },
              { icon: Smile, title: "Affordable Care", desc: "Premium yet accessible." }
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 group-hover:bg-teal/10 group-hover:text-teal transition-all duration-500">
                  <item.icon size={36} />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{item.title}</h3>
                <p className="text-slate-500 font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[4rem] overflow-hidden shadow-2xl border border-slate-100 flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-20">
              <h2 className="text-4xl lg:text-6xl font-display font-bold text-navy mb-8">Book Your Visit</h2>
              <p className="text-lg text-slate-500 mb-12">Fill out the form below and our team will contact you shortly to confirm your appointment.</p>
              
              <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input type="text" placeholder="Full Name" className="w-full px-8 py-5 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-teal outline-none transition-all font-medium" />
                  <input type="tel" placeholder="Phone Number" className="w-full px-8 py-5 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-teal outline-none transition-all font-medium" />
                </div>
                <textarea placeholder="How can we help you?" rows={4} className="w-full px-8 py-5 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-teal outline-none transition-all font-medium resize-none" />
                <button className="w-full bg-navy text-white py-6 rounded-2xl font-bold text-xl hover:bg-teal transition-all shadow-xl shadow-navy/20">Confirm Appointment</button>
              </form>

              <div className="mt-16 pt-16 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div>
                  <h4 className="font-bold text-navy mb-4 uppercase tracking-widest text-xs">Call Us</h4>
                  <a href={`tel:${CLINIC_INFO.phone}`} className="text-2xl font-display font-bold text-teal hover:text-navy transition-colors">{CLINIC_INFO.phone}</a>
                </div>
                <div>
                  <h4 className="font-bold text-navy mb-4 uppercase tracking-widest text-xs">Location</h4>
                  <p className="text-slate-500 font-medium leading-relaxed">{CLINIC_INFO.address}</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 bg-slate-100 relative min-h-[500px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13113.600420777275!2d75.87500941417032!3d22.732724691610322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd671a424215%3A0x27757448c38e7372!2sShree%20Shyam%20Tooth%20%26%20Aesthetic%20Care%20%7C%20Dental%20clinic%20%7C%20Skin%20%26%20Hair%20clinic%7C%20%7C%20Best%20Cosmetic%20Dentist%20%7C%20Best%20Cosmetologist%20%7C!5e0!3m2!1sen!2sin!4v1775151724833!5m2!1sen!2sin" 
                width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-20 border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-navy rounded-xl flex items-center justify-center"><Stethoscope className="text-teal w-6 h-6" /></div>
              <span className="font-display font-bold text-xl text-navy">Shree Shyam</span>
            </div>
            <div className="flex gap-10 text-sm font-bold text-navy/40 uppercase tracking-widest">
              <a href="#" className="hover:text-teal transition-colors">Privacy</a>
              <a href="#" className="hover:text-teal transition-colors">Terms</a>
              <a href="#" className="hover:text-teal transition-colors">Sitemap</a>
            </div>
            <p className="text-sm text-slate-400 font-medium">© 2026 {CLINIC_INFO.name}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a href={`https://wa.me/${CLINIC_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all animate-pulse-soft"
      >
        <MessageCircle size={32} fill="currentColor" />
      </a>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-t border-slate-100 p-4 lg:hidden flex gap-4">
        <a href={`tel:${CLINIC_INFO.phone}`} className="flex-1 bg-navy text-white py-4 rounded-2xl font-bold text-center flex items-center justify-center gap-2">
          <Phone size={18} /> Call Now
        </a>
        <a href={`https://wa.me/${CLINIC_INFO.whatsapp}`} className="flex-1 bg-teal text-white py-4 rounded-2xl font-bold text-center flex items-center justify-center gap-2">
          <MessageCircle size={18} /> WhatsApp
        </a>
      </div>
    </div>
  );
}
