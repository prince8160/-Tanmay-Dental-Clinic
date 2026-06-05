'use client';

import { motion } from 'motion/react';
import { BadgeCheck, Sparkles, Activity, Layers, Smile } from 'lucide-react';

export function Services() {
  const services = [
    {
      id: 1,
      title: "Dental Check-Ups",
      description: "Comprehensive examinations to maintain optimal oral health and catch issues early.",
      icon: <Activity className="w-7 h-7" />,
      color: "bg-blue-50 text-blue-600 border-blue-100",
      delay: 0.1
    },
    {
      id: 2,
      title: "Dental Bonding",
      description: "Repair chipped, cracked, or discolored teeth with tooth-colored composite resin.",
      icon: <Layers className="w-7 h-7" />,
      color: "bg-sky-50 text-sky-600 border-sky-100",
      delay: 0.2
    },
    {
      id: 3,
      title: "Cosmetic Dentistry",
      description: "Enhance your smile with premium whitening, veneers, and aesthetic treatments.",
      icon: <Sparkles className="w-7 h-7" />,
      color: "bg-indigo-50 text-indigo-600 border-indigo-100",
      delay: 0.3
    },
    {
      id: 4,
      title: "Dental Implants",
      description: "Permanent, natural-looking tooth replacements for a complete and functional smile.",
      icon: <BadgeCheck className="w-7 h-7" />,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
      delay: 0.4
    },
    {
      id: 5,
      title: "Dentures",
      description: "Custom-fitted, comfortable partial and complete dentures to restore your confidence.",
      icon: <Smile className="w-7 h-7" />,
      color: "bg-amber-50 text-amber-600 border-amber-100",
      delay: 0.5
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-sky-500 uppercase mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Premium Treatments Tailored to You
          </h3>
          <p className="text-lg text-slate-600">
            We offer a comprehensive range of advanced dental services using the latest technology in a comfortable, relaxed environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: service.delay }}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
            >
              {/* Hover gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl z-0" />
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border ${service.color}`}>
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed mb-6">{service.description}</p>
                <div className="flex items-center text-sm font-bold text-sky-600 group-hover:text-sky-700">
                  <span className="mr-2 group-hover:mr-3 transition-all">Learn More</span>
                  &rarr;
                </div>
              </div>
            </motion.div>
          ))}
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.6 }}
             className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-8 shadow-md flex flex-col justify-center items-center text-center relative overflow-hidden h-full"
          >
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
             <div className="relative z-10">
               <h4 className="text-2xl font-bold text-white mb-4">Need a specialized treatment?</h4>
               <p className="text-sky-100 mb-6">Our expert team is equipped to handle complex dental procedures.</p>
               <a href="#contact" className="bg-white text-sky-600 px-6 py-3 rounded-full font-bold text-sm hover:bg-slate-50 transition-colors shadow-lg">
                 Contact Us Today
               </a>
             </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
