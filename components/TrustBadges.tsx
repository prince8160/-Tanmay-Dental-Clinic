import { ShieldCheck, Stethoscope, Microscope, HeartHandshake, IndianRupee } from 'lucide-react';

export function TrustBadges() {
  const badges = [
    { icon: <Stethoscope className="w-8 h-8" />, title: "Experienced Care" },
    { icon: <Microscope className="w-8 h-8" />, title: "Advanced Equipment" },
    { icon: <ShieldCheck className="w-8 h-8" />, title: "Safe & Hygienic" },
    { icon: <IndianRupee className="w-8 h-8" />, title: "Affordable Treatment" },
    { icon: <HeartHandshake className="w-8 h-8" />, title: "Patient-Focused" },
  ];

  return (
    <section className="py-12 bg-white relative z-20 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {badges.map((badge, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-16 h-16 rounded-2xl bg-sky-50 text-sky-500 flex items-center justify-center mb-4 group-hover:bg-sky-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                {badge.icon}
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-slate-700">{badge.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
