'use client';

import { Shield, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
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
    <footer className="bg-[#FAFAFA] border-t border-black/5 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        
        {/* Brand Block */}
        <div className="md:col-span-4 flex flex-col items-start gap-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md">
              <Shield className="w-4.5 h-4.5 fill-current" />
            </div>
            <div>
              <span className="font-display font-bold text-base tracking-tight block">
                SHREE SHYAM
              </span>
              <span className="text-[9px] uppercase font-bold tracking-widest text-emerald-600 block -mt-1">
                COMPUTERS
              </span>
            </div>
          </div>
          <p className="text-[12px] text-black/55 leading-relaxed font-sans font-light max-w-xs">
            Chandigarh's premium technology sales, hardware upgrade, and micro-soldering service center. Restoring MacBooks, Windows laptops, and gaming PCs since 2012.
          </p>
        </div>

        {/* Quick Navigation Links */}
        <div className="md:col-span-2 flex flex-col items-start gap-4">
          <h4 className="text-[11px] uppercase font-bold tracking-widest text-black/40">Navigation</h4>
          {['services', 'features', 'process', 'before-after', 'gallery', 'faq'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-[12px] font-medium text-black/60 hover:text-black transition-colors capitalize cursor-pointer"
            >
              {item.replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Services Shortcuts */}
        <div className="md:col-span-3 flex flex-col items-start gap-4">
          <h4 className="text-[11px] uppercase font-bold tracking-widest text-black/40">Popular Services</h4>
          {[
            'MacBook Logic Board Repair',
            'Laptop Display Replacement',
            'High-Speed SSD Upgrades',
            'Custom Liquid Cooled Builds',
            'Business AMC Contracts',
            'Chip-Level Motherboard Repair'
          ].map((srv) => (
            <span 
              key={srv}
              className="text-[12px] text-black/60 cursor-default"
            >
              {srv}
            </span>
          ))}
        </div>

        {/* Contact Info */}
        <div className="md:col-span-3 flex flex-col items-start gap-4 text-left">
          <h4 className="text-[11px] uppercase font-bold tracking-widest text-black/40">Contact Lab</h4>
          
          <div className="flex flex-col gap-2.5 text-[12px] text-black/75">
            <span className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              SCO 123, Sector 20-D, Chandigarh
            </span>
            <a href="tel:+917986232775" className="flex items-center gap-2 hover:text-black">
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              +91 79862 32775
            </a>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-blue-600" />
              support@shreeshyamcomputers.com
            </span>
            <span className="text-[10px] text-black/40 uppercase font-bold tracking-widest block mt-2">
              Mon - Sat: 10 AM - 8 PM
            </span>
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-black/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[11px] text-black/40 font-mono">
          © {new Date().getFullYear()} Shree Shyam Computers. All Rights Reserved.
        </p>
        
        <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-black/40">
          <span>Sector 20, Chandigarh</span>
          <span>•</span>
          <span>100% Genuine Spares</span>
          <span>•</span>
          <span>ISO Certified Standards</span>
        </div>
      </div>
    </footer>
  );
}
