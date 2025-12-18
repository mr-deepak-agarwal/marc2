import ScrollButton from './ScrollButton';

export default function CTABanner() {
  return (
    <section className="py-16 bg-gradient-to-r from-emerald-500 to-emerald-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <svg className="w-full h-full" viewBox="0 0 1440 320">
          <path fill="white" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
      
      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white">
            <h2 className="text-[36px] font-bold mb-2">Get free business consultation online</h2>
            <p className="text-emerald-50 text-[16px]">Contact us and get free strategic consultation for your business.</p>
          </div>
          <ScrollButton 
            targetId="contact"
            className="bg-white text-emerald-600 hover:bg-gray-50 h-14 px-8 text-[15px] font-medium rounded-md whitespace-nowrap flex-shrink-0 transition-colors"
          >
            Get a Consultation
          </ScrollButton>
        </div>
      </div>
    </section>
  );
}