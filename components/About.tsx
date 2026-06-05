'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

export function About() {
  const highlights = [
    "Patient-first philosophy",
    "Advanced laser technology",
    "Comfortable, anxiety-free environment",
    "Personalized care plans",
    "Professional treatment approach"
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Modern Dental Clinic Interior"
                fill
                className="object-cover"
                unoptimized
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating element */}
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs border border-slate-100">
              <div className="flex gap-4 items-center mb-2">
                <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center text-sky-600 font-bold text-xl">
                  10+
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Years Experience</h4>
                  <p className="text-sm text-slate-500">In Dental Care</p>
                </div>
              </div>
            </div>
            {/* Background shape */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-sky-50 rounded-full -z-10 blur-3xl"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-sky-500 uppercase mb-3">About Tanmay Dental Clinic</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Redefining the standard of private dental healthcare.
            </h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Located in the heart of Palanpur, Tanmay Dental Clinic provides an ultra-premium, hospital-grade dental experience. We blend modern medical technology with a warm, patient-first approach to ensure every visit is comfortable and effective.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our state-of-the-art facility is designed to deliver pristine hygiene, absolute precision, and remarkable results. From routine check-ups to complex full-mouth rehabilitations, your smile is our life&apos;s work.
            </p>

            <ul className="space-y-4 mb-10">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-sky-500 shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <a 
              href="#contact" 
              className="inline-block bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg hover:-translate-y-0.5"
            >
              Get to Know Us
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
