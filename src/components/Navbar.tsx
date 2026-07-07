'use client';

import { useState, useEffect } from 'react';
import { Shield, Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'py-4 bg-white/90 backdrop-blur-md border-b border-black/5 shadow-[0_4px_30px_rgba(0,0,0,0.02)]' 
        : 'py-6 bg-transparent border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
            <Shield className="w-5 h-5 fill-current" />
          </div>
          <div>
            <span className="font-display font-bold text-lg tracking-tight block">
              SHREE SHYAM
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 block -mt-1">
              COMPUTERS
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {['services', 'features', 'process', 'before-after', 'gallery', 'faq'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-[13px] font-medium text-black/60 hover:text-black transition-colors duration-200 uppercase tracking-wider cursor-pointer"
            >
              {item.replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+917986232775"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-black/10 hover:border-black/30 text-[13px] font-semibold text-black transition-all duration-300 bg-white"
          >
            <Phone className="w-4 h-4 text-blue-600" />
            +91 79862 32775
          </a>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-[13px] font-semibold shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all duration-300 cursor-pointer"
          >
            Book Repair
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="lg:hidden flex items-center gap-3">
          <a
            href="tel:+917986232775"
            className="p-2 rounded-xl border border-black/5 bg-white text-blue-600 hover:bg-black/5 transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl border border-black/5 bg-white text-black hover:bg-black/5 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed top-[73px] left-0 right-0 bottom-0 bg-white/95 backdrop-blur-lg z-40 border-t border-black/5 p-6 animate-fade-in flex flex-col justify-between">
          <div className="flex flex-col gap-6 pt-4">
            {['services', 'features', 'process', 'before-after', 'gallery', 'faq'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-left text-lg font-display font-semibold text-black/70 hover:text-black py-2 border-b border-black/5 transition-colors cursor-pointer capitalize"
              >
                {item.replace('-', ' ')}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 pb-8">
            <a
              href="tel:+917986232775"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl border border-black/10 text-sm font-semibold text-black bg-white"
            >
              <Phone className="w-4 h-4 text-blue-600" />
              Call +91 79862 32775
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full py-4 rounded-2xl bg-blue-600 text-white text-sm font-semibold shadow-lg shadow-blue-500/20 text-center cursor-pointer"
            >
              Book Repair Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
