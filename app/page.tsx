import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { TrustBadges } from '@/components/TrustBadges';
import { Services } from '@/components/Services';
import { About } from '@/components/About';
import { Gallery } from '@/components/Gallery';
import { AppointmentForm } from '@/components/AppointmentForm';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { FloatingActions } from '@/components/FloatingActions';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans selection:bg-sky-500/30 selection:text-sky-900">
      <Header />
      <Hero />
      <TrustBadges />
      <Services />
      <About />
      <Gallery />
      <Testimonials />
      <AppointmentForm />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingActions />
    </main>
  );
}
