import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-sky-500 uppercase mb-3">Visit Us</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Contact Tanmay Dental Clinic
          </h3>
          <p className="text-lg text-slate-600">
            We are conveniently located in Palanpur. Reach out to schedule your visit.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          
          {/* Contact Details */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Clinic Address</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Balaram Society, Doctor House Area,<br />
                      Near Railway Over Bridge Road,<br />
                      Palanpur, Gujarat 385001
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Phone</h4>
                    <a href="tel:+919714824821" className="text-slate-600 text-sm hover:text-sky-500 transition-colors">
                      +91 97148 24821
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Business Hours</h4>
                    <p className="text-slate-600 text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
                    <p className="text-slate-600 text-sm">Sun: 9:00 AM - 1:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-200">
                <div className="flex flex-col gap-3">
                  <a href="tel:+919714824821" className="bg-sky-500 hover:bg-sky-600 text-white text-center py-3 rounded-xl font-semibold transition-colors">
                    Call Center
                  </a>
                  <a href="#appointment" className="bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 text-center py-3 rounded-xl font-semibold transition-colors">
                    Book Appointment Online
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-3 rounded-3xl overflow-hidden shadow-lg h-[400px] lg:h-full min-h-[400px] border border-slate-100 relative bg-slate-100">
            {/* Simple iframe for Google Maps based on address */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3637.284347719001!2d72.24716491500418!3d24.179299484379768!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395ce998c3b0eb61%3A0xe1db0bcbbf323c2a!2sDoctor%20House%20Area%2C%20Palanpur%2C%20Gujarat%20385001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale-[0.2] contrast-[1.1]"
              title="Tanmay Dental Clinic Location Map"
            ></iframe>
          </div>

        </div>

      </div>
    </section>
  );
}
