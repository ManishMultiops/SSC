'use client';

import { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'How long do standard laptop or desktop repairs take?',
    a: 'Basic repairs such as screen replacements, keyboard swaps, battery replacements, and SSD upgrades are usually completed within 1 to 3 hours (same-day repair). Advanced chip-level motherboard repairing or liquid spill treatments can take 24 to 48 hours for diagnostic cycles.'
  },
  {
    q: 'What kind of warranty support do you provide?',
    a: 'We offer a robust 90-day post-repair warranty on all chips and components serviced by us. Hardware upgrades (like Crucial, Kingston, Samsung SSDs or RAM sticks) carry their respective manufacturer warranties ranging from 3 to 5 years.'
  },
  {
    q: 'Is my personal data safe during the diagnosis or repair?',
    a: 'Absolutely. We adhere to a strict customer data safety protocol. For OS reinstalls or upgrades, we clone your data securely. We do not require your OS password for standard hardware testing unless specific software driver validation is requested.'
  },
  {
    q: 'Do you charge a diagnostic fee if I decide not to proceed?',
    a: 'Our hardware diagnosis at the shop in Sector 20 is completely free. We inspect the device, identify the fault, and provide an upfront quote. If you decide not to proceed, you can collect your device with zero charges.'
  },
  {
    q: 'Do you support pickup and drop services in Chandigarh?',
    a: 'Yes, we provide safe contactless pickup and drop service across Chandigarh, Mohali, and Panchkula for a nominal logistical fee. Standard pickups can be booked via call, WhatsApp, or through our website form.'
  },
  {
    q: 'Which computer brands do you repair and service?',
    a: 'We offer complete service support for all major computer brands including Apple MacBook, iMac, HP, Dell, Alienware, Lenovo, ThinkPad, ASUS, ROG, Acer, MSI, Samsung, and custom desktop towers.'
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 block mb-3">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-black tracking-tight mb-4">
            Frequently Asked Queries
          </h2>
          <p className="text-sm text-black/50 font-light leading-relaxed">
            Get instant answers to common questions about timelines, warranty coverage, data safety, and pricing.
          </p>
        </div>

        {/* Accordion Wrapper */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div 
                key={idx}
                className="rounded-[20px] border border-black/5 bg-white overflow-hidden hover:shadow-lg hover:shadow-black/5 transition-all duration-300"
              >
                {/* Header button */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <HelpCircle className={`w-4.5 h-4.5 shrink-0 ${isOpen ? 'text-blue-600' : 'text-black/40'} transition-colors`} />
                    <span className="font-display font-bold text-sm md:text-base text-black">
                      {faq.q}
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-full border border-black/5 flex items-center justify-center text-black shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-blue-50/50' : 'bg-white'}`}>
                    {isOpen ? <Minus className="w-3.5 h-3.5 text-blue-600" /> : <Plus className="w-3.5 h-3.5 text-black/40" />}
                  </div>
                </button>

                {/* Animated content drawer */}
                <div
                  className={`transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6 pt-4 border-t border-black/5 text-[13px] text-black/60 font-sans font-light leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
