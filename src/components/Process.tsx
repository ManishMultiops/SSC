'use client';

import { 
  CalendarDays, ClipboardCheck, ThumbsUp, 
  Wrench, Activity, Truck 
} from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Book Repair',
    desc: 'Schedule your appointment online, via call/WhatsApp, or drop in at Sector 20.',
    icon: CalendarDays,
    color: 'border-blue-500/20 text-blue-600 bg-blue-50'
  },
  {
    step: '02',
    title: 'Free Diagnosis',
    desc: 'Our certified engineers inspect the hardware and pinpoint the exact source of issue.',
    icon: ClipboardCheck,
    color: 'border-amber-500/20 text-amber-600 bg-amber-50'
  },
  {
    step: '03',
    title: 'Price Approval',
    desc: 'We present a transparent pricing estimate. Repair only begins upon your confirmation.',
    icon: ThumbsUp,
    color: 'border-emerald-500/20 text-emerald-600 bg-emerald-50'
  },
  {
    step: '04',
    title: 'Expert Repair',
    desc: 'Precise component repair or upgrades are executed in our ESD-safe clean workshop.',
    icon: Wrench,
    color: 'border-violet-500/20 text-violet-600 bg-violet-50'
  },
  {
    step: '05',
    title: 'Quality Testing',
    desc: '28-point performance audits, benchmarks, and thermal stress testing checks.',
    icon: Activity,
    color: 'border-rose-500/20 text-rose-600 bg-rose-50'
  },
  {
    step: '06',
    title: 'Safe Delivery',
    desc: 'Receive your restored device with original warranty documentation at pickup or home.',
    icon: Truck,
    color: 'border-teal-500/20 text-teal-600 bg-teal-50'
  }
];

export default function Process() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    }
  };

  return (
    <section id="process" className="py-24 bg-white relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 right-0 w-[50%] h-[50%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 block mb-3">
            Our Workflow
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-black tracking-tight mb-4">
            How We Restore Your Devices
          </h2>
          <p className="text-sm text-black/50 font-light leading-relaxed">
            A frictionless, transparent, and professional repair journey designed around your convenience and piece of mind.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="relative p-6 rounded-[24px] glass-card border border-black/5 flex flex-col justify-between h-56 hover:shadow-[0_20px_40px_rgba(0,0,0,0.02)] transition-shadow duration-300 animate-fade-in-up"
              style={{ animationDelay: `${idx * 60}ms`, animationFillMode: 'both' }}
            >
              <div>
                {/* Step badge and icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display font-extrabold text-3xl text-black/10 tracking-tight">
                    {item.step}
                  </span>
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.color}`}>
                    <item.icon className="w-4 h-4" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display font-semibold text-lg text-black mb-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[12px] text-black/60 font-sans font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Connecting line indicators for desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 translate-x-1/2 w-4 h-px border-t border-dashed border-black/20 z-20 pointer-events-none" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
