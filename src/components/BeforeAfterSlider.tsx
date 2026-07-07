'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <section id="before-after" className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      {/* Light glow effects */}
      <div className="absolute top-1/2 left-0 w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 block mb-3">
            Real Restoration Visualizer
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-black tracking-tight mb-4">
            See the Premium Standard in Repair
          </h2>
          <p className="text-sm text-black/50 font-light leading-relaxed">
            Drag the handle to compare a severely overheated, dust-choked motherboard and cooling system before and after our high-end servicing (cleaning, thermal re-pasting, and cable alignment).
          </p>
        </div>

        {/* Interactive Comparison Widget */}
        <div className="relative glass-card rounded-[28px] p-3 shadow-xl max-w-[700px] mx-auto overflow-hidden">
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            className="relative aspect-square w-full rounded-[20px] overflow-hidden select-none cursor-ew-resize"
          >
            {/* Before Image (Dusty motherboard) */}
            <div className="absolute inset-0">
              <Image 
                src="/images/before_clean.png" 
                alt="Laptop Motherboard before cleaning" 
                fill 
                className="object-cover"
                draggable={false}
              />
              <span className="absolute bottom-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-wider text-white">
                Before: Dusty & Overheating
              </span>
            </div>

            {/* After Image Wrapper (Pristine clean) */}
            <div 
              className="absolute inset-0 z-10 overflow-hidden" 
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <Image 
                src="/images/after_clean.png" 
                alt="Laptop Motherboard after premium cleaning" 
                fill 
                className="object-cover"
                draggable={false}
              />
              <span className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-blue-600/90 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-wider text-white">
                After: Thermal Optimization
              </span>
            </div>

            {/* Slider Line / Handle */}
            <div 
              className="absolute top-0 bottom-0 z-20 w-1 bg-white cursor-ew-resize pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Floating handle circles */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-lg border border-black/10">
                <span className="text-[12px] font-extrabold tracking-tight">↔</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature quick links */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 mt-12 text-black/50 text-[11px] font-bold tracking-widest uppercase">
          <span>• Display replacement</span>
          <span>• Hinge rebuilding</span>
          <span>• Keyboard replacement</span>
          <span>• NVMe SSD upgrading</span>
        </div>

      </div>
    </section>
  );
}
