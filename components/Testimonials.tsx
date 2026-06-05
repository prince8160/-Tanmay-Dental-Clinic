'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Image from 'next/image';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Patient",
      rating: 5,
      text: "The best dental experience I've ever had. The clinic feels like a premium hospital, and Dr. Tanmay is extremely professional. The entire process for my implants was painless and smooth.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Priya Desai",
      role: "Patient",
      rating: 5,
      text: "Absolutely impeccable hygiene and state-of-the-art equipment. I came in for cosmetic dentistry and my smile looks incredibly natural. Highly recommend Tanmay Dental Clinic.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Amit Patel",
      role: "Patient",
      rating: 5,
      text: "Professionalism at its peak. The staff is polite, the doctors explain everything in detail before starting the treatment, and the follow-up care is fantastic.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-sky-500 uppercase mb-3">Patient Stories</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900">
            Trusted by Thousands of Patients
          </h3>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Decorative quotes */}
          <div className="absolute top-0 left-0 -translate-x-4 -translate-y-8 text-sky-100 dark:text-slate-800 z-0">
            <Quote className="w-32 h-32 rotate-180" />
          </div>

          <div className="relative z-10 bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex gap-1 mb-6 text-amber-400">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-slate-700 font-medium leading-relaxed mb-8 italic">
                  &quot;{testimonials[currentIndex].text}&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden relative border-2 border-sky-100">
                    <Image
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      fill
                      className="object-cover"
                      unoptimized
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-left">
                    <h5 className="font-bold text-slate-900">{testimonials[currentIndex].name}</h5>
                    <p className="text-sm text-slate-500">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-6">
              <button 
                onClick={handlePrev}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-600 hover:text-sky-500 hover:scale-110 transition-all border border-slate-100"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-6">
              <button 
                onClick={handleNext}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-600 hover:text-sky-500 hover:scale-110 transition-all border border-slate-100"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  currentIndex === idx ? 'bg-sky-500 w-8' : 'bg-slate-300'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
