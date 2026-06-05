'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const faqs = [
    {
      question: "How often should I visit a dentist?",
      answer: "We recommend visiting the dentist for a professional check-up and cleaning every 6 months. However, if you have specific dental conditions, we may suggest more frequent visits."
    },
    {
      question: "Are dental implants permanent?",
      answer: "Yes, dental implants are designed to be a permanent solution for missing teeth. With proper oral hygiene and regular check-ups, they can last a lifetime."
    },
    {
      question: "Is cosmetic dentistry safe?",
      answer: "Absolutely. We use industry-approved, state-of-the-art materials and techniques. All our cosmetic procedures are performed by highly trained professionals in a sterile environment."
    },
    {
      question: "How long does a routine cleaning take?",
      answer: "A standard check-up and cleaning usually takes between 30 to 45 minutes. First-time visits might take a bit longer as we conduct a comprehensive examination."
    },
    {
      question: "Do you offer emergency dental consultations?",
      answer: "Yes, we prioritize dental emergencies. If you are experiencing severe pain, swelling, or have suffered dental trauma, please contact our clinic immediately."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-sky-500 uppercase mb-3">FAQ</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h3>
          <p className="text-lg text-slate-600">
            Find answers to common questions about our clinic and dental treatments.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-semibold text-slate-900 pr-4">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-sky-500 shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
