'use client';

import { useState } from 'react';
import { 
  Laptop, Monitor, Cpu, HardDrive, 
  AppWindow, RefreshCw, ShieldAlert, Grid, 
  Keyboard, Tv, BatteryCharging, Wind, 
  Thermometer, Image, ShoppingCart, DollarSign, 
  Wifi, Printer, Calendar, Briefcase, Search, ArrowUpRight
} from 'lucide-react';

const categories = ['All', 'Repairs', 'Upgrades', 'Sales & AMC', 'Other Services'];

const servicesList = [
  { title: 'Laptop Repair', cat: 'Repairs', icon: Laptop, desc: 'Professional repairs for all brands. Screen, hinge, power issue, keyboard repairs.' },
  { title: 'Desktop Repair', cat: 'Repairs', icon: Monitor, desc: 'Diagnostics & components replacements for office, student, and design desktops.' },
  { title: 'MacBook Repair', cat: 'Repairs', icon: Laptop, desc: 'Specialized Apple repairs: Logic board, screen replacement, flexgate issue, liquid damage.' },
  { title: 'Gaming PC Assembly', cat: 'Sales & AMC', icon: Cpu, desc: 'Tailored liquid-cooled builds. Premium cable management & hardware component optimization.' },
  { title: 'SSD Upgrade', cat: 'Upgrades', icon: HardDrive, desc: 'Supercharge speed. Install PCIe NVMe/SATA SSDs with complete OS migration.' },
  { title: 'RAM Upgrade', cat: 'Upgrades', icon: Grid, desc: 'Boost multitasking speed. Dual-channel memory upgrades for laptops & workstations.' },
  { title: 'Windows Installation', cat: 'Other Services', icon: AppWindow, desc: 'Genuine Windows 11/10 setup, drivers installation, and optimization configurations.' },
  { title: 'Data Recovery', cat: 'Other Services', icon: RefreshCw, desc: 'Recover lost files, photos, & workspace documents from crashed HDDs, SSDs, & USBs.' },
  { title: 'Virus Removal', cat: 'Other Services', icon: ShieldAlert, desc: 'Thorough malware clean, security patches deployment, & premium antivirus setup.' },
  { title: 'Motherboard Repair', cat: 'Repairs', icon: Grid, desc: 'Advanced micro-soldering, IC chip replacement, short circuit diagnosis, charging issues.' },
  { title: 'Keyboard Repair', cat: 'Repairs', icon: Keyboard, desc: 'Quick replacement for faulty, sticky keys or liquid damaged laptop keyboard units.' },
  { title: 'Display Replacement', cat: 'Repairs', icon: Tv, desc: 'IPS/OLED screens replacement. Crystal clear displays with zero dead pixels guarantee.' },
  { title: 'Battery Replacement', cat: 'Repairs', icon: BatteryCharging, desc: 'Replace swelling or rapidly draining batteries with original brand cells.' },
  { title: 'Laptop Cleaning', cat: 'Other Services', icon: Wind, desc: 'Complete teardown and cleaning of fan, heat dissipators, and internal components.' },
  { title: 'Thermal Paste', cat: 'Upgrades', icon: Thermometer, desc: 'Apply high-end thermal pastes (Arctic MX-4/Noctua) to resolve overheating issues.' },
  { title: 'Laptop Skin Installation', cat: 'Other Services', icon: Image, desc: 'Premium vinyl skin application for scratch protection and custom styling.' },
  { title: 'Old Laptop Purchase', cat: 'Sales & AMC', icon: ShoppingCart, desc: 'Get instant cash valuation for your old, functional, or scrap laptop devices.' },
  { title: 'Old Laptop Sale', cat: 'Sales & AMC', icon: DollarSign, desc: 'Buy certified, thoroughly tested pre-owned laptops with warranty support.' },
  { title: 'Networking', cat: 'Other Services', icon: Wifi, desc: 'Office Wi-Fi setup, LAN cabling, router settings, and firewall configurations.' },
  { title: 'Printer Installation', cat: 'Other Services', icon: Printer, desc: 'Configure Wi-Fi, laser, ink-tank printers, and driver setup for office workflows.' },
  { title: 'AMC Services', cat: 'Sales & AMC', icon: Calendar, desc: 'Annual Maintenance Contracts for small offices, maintaining hardware uptime.' },
  { title: 'Corporate IT Support', cat: 'Sales & AMC', icon: Briefcase, desc: 'Complete office server, workstation, backup, and network maintenance solutions.' },
];

export default function Services() {
  const [selectedCat, setSelectedCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = servicesList.filter((item) => {
    const matchesCategory = selectedCat === 'All' || item.cat === selectedCat;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const triggerWhatsApp = (serviceName: string) => {
    const msg = `Hi Shree Shyam Computers, I want to inquire about: ${serviceName}. Please share details and pricing.`;
    const url = `https://wa.me/917986232775?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="services" className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 right-[15%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-[15%] w-[40%] h-[40%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 block mb-3">
              Comprehensive Technology Services
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-black tracking-tight">
              Premium Sales, Repair & Upgrades Under One Roof
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full border border-black/10 bg-white text-[13px] text-black focus:outline-none focus:border-blue-600 transition-colors"
            />
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12 border-b border-black/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-5 py-2 rounded-full text-[12px] font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                selectedCat === cat
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15'
                  : 'bg-white border border-black/5 text-black/60 hover:text-black hover:border-black/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[400px]">
          {filteredServices.map((item, idx) => (
            <div
              key={item.title}
              className="group mouse-glow-card glass-card rounded-[24px] p-6 border border-black/5 flex flex-col justify-between h-64 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.02)] transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${idx * 30}ms`, animationFillMode: 'both' }}
            >
              <div>
                {/* Service Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-black/5 flex items-center justify-center text-black group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-black/35 px-2 py-0.5 rounded bg-black/5">
                    {item.cat}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-semibold text-lg text-black mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[12px] text-black/60 font-sans font-light leading-relaxed line-clamp-3">
                  {item.desc}
                </p>
              </div>

              {/* Footer Action Button */}
              <button
                onClick={() => triggerWhatsApp(item.title)}
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-black/75 hover:text-blue-600 transition-colors mt-4 self-start group/btn cursor-pointer"
              >
                Book Service
                <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>
        
        {filteredServices.length === 0 && (
          <div className="text-center py-20">
            <p className="text-black/50 text-sm">No services match your query. Try another keyword!</p>
          </div>
        )}
      </div>
    </section>
  );
}
