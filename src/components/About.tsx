'use client';

import { ShieldCheck, Heart, Sparkles, Milestone } from 'lucide-react';

export default function About() {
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
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[40%] h-[40%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column: Brand Story */}
        <div className="lg:col-span-7 flex flex-col items-start animate-fade-in-up">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 block mb-3">
            About Shree Shyam Computers
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-black tracking-tight leading-tight mb-6">
            Pioneering Honest Technical Excellence Since 2012
          </h2>
          
          <div className="space-y-6 text-sm text-black/60 font-light leading-relaxed font-sans">
            <p>
              Shree Shyam Computers was founded in Chandigarh with a single, clear objective: to dismantle the lack of trust in the computer service industry by creating an open, transparent, and premium service destination.
            </p>
            <p>
              Located in Sector 20, we have grown from a small shop to a highly equipped micro-soldering and testing repair laboratory. Over the past decade, we have repaired more than 10,000 laptops, gaming computers, and MacBooks, catering to PEC university students, corporate design offices, IT professionals, and PC gamers.
            </p>
            <p>
              Our operations are built on three non-negotiable principles: absolute price transparency (no approvals, no billing), 100% original brand spares, and a certified ESD safe work ethic. We welcome you to experience high-end engineering service.
            </p>
          </div>
        </div>

        {/* Right Column: Values Grid */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          {[
            { title: 'The Honesty Pledge', desc: 'No false faults. If a wire is loose, we only charge for fixing the wire.', icon: ShieldCheck, color: 'text-blue-600 bg-blue-50/50' },
            { title: 'Technical Mastery', desc: 'Chip-level logic board repairs under industrial microscopes.', icon: Sparkles, color: 'text-violet-600 bg-violet-50/50' },
            { title: 'Client First Focus', desc: 'Contactless pickup, live updates, and direct call support lines.', icon: Heart, color: 'text-rose-600 bg-rose-50/50' },
            { title: 'Warranty Solidified', desc: 'Every repair is certified with our standard post-repair warranty.', icon: Milestone, color: 'text-emerald-600 bg-emerald-50/50' },
          ].map((val, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-[24px] border border-black/5 bg-[#FAFAFA] flex flex-col items-start hover:shadow-lg hover:shadow-black/5 transition-all duration-300"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${val.color}`}>
                <val.icon className="w-4 h-4" />
              </div>
              <h4 className="font-display font-semibold text-sm text-black mb-1">{val.title}</h4>
              <p className="text-[11px] text-black/50 font-sans font-light leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
