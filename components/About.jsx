import { Star, ArrowRight } from 'lucide-react';

const testimonials = [
  { text: 'Really impressed with the service and the results!', rating: 4.5 },
  { text: 'Excellent service for targeted lead generation.', rating: 4.5 },
  { text: 'I have super enjoyed working with MARC.', rating: 4.5 }
];

export default function About() {
  return (
    <section id="about" className="py-32 bg-gray-50 relative">
      <div className="absolute top-20 right-20" aria-hidden="true">
        <svg className="w-48 h-48 opacity-5" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="3" fill="none" className="text-emerald-600"/>
          <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="3" fill="none" className="text-emerald-600"/>
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-8">
        <header className="text-center mb-16">
          <h2 className="text-[48px] leading-[1.2] font-bold text-gray-900 mb-6">
            Leading Business Consulting Firm<br/>Based in India
          </h2>
          <p className="text-[18px] text-gray-600 leading-[1.7] max-w-4xl mx-auto">
            MARC combines deep industry experience, Big 4 expertise, and cutting-edge analytics to deliver insights that help businesses make better decisions and achieve sustainable growth.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8 mb-14">
          {testimonials.map((item, index) => (
            <article key={index} className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="flex items-center mb-4" aria-label={`${item.rating} out of 5 stars`}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-emerald-600 fill-emerald-600 mr-1" />
                ))}
              </div>
              <p className="text-gray-700 text-[15px] leading-[1.7] mb-4 italic">"{item.text}"</p>
              <p className="text-gray-500 text-[13px]">Rated {item.rating} on Trustpilot</p>
            </article>
          ))}
        </div>

        <div className="text-center">
          <button className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white h-14 px-8 text-[15px] font-medium rounded-full inline-flex items-center transition-colors">
            View Our Services
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}