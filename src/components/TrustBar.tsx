'use client';

const brands = [
  { name: 'Apple', logo: ' Apple' },
  { name: 'HP', logo: 'HP' },
  { name: 'Dell', logo: 'DELL' },
  { name: 'Lenovo', logo: 'Lenovo' },
  { name: 'ASUS', logo: 'ASUS' },
  { name: 'Acer', logo: 'acer' },
  { name: 'MSI', logo: 'msi' },
  { name: 'Samsung', logo: 'SAMSUNG' },
  { name: 'Intel', logo: 'intel' },
  { name: 'AMD', logo: 'AMD' },
  { name: 'NVIDIA', logo: 'NVIDIA' },
];

export default function TrustBar() {
  return (
    <section className="py-10 border-y border-black/5 bg-[#FAFAFA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-6">
        <span className="text-[10px] uppercase font-bold tracking-widest text-black/40">
          Certified repairs & sales support for all industry giants
        </span>
      </div>

      <div className="relative flex overflow-x-hidden w-full">
        {/* Infinite slider container */}
        <div className="flex gap-20 animate-marquee whitespace-nowrap py-4">
          {Array.from({ length: 4 }).flatMap((_, i) => 
            brands.map((brand, idx) => (
              <div 
                key={`${brand.name}-${i}-${idx}`} 
                className="flex items-center justify-center text-black/35 hover:text-black/80 transition-colors duration-300 font-display text-lg md:text-xl font-extrabold tracking-tight cursor-default"
              >
                {brand.logo}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
