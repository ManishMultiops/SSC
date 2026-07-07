'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, ShieldAlert, Phone, Sparkles } from 'lucide-react';

interface Message {
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  isStreaming?: boolean;
}

export default function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: 'Hello! Welcome to Shree Shyam Computers. I am your AI Support Assistant. How can I help you today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickReplies = [
    { label: 'SSD Upgrade Price', query: 'What is the price for a 512GB SSD upgrade?' },
    { label: 'Shop Location', query: 'Where is your shop located in Sector 20?' },
    { label: 'MacBook Repair', query: 'Do you repair dead MacBook motherboards?' },
    { label: 'Repair Warranty', query: 'What is your warranty policy on repairs?' }
  ];

  const responses: Record<string, string> = {
    'ssd': 'A 512GB high-speed NVMe SSD upgrade costs approximately ₹2,500 - ₹3,200 (includes brand warranty, OS installation, and data transfer). It takes about 1 hour to complete at our Sector 20 lab.',
    'location': 'Our service center is located at SCO 123, Sector 20-D, Chandigarh. We are open from Monday to Saturday, 10:00 AM to 8:00 PM. We are closed on Sundays.',
    'macbook': 'Yes, we specialize in Apple MacBook logic board repairs (liquid damage, power IC short circuit, backlight flexgate fixes). We perform micro-soldering under microscopes, saving you up to 70% compared to brand service center card replacements.',
    'warranty': 'We provide a 90-day post-repair warranty on all micro-soldered components. External hardware parts like SSDs or RAM sticks carry their official manufacturer warranty (typically 3 to 5 years).',
    'default': 'Thank you for your message! To get an exact diagnostic quote or speak to a live technician immediately, you can call us directly at +91 79862 32775 or message our WhatsApp support desk.'
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = { sender: 'user', text, timestamp: timeStr };
    
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Formulate response
    const normalizedText = text.toLowerCase();
    let replyText = responses.default;
    
    if (normalizedText.includes('ssd') || normalizedText.includes('upgrade') || normalizedText.includes('slow')) {
      replyText = responses.ssd;
    } else if (normalizedText.includes('location') || normalizedText.includes('address') || normalizedText.includes('where') || normalizedText.includes('sector')) {
      replyText = responses.location;
    } else if (normalizedText.includes('mac') || normalizedText.includes('apple') || normalizedText.includes('logic') || normalizedText.includes('motherboard')) {
      replyText = responses.macbook;
    } else if (normalizedText.includes('warranty') || normalizedText.includes('guarantee')) {
      replyText = responses.warranty;
    }

    setTimeout(() => {
      setIsTyping(false);
      const botMsg: Message = { sender: 'bot', text: replyText, timestamp: timeStr };
      setMessages((prev) => [...prev, botMsg]);
    }, 1500);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        
        {/* Floating Call Button */}
        <a 
          href="tel:+917986232775"
          className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-lg shadow-emerald-500/25 transition-transform hover:scale-105"
        >
          <Phone className="w-5 h-5" />
        </a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-xl shadow-blue-500/30 transition-transform hover:scale-105 cursor-pointer relative"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
          
          {/* Notification Dot */}
          {!isOpen && (
            <span className="absolute top-0 right-0 w-3 h-3 bg-rose-500 border-2 border-white rounded-full animate-ping" />
          )}
        </button>
      </div>

      {/* Chat Popover Window */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-6 w-[360px] max-w-[calc(100vw-32px)] h-[500px] rounded-[24px] overflow-hidden glass-card border border-black/5 shadow-2xl z-40 flex flex-col justify-between animate-fade-in-up"
        >
          {/* Header */}
          <div className="p-4 bg-blue-600 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5 text-white animate-pulse" />
              </div>
              <div>
                <h4 className="text-xs font-bold tracking-wider uppercase">Shree Shyam AI</h4>
                <span className="text-[9px] text-white/70 block -mt-0.5">Online Support Desk</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Message Area */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-[#FAFAFA]/50">
            {messages.map((msg, i) => (
              <div 
                key={i} 
                className={`flex flex-col max-w-[80%] ${
                  msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                }`}
              >
                <div className={`p-3 rounded-2xl text-[12px] leading-relaxed font-sans ${
                  msg.sender === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-black border border-black/5 rounded-tl-none shadow-sm'
                }`}>
                  {msg.text}
                </div>
                <span className="text-[8px] text-black/35 mt-1 font-mono">{msg.timestamp}</span>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex flex-col items-start max-w-[80%] self-start">
                <div className="bg-white border border-black/5 p-3 rounded-2xl rounded-tl-none shadow-sm text-xs flex gap-1">
                  <span className="w-1.5 h-1.5 bg-black/30 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-black/30 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                  <span className="w-1.5 h-1.5 bg-black/30 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Bottom Input Area */}
          <div className="p-3 border-t border-black/5 bg-white flex flex-col gap-2">
            
            {/* Quick Replies Carousel (only shown at start or when empty inputs) */}
            {messages.length <= 2 && !isTyping && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {quickReplies.map((qr) => (
                  <button
                    key={qr.label}
                    onClick={() => handleSend(qr.query)}
                    className="whitespace-nowrap px-3 py-1.5 rounded-full border border-black/5 bg-[#FAFAFA] text-[10px] font-bold text-black/60 hover:text-blue-600 hover:border-blue-600/35 transition-colors cursor-pointer"
                  >
                    {qr.label}
                  </button>
                ))}
              </div>
            )}

            {/* Chat Input Field */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ask a question..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSend(inputVal); }}
                className="flex-1 px-3 py-2 border border-black/10 rounded-xl text-xs text-black focus:outline-none focus:border-blue-600 bg-white"
              />
              <button
                onClick={() => handleSend(inputVal)}
                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center cursor-pointer shadow-md"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      )}
    </>
  );
}
