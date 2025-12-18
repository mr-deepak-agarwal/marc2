import Image from 'next/image';
import { Star, BarChart3, TrendingUp, Globe2, CheckCircle2 } from 'lucide-react';
import ScrollButton from './ScrollButton';

export default function Hero() {
  return (
    <section id="home" className="pt-16 pb-32 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Image with Pills */}
          <div className="relative order-2 lg:order-1 mt-12">
            <div className="absolute -top-10 -left-10 grid grid-cols-10 gap-[6px] opacity-30" aria-hidden="true">
              {[...Array(50)].map((_, i) => (
                <div key={i} className="w-[6px] h-[6px] rounded-full bg-gray-300"></div>
              ))}
            </div>
            
            <div className="absolute -top-6 left-8 z-10" aria-hidden="true">
              <Star className="w-10 h-10 text-yellow-400 fill-yellow-400" />
            </div>

            <div className="relative rounded-[32px] overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=700&h=850&fit=crop&q=90"
                alt="Professional business consultant in modern office setting"
                width={700}
                height={850}
                priority
                className="w-full h-auto"
              />
              
              <div className="absolute top-10 left-8 bg-white rounded-full pl-2 pr-5 py-2 shadow-2xl flex items-center space-x-3">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <span className="font-semibold text-gray-900 text-[15px]">Market Research</span>
              </div>
              
              <div className="absolute top-32 left-8 bg-white rounded-full pl-2 pr-5 py-2 shadow-2xl flex items-center space-x-3">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <span className="font-semibold text-gray-900 text-[15px]">Growth Strategy</span>
              </div>
              
              <div className="absolute top-[224px] left-8 bg-white rounded-full pl-2 pr-5 py-2 shadow-2xl flex items-center space-x-3">
                <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Globe2 className="w-6 h-6 text-white" />
                </div>
                <span className="font-semibold text-gray-900 text-[15px]">M&A Advisory</span>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2 pt-8">
            <h1 className="text-[64px] leading-[1.1] font-bold text-gray-900 mb-7">
              Strategic Business<br/>Consulting Agency
            </h1>
            <p className="text-[18px] text-gray-600 leading-[1.7] mb-8">
              We're a global consulting firm delivering data-driven insights and strategic solutions to businesses across 30+ countries.
            </p>
            
            <ScrollButton 
              targetId="contact"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-14 text-[15px] font-medium rounded-md mb-8"
            >
              Get a Consultation
            </ScrollButton>
            
            <ul className="space-y-3">
              <li className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                <span className="text-gray-600 text-[15px]">No credit card required</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                <span className="text-gray-600 text-[15px]">Free 30 minute consultation</span>
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                <span className="text-gray-600 text-[15px]">Free business analysis report</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 w-full" aria-hidden="true">
        <svg viewBox="0 0 1440 100" fill="none" className="w-full h-20 text-gray-50">
          <path d="M0,50 Q360,0 720,50 T1440,50 L1440,100 L0,100 Z" fill="currentColor"/>
        </svg>
      </div>
    </section>
  );
}