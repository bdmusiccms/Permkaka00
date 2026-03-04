/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Globe, 
  Scale, 
  RefreshCw, 
  Briefcase, 
  MessageSquare, 
  Mail, 
  Phone, 
  MapPin,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface TrademarkStatus {
  serialNumber: string;
  status: 'Registered' | 'Pending' | 'Expired' | 'Not Found';
  owner: string;
  filingDate: string;
  class: string;
}

// --- Mock Data ---
const SERVICES: Service[] = [
  {
    id: 'registration',
    title: 'Trademark Registration',
    description: 'Complete trademark registration services to protect your brand identity locally and internationally.',
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    id: 'protection',
    title: 'Legal Protection',
    description: 'Take legal steps against trademark infringement and unauthorized use of your registered trademarks.',
    icon: <Scale className="w-6 h-6" />,
  },
  {
    id: 'search',
    title: 'Trademark Search',
    description: 'Comprehensive trademark search services to ensure your brand is unique and available for registration.',
    icon: <Search className="w-6 h-6" />,
  },
  {
    id: 'monitoring',
    title: 'Infringement Monitoring',
    description: 'Continuous monitoring of trademark databases and marketplaces to detect potential infringements.',
    icon: <AlertCircle className="w-6 h-6" />,
  },
  {
    id: 'international',
    title: 'International Protection',
    description: 'Secure trademark protection in multiple countries through international trademark agreements.',
    icon: <Globe className="w-6 h-6" />,
  },
  {
    id: 'renewal',
    title: 'Renewal Services',
    description: 'Timely renewal of your trademark registrations to ensure continuous protection of your brand.',
    icon: <RefreshCw className="w-6 h-6" />,
  },
];

