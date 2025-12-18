import { BarChart3, TrendingUp, Briefcase, Globe2 } from 'lucide-react';

const services = [
  { 
    icon: BarChart3, 
    title: 'Market Research', 
    desc: 'In-depth market analysis and consumer insights to drive informed business decisions and identify growth opportunities.', 
    items: ['Market Sizing', 'Consumer Insights', 'Competitive Analysis'] 
  },
  { 
    icon: TrendingUp, 
    title: 'Growth Strategy', 
    desc: 'Strategic planning to overcome challenges and achieve sustainable expansion with measurable outcomes.', 
    items: ['Strategic Planning', 'SOP Development', 'Financial Modeling'] 
  },
  { 
    icon: Briefcase, 
    title: 'Mergers & Acquisitions', 
    desc: 'Expert guidance through due diligence, valuation, and deal advisory for strategic transactions.', 
    items: ['Due Diligence', 'Valuation', 'Deal Advisory'] 
  },
  { 
    icon: Globe2, 
    title: 'Internationalization', 
    desc: 'Designing strategies for products and services to expand across multiple countries seamlessly.', 
    items: ['Market Entry', 'Global Strategy', 'Partnerships'] 
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-8">
        <header className="text-center mb-16">
          <h2 className="text-[48px] leading-[1.2] font-bold text-gray-900 mb-6">
            Providing the Best Consulting Solutions<br/>for Our Clients
          </h2>
          <p className="text-[17px] text-gray-600 max-w-4xl mx-auto leading-[1.7]">
            Our consulting services combine deep industry expertise with data-driven insights to help businesses navigate complexity and achieve their strategic goals.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <article key={idx} className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center">
                    <Icon className="w-8 h-8 text-emerald-600" aria-hidden="true" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-[22px] font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-[15px] text-gray-600 leading-[1.7] mb-4">{service.desc}</p>
                  <ul className="space-y-1">
                    {service.items.map((item, i) => (
                      <li key={i} className="text-[14px] text-gray-500">{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}