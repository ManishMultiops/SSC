'use client';

import { 
  Award, Shield, PiggyBank, Truck, 
  Search, Eye, CheckCircle2, Zap, Hourglass 
} from 'lucide-react';

const reasons = [
  {
    title: 'Certified Engineers',
    desc: 'Expert technicians certified to repair Apple, Windows, and gaming motherboards.',
    icon: Award,
    color: 'text-blue-600 bg-blue-50'
  },
  {
    title: 'Original Spare Parts',
    desc: 'We source 100% genuine spares directly from manufacturers with warranty coverage.',
    icon: Shield,
    color: 'text-emerald-600 bg-emerald-50'
  },
  {
    title: 'Affordable Pricing',
    desc: 'Premium repair services and hardware upgrades at highly competitive rates.',
    icon: PiggyBank,
    color: 'text-amber-600 bg-amber-50'
  },
  {
    title: 'Pickup & Drop',
    desc: 'Safe, contactless pickup and delivery service across Chandigarh for your convenience.',
    icon: Truck,
    color: 'text-violet-600 bg-violet-50'
  },
  {
    title: 'Quick Diagnosis',
    desc: 'Advanced equipment to diagnose device faults accurately within hours, not days.',
    icon: Search,
    color: 'text-rose-600 bg-rose-50'
  },
  {
    title: 'Transparent Pricing',
    desc: 'No hidden fees. Full quote provided upfront before starting any repair work.',
    icon: Eye,
    color: 'text-cyan-600 bg-cyan-50'
  },
  {
    title: 'Warranty Included',
    desc: 'All repairs come with our solid 90-day post-repair peace of mind warranty.',
    icon: CheckCircle2,
    color: 'text-indigo-600 bg-indigo-50'
  },
  {
    title: 'Instant Support',
    desc: 'Quick assistance via Call/WhatsApp with a live engineer at Sector 20.',
    icon: Hourglass,
    color: 'text-teal-600 bg-teal-50'
  },
  {
    title: 'Same Day Repair',
    desc: 'Standard repairs (displays, battery, keyboard, cleaning) are completed on the same day.',
    icon: Zap,
    color: 'text-orange-600 bg-orange-50'
  }
];

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-white relative overflow-hidden">
      {/* Visual lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 block mb-3">
            Why Choose Shree Shyam
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-black tracking-tight mb-4">
            Uncompromising Standards. <br />Professional Care.
          </h2>
          <p className="text-sm md:text-base text-black/50 font-light leading-relaxed">
            We operate at the intersection of high technology and personal integrity, setting the benchmark for IT repair services in Chandigarh.
          </p>
        </div>

        {/* Reason Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, idx) => (
            <div
              key={idx}
              className="group mouse-glow-card glass-card rounded-[24px] p-6 border border-black/5 hover:-translate-y-1 hover:border-black/10 hover:shadow-[0_20px_40px_rgba(0,0,0,0.02)] transition-all duration-300 relative flex flex-col items-start animate-fade-in-up"
              style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'both' }}
            >
              {/* Icon Container */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>

              {/* Title */}
              <h3 className="font-display font-semibold text-lg text-black mb-2">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-[13px] text-black/60 font-sans font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
