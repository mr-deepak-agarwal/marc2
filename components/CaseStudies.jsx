import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const categories = [
  'Business to business', 
  'Non-profit business', 
  'Business to customer', 
  'Ecommerce'
];

const studies = [
  { 
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&h=350&fit=crop&q=85', 
    title: 'Strategic Market Entry for Global Healthcare Brand', 
    metric: '3X', 
    label: 'Market Share Growth' 
  },
  { 
    img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=500&h=350&fit=crop&q=85', 
    title: 'Digital Transformation for Hospitality Leader', 
    metric: '70%', 
    label: 'Operational Efficiency' 
  },
  { 
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=350&fit=crop&q=85', 
    title: 'M&A Advisory for Manufacturing Giant', 
    metric: '$50M+', 
    label: 'Deal Value' 
  }
];

export default function CaseStudies() {
  return (
    <section id="portfolio" className="py-32 bg-white relative">
      <div className="absolute top-20 right-20" aria-hidden="true">
        <svg className="w-56 h-56 opacity-5" viewBox="0 0 200 200" fill="currentColor">
          <path d="M0 100 Q50 0, 100 0 T200 100 T100 200 T0 100" className="text-emerald-600"/>
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-8">
        <header className="text-center mb-12">
          <h2 className="text-[48px] font-bold text-gray-900 mb-4">Case Studies</h2>
          <p className="text-[17px] text-gray-600">We help brands and businesses stand out in the changing landscape.</p>
        </header>

        <div className="flex flex-wrap justify-center gap-3 mb-12" role="group" aria-label="Filter case studies">
          {categories.map((cat) => (
            <button key={cat} className="px-6 py-2.5 rounded-full border-2 text-gray-600 border-gray-200 hover:border-emerald-600 hover:text-emerald-600 text-[14px] font-medium transition-colors">
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {studies.map((study, idx) => (
            <article key={idx} className="group overflow-hidden hover:shadow-2xl rounded-2xl border-0 bg-white transition-shadow">
              <div className="relative overflow-hidden">
                <Image 
                  src={study.img} 
                  alt={study.title} 
                  width={500}
                  height={350}
                  className="w-full h-56 object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-[19px] font-bold text-gray-900 mb-6 leading-[1.4]">{study.title}</h3>
                <div className="mb-2">
                  <span className="text-5xl font-bold text-emerald-600">{study.metric}</span>
                </div>
                <p className="text-gray-500 text-[14px]">{study.label}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-14">
          <button className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white h-14 px-8 text-[15px] font-medium rounded-full inline-flex items-center transition-colors">
            Read All Case Studies
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}