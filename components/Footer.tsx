import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-sky-400 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-sky-500/30">
                T
              </div>
              <div>
                <h1 className="font-bold text-xl leading-tight text-white tracking-tight">Tanmay</h1>
                <p className="text-xs text-sky-400 font-medium tracking-wide uppercase">Dental Clinic</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Premium private dental healthcare in Palanpur. Combining advanced medical technology with comfort-first patient care.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#home" className="hover:text-sky-400 transition-colors">Home</Link></li>
              <li><Link href="#about" className="hover:text-sky-400 transition-colors">About Clinic</Link></li>
              <li><Link href="#gallery" className="hover:text-sky-400 transition-colors">Smile Gallery</Link></li>
              <li><Link href="#testimonials" className="hover:text-sky-400 transition-colors">Patient Stories</Link></li>
              <li><Link href="#appointment" className="hover:text-sky-400 transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Treatments</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#services" className="hover:text-sky-400 transition-colors">General Dentistry</Link></li>
              <li><Link href="#services" className="hover:text-sky-400 transition-colors">Cosmetic Solutions</Link></li>
              <li><Link href="#services" className="hover:text-sky-400 transition-colors">Dental Implants</Link></li>
              <li><Link href="#services" className="hover:text-sky-400 transition-colors">Root Canal Treatment</Link></li>
              <li><Link href="#services" className="hover:text-sky-400 transition-colors">Orthodontics</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Business Hours</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Mon - Sat:</span>
                <span className="text-white">9:00 AM - 7:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Sunday:</span>
                <span className="text-white">9:00 AM - 1:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Tanmay Dental Clinic. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
