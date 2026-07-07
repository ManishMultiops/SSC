'use client';

import { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Sanjeev Malhotra',
    role: 'Software Architect, Sector 35',
    text: 'My MacBook Pro M1 logic board was declared dead by the official service center. They asked for ₹48,000 for replacement. Shree Shyam Computers fixed it at chip-level for just ₹8,500! Absolute lifesavers. Highly professional engineers.',
    rating: 5,
  },
  {
    name: 'Pooja Chawla',
    role: 'Creative Director, Sector 15',
    text: 'Built my high-end video editing workstation here. The cable management, choice of thermal paste, and quiet liquid cooling configuration are impeccable. Truly Chandigarh\'s premium computer workshop.',
    rating: 5,
  },
  {
    name: 'Vikramjit Singh',
    role: 'E-commerce Owner, Mohali',
    text: 'Incredibly fast service. Got my office laptop keyboard and battery replaced here in under 2 hours. Honest diagnosis, transparent pricing, and genuine spare parts. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Dr. Ananya Ray',
    role: 'Professor, PEC Chandigarh',
    text: 'Excellent service quality. They upgraded the RAM and SSD on our research lab computers. The performance is outstanding, and their transparent pricing policy is highly commendable.',
    rating: 5,
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Light background lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 block mb-3">
            Client Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-black tracking-tight mb-4">
            Endorsed by Tech Professionals
          </h2>
          <p className="text-sm text-black/50 font-light leading-relaxed">
            See why software developers, digital designers, and local businesses trust us with their computer hardware.
          </p>
        </div>

        {/* Carousel Card Slider */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <div
            key={index}
            className="w-full glass-card border border-black/5 rounded-[28px] p-8 md:p-12 shadow-xl relative text-left animate-fade-in"
          >
            {/* Quote Icon */}
            <Quote className="absolute right-8 top-8 w-12 h-12 text-blue-600/5" />

            {/* Stars */}
            <div className="flex items-center gap-1 mb-6">
              {Array.from({ length: testimonials[index].rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
              ))}
            </div>

            {/* Feedback text */}
            <p className="text-base md:text-lg text-black/80 font-sans font-light leading-relaxed mb-8 italic">
              "{testimonials[index].text}"
            </p>

            {/* Client Info */}
            <div>
              <h4 className="font-display font-bold text-black text-sm">
                {testimonials[index].name}
              </h4>
              <p className="text-[11px] font-medium text-black/40 uppercase tracking-wider mt-0.5">
                {testimonials[index].role}
              </p>
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-center gap-4 mt-8 absolute -bottom-16 left-1/2 -translate-x-1/2 z-20">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-black/10 hover:border-black/30 bg-white text-black transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-black/10 hover:border-black/30 bg-white text-black transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
