import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import ScrollButton from './ScrollButton';

export default function CTAWithImage() {
  return (
    <section className="py-32 bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <svg className="w-full h-full" viewBox="0 0 1440 320">
          <path fill="white" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
      
      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Image
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=500&fit=crop&q=85"
              alt="Business team collaborating in consultation meeting"
              width={700}
              height={500}
              className="rounded-[32px] shadow-2xl w-full"
            />
          </div>
          <div>
            <h2 className="text-[42px] leading-[1.2] font-bold mb-6">
              Looking for exclusive consulting services? Contact us today.
            </h2>
            <p className="text-[17px] text-emerald-50 mb-8 leading-[1.7]">
              Get free online consultation for your brand and discover how we can help you achieve your business goals.
            </p>
            <ScrollButton 
              targetId="contact"
              className="bg-white text-emerald-600 hover:bg-gray-50 h-14 px-8 text-[15px] font-medium rounded-md inline-flex items-center transition-colors"
            >
              Get Free Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </ScrollButton>
          </div>
        </div>
      </div>
    </section>
  );
}