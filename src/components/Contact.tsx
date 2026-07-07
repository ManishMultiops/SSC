'use client';

import { useState } from 'react';
import { 
  MapPin, Phone, MessageSquare, Mail, 
  Clock, Calendar, Sparkles, CheckCircle2, Ticket
} from 'lucide-react';

export default function Contact() {
  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [device, setDevice] = useState('Laptop');
  const [prefDate, setPrefDate] = useState('');
  const [message, setMessage] = useState('');
  
  // Submit state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [genTicketId, setGenTicketId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate a random ticket code to link back to the Repair Status Tracker
    const randomSuffix = Math.floor(100 + Math.random() * 900); // 3 digit code
    const ticket = `SSC-${randomSuffix}`;
    
    setGenTicketId(ticket);
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setPrefDate('');
    setMessage('');
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[45%] h-[45%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[45%] h-[45%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Column: Details & Map */}
        <div className="lg:col-span-5 flex flex-col gap-8 w-full">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 block mb-3">
              Get in Touch
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-black tracking-tight mb-4">
              Visit Our Service Lab in Chandigarh
            </h2>
            <p className="text-sm text-black/50 font-light leading-relaxed">
              Have a query? Drop by our workshop, call us, or schedule your repair below. We are located in the heart of Sector 20 computer market.
            </p>
          </div>

          {/* Quick Contact Cards */}
          <div className="flex flex-col gap-4">
            {/* Address */}
            <div className="flex gap-4 p-4 rounded-2xl border border-black/5 bg-[#FAFAFA]">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xs uppercase text-black/40 tracking-wider">Address</h4>
                <p className="text-sm font-semibold text-black mt-1">SCO 123, Sector 20-D, Chandigarh, 160020</p>
              </div>
            </div>

            {/* Call */}
            <a 
              href="tel:+917986232775"
              className="flex gap-4 p-4 rounded-2xl border border-black/5 bg-[#FAFAFA] hover:bg-black/5 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xs uppercase text-black/40 tracking-wider">Call Hotline</h4>
                <p className="text-sm font-semibold text-black mt-1">+91 79862 32775</p>
              </div>
            </a>

            {/* Email */}
            <div className="flex gap-4 p-4 rounded-2xl border border-black/5 bg-[#FAFAFA]">
              <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600 shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xs uppercase text-black/40 tracking-wider">Email support</h4>
                <p className="text-sm font-semibold text-black mt-1">support@shreeshyamcomputers.com</p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="flex gap-4 p-4 rounded-2xl border border-black/5 bg-[#FAFAFA]">
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xs uppercase text-black/40 tracking-wider">Working Hours</h4>
                <p className="text-sm font-semibold text-black mt-1">Mon - Sat: 10:00 AM - 8:00 PM</p>
                <p className="text-[10px] text-black/40">Sunday Closed</p>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="rounded-[24px] overflow-hidden border border-black/5 shadow-md aspect-16/10 w-full relative bg-black/5">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.4079861642236!2d76.78465987627443!3d30.720977274589252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed19827051df%3A0x647413d09a25b3ef!2sSector%2020D%2C%20Sector%2020%2C%20Chandigarh%2C%20160020!5e0!3m2!1sen!2sin!4v1717833900000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Shree Shyam Computers Location Map"
            />
          </div>
        </div>

        {/* Right Column: Appointment Form */}
        <div className="lg:col-span-7 w-full">
          <div className="glass-card rounded-[28px] border border-black/5 p-8 md:p-10 shadow-xl min-h-[500px] flex flex-col justify-center">
            {!isSubmitted ? (
              <form 
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 animate-fade-in"
              >
                <h3 className="font-display font-bold text-xl text-black mb-2 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Book Repair Appointment
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-1.5 block">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe" 
                      className="w-full px-4 py-3 rounded-xl border border-black/10 text-xs text-black focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-1.5 block">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210" 
                      className="w-full px-4 py-3 rounded-xl border border-black/10 text-xs text-black focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-1.5 block">Device Category</label>
                    <select 
                      value={device}
                      onChange={(e) => setDevice(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-black/10 text-xs text-black focus:outline-none focus:border-blue-600 bg-white"
                    >
                      <option value="Laptop">Windows Laptop</option>
                      <option value="MacBook">Apple MacBook / iMac</option>
                      <option value="Desktop">Desktop Tower</option>
                      <option value="Gaming PC">Custom Gaming PC</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-1.5 block">Preferred Date</label>
                    <input 
                      type="date" 
                      required
                      value={prefDate}
                      onChange={(e) => setPrefDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-black/10 text-xs text-black focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-1.5 block">Issue Description (Optional)</label>
                  <textarea 
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="My laptop fan is making clicking noises and running very slow..." 
                    className="w-full px-4 py-3 rounded-xl border border-black/10 text-xs text-black focus:outline-none focus:border-blue-600 bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[12px] font-bold tracking-wider uppercase shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all duration-300 mt-2 cursor-pointer"
                >
                  Submit Booking Appointment
                </button>
              </form>
            ) : (
              <div 
                className="flex flex-col items-center text-center gap-6 animate-fade-in"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl text-black">Booking Confirmed!</h3>
                  <p className="text-xs text-black/55 mt-2">
                    Thank you, {name}. Your appointment is scheduled for {prefDate}. We will contact you shortly to confirm timings.
                  </p>
                </div>

                {/* Generated Ticket Sheet Mock */}
                <div className="w-full max-w-sm rounded-[20px] border border-dashed border-black/15 bg-black/5 p-6 text-left font-mono">
                  <div className="flex justify-between items-center border-b border-black/5 pb-4 mb-4">
                    <div>
                      <span className="text-[10px] text-black/40 block">MERCHANT</span>
                      <span className="text-xs font-bold text-black">SHREE SHYAM COMPUTERS</span>
                    </div>
                    <Ticket className="w-5 h-5 text-blue-600" />
                  </div>

                  <div className="space-y-2.5 text-[11px] text-black/75">
                    <div className="flex justify-between">
                      <span className="text-black/40">TICKET NO</span>
                      <strong className="text-blue-600">{genTicketId}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-black/40">CUSTOMER</span>
                      <span>{name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-black/40">DEVICE</span>
                      <span>{device}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-black/40">SCHEDULED</span>
                      <span>{prefDate}</span>
                    </div>
                  </div>

                  <div className="border-t border-black/5 mt-4 pt-4 text-center">
                    <span className="text-[9px] text-black/40 block">TRACK STATUS ONLINE WITH TICKET ID</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <button
                    onClick={() => {
                      const trackerInput = document.querySelector('input[placeholder*="Ticket ID"]') as HTMLInputElement;
                      if (trackerInput) {
                        trackerInput.value = genTicketId;
                      }
                      const element = document.getElementById('interactive-tools');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="flex-1 py-3.5 rounded-xl bg-black text-white text-[11px] font-bold tracking-wider uppercase transition-colors"
                  >
                    Track Job Sheet
                  </button>
                  
                  <button
                    onClick={resetForm}
                    className="py-3.5 px-6 rounded-xl border border-black/10 text-black hover:bg-black/5 text-[11px] font-bold tracking-wider uppercase transition-colors"
                  >
                    Book Another
                  </button>
                </div>

              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
