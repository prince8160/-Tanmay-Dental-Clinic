'use client';

import { motion } from 'motion/react';
import { PhoneCall, CalendarDays, ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] pt-24 pb-12 lg:pt-32 lg:pb-24 flex items-center bg-slate-50 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 z-0">
         <div className="absolute top-[-10%] right-[-5%] w-[40rem] h-[40rem] rounded-full bg-sky-100/60 blur-[100px]" />
         <div className="absolute bottom-[-10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-blue-50/80 blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Text Area */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-semibold mb-6 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
            </span>
            Accepting New Patients
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
            Your Smile Deserves <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">
              Expert Care
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-8 max-w-xl">
            Advanced Dental Treatments, Modern Technology, and Personalized Care for Every Patient. Experience dentistry re-imagined.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a 
              href="#appointment"
              className="inline-flex justify-center items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl shadow-sky-500/30 hover:-translate-y-1 hover:shadow-sky-500/40 group"
            >
              Book Appointment
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="tel:+919714824821"
              className="inline-flex justify-center items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 hover:border-slate-300 px-8 py-4 rounded-xl font-semibold text-lg transition-all"
            >
              <PhoneCall className="w-5 h-5 text-sky-500" />
              Call Now
            </a>
          </div>

          <div className="flex items-center gap-6 text-slate-600">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-sm relative relative bg-slate-200">
                   <Image 
                     src={`https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80&ixlib=rb-4.0.3`}
                     alt="Patient"
                     fill
                     className="object-cover"
                     unoptimized
                     referrerPolicy="no-referrer"
                   />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <span className="text-sm font-medium mt-1">
                <strong>5.0</strong> / 5.0 from 500+ reviews
              </span>
            </div>
          </div>
        </motion.div>

        {/* Image Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative lg:h-[600px] flex items-center justify-center"
        >
          {/* Main image container */}
          <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-sky-900/10 border-8 border-white bg-slate-200">
            <Image 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Professional Dentist with Patient"
              fill
               className="object-cover"
              unoptimized
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Floating cards */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-10 -left-6 md:-left-12 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 flex gap-4 items-center"
          >
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
               <CalendarDays className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Mon-Sat</p>
              <p className="text-xs text-slate-500">9:00 AM - 7:00 PM</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 -right-4 md:-right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 flex gap-4 items-center"
          >
            <div className="flex flex-col">
              <p className="text-sm font-bold text-slate-800">+10 Years</p>
              <p className="text-xs text-slate-500 break-words max-w-[100px]">Experience</p>
            </div>
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
               <Star className="w-6 h-6 fill-current" />
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
