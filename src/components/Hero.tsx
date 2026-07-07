'use client';

import { Phone, ArrowRight, MessageCircle, Star, Award, Settings, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden tech-grid">
      {/* Background Lighting Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[120px] pulse-glow pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-500/10 blur-[120px] pulse-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10">
        
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left animate-fade-in-up">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/5 bg-white shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="text-[11px] uppercase tracking-wider font-bold text-black/75">
              Chandigarh's Most Trusted Service
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-black leading-[1.08] tracking-tight mb-6">
            Chandigarh's Most <br />
            <span className="shimmer-text">Trusted Computer</span> Experts
          </h1>

          {/* Subheadline */}
          <p className="text-base md:text-lg text-black/60 max-w-xl font-sans font-light leading-relaxed mb-8">
            Professional Laptop & Desktop Sales, Repair, Upgrades, Annual Maintenance, Gaming PC Builds & Genuine Parts — All Under One Roof in Sector 20.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-12">
            <button
              onClick={() => scrollToSection('contact')}
              className="group flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-[13px] font-bold shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300 w-full sm:w-auto cursor-pointer"
            >
              Book Repair
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <a
              href="https://wa.me/917986232775?text=Hi%20Shree%20Shyam%20Computers,%20I%20want%20to%20inquire%20about%20a%20computer%20repair/upgrade."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-black/10 hover:border-black/30 text-[13px] font-bold text-black bg-white hover:bg-black/5 transition-all duration-300 w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600 fill-current" />
              WhatsApp Us
            </a>

            <a
              href="tel:+917986232775"
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-black/10 hover:border-black/30 text-[13px] font-bold text-black bg-white hover:bg-black/5 transition-all duration-300 w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 text-blue-600" />
              Call Now
            </a>
          </div>

          {/* Floating Statistics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full border-t border-black/5 pt-8">
            {[
              { val: "★★★★★", label: "Rated by Customers", icon: Star, color: "text-amber-500" },
              { val: "1000+", label: "Devices Repaired", icon: Settings, color: "text-blue-500" },
              { val: "500+", label: "Happy Clients", icon: Award, color: "text-emerald-500" },
              { val: "Same Day", label: "Repair Service", icon: Zap, color: "text-violet-500" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-start gap-1">
                <div className="flex items-center gap-1.5">
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  <span className="font-display font-bold text-sm text-black">{stat.val}</span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-black/40">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Graphic Column */}
        <div 
          className="lg:col-span-5 flex justify-center relative animate-fade-in-up"
          style={{ animationDelay: '200ms', animationFillMode: 'both' }}
        >
          {/* Main Glowing Border container */}
          <div className="relative group w-full max-w-[480px] aspect-square rounded-[28px] overflow-hidden glass-card p-2 shadow-2xl shadow-black/5">
            {/* Inner mouse glow container */}
            <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-black/5">
              <Image
                src="/images/hero_repair.png"
                alt="Premium repair workstation"
                fill
                priority
                className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
              
              {/* Glass overlay highlight */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              
              {/* Overlay Badges */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 z-20">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/70 backdrop-blur-md border border-white/40 shadow-md">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-[10px] font-bold tracking-wider uppercase text-black">
                    Warranty Support
                  </span>
                </div>
                
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/70 backdrop-blur-md border border-white/40 shadow-md">
                  <Zap className="w-4 h-4 text-blue-600" />
                  <span className="text-[10px] font-bold tracking-wider uppercase text-black">
                    100% Genuine Parts
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity pointer-events-none">
        <span className="text-[9px] uppercase font-bold tracking-widest text-black/50">Scroll to Explore</span>
        <div className="w-5 h-9 rounded-full border border-black/20 flex justify-center p-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