const MOCK_TRADEMARKS: Record<string, TrademarkStatus> = {
  '123456': {
    serialNumber: '123456',
    status: 'Registered',
    owner: 'Global Tech Solutions Ltd.',
    filingDate: '2022-05-15',
    class: 'Class 9 (Software)',
  },
  '789012': {
    serialNumber: '789012',
    status: 'Pending',
    owner: 'Eco-Friendly Goods Co.',
    filingDate: '2023-11-02',
    class: 'Class 21 (Household)',
  },
};

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>
            Trademark<span className="text-blue-600">BD</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#verify" 
            className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-sm"
          >
            Verify Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="block text-base font-medium text-slate-600 hover:text-blue-600"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#verify" 
                className="block bg-blue-600 text-white px-5 py-3 rounded-xl text-center font-semibold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Verify Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-indigo-100/50 rounded-full blur-3xl opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
              <ShieldCheck className="w-4 h-4" />
              Trusted Brand Protection
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Protect Your <span className="text-blue-600">Brand Identity</span> Instantly
            </h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl">
              Use our trademark verification system to check the status of your registered trademark and access your official documents. Comprehensive services for businesses in Bangladesh.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#verify" className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2">
                Get Started <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#services" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                Our Services
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-8 border-t border-slate-200 pt-8">
              <div>
                <div className="text-2xl font-bold text-slate-900">10k+</div>
                <div className="text-sm text-slate-500">Trademarks Filed</div>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div>
                <div className="text-2xl font-bold text-slate-900">99%</div>
                <div className="text-sm text-slate-500">Success Rate</div>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div>
                <div className="text-2xl font-bold text-slate-900">24/7</div>
                <div className="text-sm text-slate-500">Expert Support</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white p-4 rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100">
              <img 
                src="https://picsum.photos/seed/legal/800/600" 
                alt="Trademark Protection" 
                className="rounded-2xl w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 z-20 hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Verified Status</div>
                  <div className="text-xs text-slate-500">Official Documentation Ready</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const VerificationSection = () => {
  const [serial, setSerial] = useState('');
  const [status, setStatus] = useState<TrademarkStatus | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serial.trim()) return;

    setIsSearching(true);
    setStatus(null);
    setError('');

    // Simulate API call
    setTimeout(() => {
      const result = MOCK_TRADEMARKS[serial];
      if (result) {
        setStatus(result);
      } else {
        setError('No trademark found with this serial number. Please check and try again.');
      }
      setIsSearching(false);
    }, 1500);
  };

  return (
    <section id="verify" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Trademark Verification</h2>
          <p className="text-slate-600">Enter your trademark serial number below to verify its status and access the official documentation.</p>
        </div>

        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Enter Serial Number (e.g. 123456)" 
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                value={serial}
                onChange={(e) => setSerial(e.target.value)}
              />
            </div>
            <button 
              type="submit" 
              disabled={isSearching}
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all disabled:opacity-70 flex items-center justify-center gap-2 min-w-[160px]"
            >
              {isSearching ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : (
                'Verify Status'
              )}
            </button>
          </form>

          <AnimatePresence mode="wait">
            {isSearching && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-slate-500 font-medium">Searching database...</p>
              </motion.div>
            )}

            {status && !isSearching && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
              >
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${status.status === 'Registered' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Status</div>
                      <div className={`text-lg font-bold ${status.status === 'Registered' ? 'text-green-600' : 'text-yellow-600'}`}>{status.status}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Serial Number</div>
                    <div className="text-lg font-bold text-slate-900">#{status.serialNumber}</div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-6">
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Owner</div>
                    <div className="font-semibold text-slate-900">{status.owner}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Filing Date</div>
                    <div className="font-semibold text-slate-900">{status.filingDate}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Classification</div>
                    <div className="font-semibold text-slate-900">{status.class}</div>
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <button className="text-blue-600 font-bold text-sm flex items-center gap-2 hover:underline">
                    Download Official Certificate <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {error && !isSearching && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-50 p-6 rounded-2xl border border-red-100 flex items-start gap-4"
              >
                <div className="bg-red-100 p-2 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h4 className="font-bold text-red-900 mb-1">Search Failed</h4>
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Our Comprehensive Services</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">We offer a full range of trademark services to protect your brand identity and intellectual property in Bangladesh and worldwide.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{service.description}</p>
              <div className="mt-6">
                <button className="text-blue-600 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/office/800/1000" 
                alt="Our Office" 
                className="w-full object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600 rounded-3xl -z-10 opacity-10" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-600 rounded-full -z-10 opacity-10 blur-2xl" />
            
            <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20">
              <div className="text-3xl font-bold text-slate-900 mb-1">Since 2015</div>
              <div className="text-slate-600 text-sm">Protecting brands across Bangladesh with integrity and expertise.</div>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-6">
              About Online Trademark
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Dedicated to Protecting Your <span className="text-blue-600">Brand Identity</span></h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Online Trademark was founded with the mission to make trademark protection accessible and straightforward for businesses of all sizes. We understand that your brand is one of your most valuable assets, and we're committed to helping you protect it.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Our team of trademark experts and legal professionals work together to provide comprehensive trademark services, from initial registration to enforcement against infringement.
            </p>

            <div className="space-y-4">
              {[
                'Expert trademark registration services',
                'Comprehensive infringement monitoring',
                'International trademark protection',
                'Legal support for trademark disputes',
                'User-friendly verification system'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="bg-blue-100 p-1 rounded-full">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
                Read Our Full Story
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6 tracking-tight">Get in Touch</h2>
            <p className="text-slate-400 mb-12 max-w-md">
              Have questions about trademark registration or need legal advice? Our team of experts is here to help you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-600/20 p-3 rounded-xl text-blue-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Email Us</div>
                  <div className="text-lg font-medium">legal@trademarkbd.online</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-blue-600/20 p-3 rounded-xl text-blue-500">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Call Us</div>
                  <div className="text-lg font-medium">+880 1234 567890</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-blue-600/20 p-3 rounded-xl text-blue-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Visit Us</div>
                  <div className="text-lg font-medium">123 Intellectual Property Ave, Dhaka, Bangladesh</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-400 mb-2">Full Name</label>
                  <input type="text" className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-400 mb-2">Email Address</label>
                  <input type="email" className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-2">Subject</label>
                <input type="text" className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white" placeholder="Trademark Inquiry" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2">
                Send Message <MessageSquare className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Trademark<span className="text-blue-600">BD</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Protecting your brand identity through comprehensive trademark services and legal support for businesses in Bangladesh and worldwide.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer">
                <Globe className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer">
                <Briefcase className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#home" className="hover:text-blue-500 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-blue-500 transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-blue-500 transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-blue-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Our Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-blue-500 transition-colors">Trademark Registration</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Trademark Search</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Legal Protection</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">International Trademarks</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-500" />
                legal@trademarkbd.online
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-500" />
                +880 1234 567890
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-500 mt-1" />
                123 IP Avenue, Dhaka, Bangladesh
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 Trademark BD Online. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <VerificationSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
