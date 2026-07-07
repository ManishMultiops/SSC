'use client';

const items = [
  { title: 'Store Interior', desc: 'Minimalist customer service counter & lounge.', style: 'col-span-1 md:col-span-2 row-span-1', gradient: 'from-blue-500/10 to-transparent' },
  { title: 'Repair Lab', desc: 'Solder & diagnostic workstations.', style: 'col-span-1 row-span-1', gradient: 'from-indigo-500/10 to-transparent' },
  { title: 'Gaming PC Build', desc: 'Premium liquid-cooled customized builds.', style: 'col-span-1 row-span-2', gradient: 'from-emerald-500/10 to-transparent' },
  { title: 'Laptop Upgrade', desc: 'High-speed DDR4/DDR5 & NVMe installations.', style: 'col-span-1 md:col-span-2 row-span-1', gradient: 'from-violet-500/10 to-transparent' },
  { title: 'SSD Installation', desc: 'Restoring older systems with flash speeds.', style: 'col-span-1 row-span-1', gradient: 'from-amber-500/10 to-transparent' },
  { title: 'Customer Delivery', desc: 'Safe delivery checklist testing.', style: 'col-span-1 md:col-span-2 row-span-1', gradient: 'from-rose-500/10 to-transparent' },
  { title: 'Elite Accessories', desc: 'Mechanical keyboards and gaming mice.', style: 'col-span-1 row-span-1', gradient: 'from-cyan-500/10 to-transparent' },
  { title: 'Repair Tools', desc: 'Premium ESD screwdrivers & magnetic trays.', style: 'col-span-1 row-span-1', gradient: 'from-teal-500/10 to-transparent' },
  { title: 'RGB Workstation', desc: 'Dream setups designed for power users.', style: 'col-span-1 md:col-span-2 row-span-1', gradient: 'from-orange-500/10 to-transparent' },
];

export default function Gallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[45%] h-[45%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 block mb-3">
            Visual Showroom
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-black tracking-tight mb-4">
            Where Craft Meets Hardware
          </h2>
          <p className="text-sm text-black/50 font-light leading-relaxed">
            Take a look inside our clean service boutique, our micro-soldering labs, and check out some custom workstation builds completed for Chandigarh clients.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`${item.style} group relative rounded-[24px] border border-black/5 bg-white p-6 overflow-hidden flex flex-col justify-between hover:shadow-[0_20px_40px_rgba(0,0,0,0.02)] transition-shadow duration-300 cursor-default animate-fade-in-up`}
              style={{ animationDelay: `${idx * 40}ms`, animationFillMode: 'both' }}
            >
              {/* Background gradient lighting overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-40 group-hover:opacity-60 transition-opacity duration-300`} />
              
              {/* Ambient lighting line grid */}
              <div className="absolute inset-0 tech-grid opacity-10 group-hover:opacity-20 transition-opacity" />

              {/* Top Row: Luxury Label */}
              <div className="flex items-center justify-between z-10">
                <span className="text-[9px] uppercase font-bold tracking-widest text-black/30">
                  SSC / LABS
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 scale-0 group-hover:scale-100 transition-transform duration-300" />
              </div>

              {/* Bottom Row: Info */}
              <div className="z-10 mt-auto">
                <h3 className="font-display font-bold text-base text-black mb-1 group-hover:text-blue-600 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-[11px] text-black/50 font-sans font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
