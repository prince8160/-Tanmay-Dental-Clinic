'use client';

import { Phone, MessageCircle } from 'lucide-react';

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-4">
      {/* Call Button */}
      <a 
        href="tel:+919714824821"
        className="w-14 h-14 bg-sky-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-sky-500/30 hover:scale-110 transition-transform relative group"
        aria-label="Call Clinic"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Call Now
        </span>
      </a>
      
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/919714824821?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Tanmay%20Dental%20Clinic."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/30 hover:scale-110 transition-transform relative group"
        aria-label="WhatsApp Clinic"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
}
