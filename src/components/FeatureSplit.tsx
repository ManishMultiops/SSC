'use client';

import { ShieldCheck, Sparkles, Zap, Award, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

const points = [
  { title: 'ISO Standard Diagnostics & Testing', desc: 'Every laptop/desktop runs through a rigorous 28-point post-repair diagnostic stress test.' },
  { title: 'Direct Brand Sourcing Protocol', desc: 'Replacement chips, ICs, keyboards, and SSDs are sourced from original manufacturers.' },
  { title: 'Fast-Track ESD Protected Lab', desc: 'Repairs are executed in clean, electrostatic discharge (ESD) safe workspaces.' },
];

export default function FeatureSplit() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    }
  };

  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Image Section */}
        <div className="lg:col-span-6 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
          
          {/* Glass frame */}
          <div className="relative rounded-[28px] overflow-hidden glass-card p-2 shadow-2xl shadow-black/5 aspect-4/3 w-full">
            <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-black/5">
              <Image
                src="/images/luxury_center.png"
                alt="Premium boutique laptop service lounge"
                fill
                className="object-cover hover:scale-[1.02] transition-transform duration-750"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
              
              {/* Overlay highlight badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/50 shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-spin" style={{ animationDuration: '6s' }} />
                <span className="text-[10px] font-bold uppercase tracking-wider text-black">
                  Elite Partner Authorized
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content Section */}
        <div className="lg:col-span-6 flex flex-col items-start animate-fade-in-up">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 block mb-3">
            Why Chandigarh Trusts Shree Shyam
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-black tracking-tight leading-tight mb-6">
            A Luxury Servicing Experience for your Everyday Tech
          </h2>
          <p className="text-sm text-black/55 font-light leading-relaxed mb-8">
            Unlike traditional computer shops, we believe in technical excellence and customer respect. We treat every device like a piece of high-art, ensuring perfect assembly, dust-free internals, and thermal optimizations.
          </p>

          {/* Animated Bullet Points */}
          <div className="flex flex-col gap-6 mb-10 w-full">
            {points.map((pt, i) => (
              <div 
                key={i} 
                className="flex items-start gap-4 animate-fade-in-up"
                style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'both' }}
              >
                <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-500/20 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm text-black mb-1">{pt.title}</h4>
                  <p className="text-[12px] text-black/50 font-sans font-light leading-relaxed">{pt.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Statistics Grid Highlights */}
          <div className="grid grid-cols-3 gap-6 w-full border-t border-black/5 pt-8">
            {[
              { num: "10+", label: "Years in Chandigarh", icon: Award },
              { num: "99.2%", label: "Success Rate", icon: ShieldCheck },
              { num: "30 Mins", label: "Avg Diagnosis", icon: Zap },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-start gap-1">
                <span className="font-display font-bold text-2xl text-black leading-none">{stat.num}</span>
                <span className="text-[10px] uppercase font-bold tracking-wide text-black/45">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
