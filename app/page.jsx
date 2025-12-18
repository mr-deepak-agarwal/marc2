// app/page.jsx
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import CTABanner from '@/components/CTABanner';
import ClientLogos from '@/components/ClientLogos';
import Services from '@/components/Services';
import CTAWithImage from '@/components/CTAWithImage';
import CaseStudies from '@/components/CaseStudies';
import ThreeSteps from '@/components/ThreeSteps';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';
import Newsletter from '@/components/Newsletter';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <Navbar />
      <Hero />
      <About />
      <CTABanner />
      <ClientLogos />
      <Services />
      <CTAWithImage />
      <CaseStudies />
      <ThreeSteps />
      <Testimonials />
      <Blog />
      <Newsletter />
      <Contact />
      <Footer />
    </main>
  );
}
