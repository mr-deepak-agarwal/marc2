import Image from 'next/image';

const testimonials = [
  { 
    img: 'https://i.pravatar.cc/200?img=12', 
    quote: 'MARC brings a unique blend of big 4 exposure with a local lineage. That gives them a unique perspective and insight to add value to corporates.', 
    author: 'Deepak Tripathi', 
    role: 'President, Tulip Diagnostics' 
  },
  { 
    img: 'https://i.pravatar.cc/200?img=15', 
    quote: 'We were immensely satisfied with the attention to detailing. The team was highly sensitive to our needs, very flexible and result oriented.', 
    author: 'Anand Chatterjee', 
    role: 'GM, Planet Hollywood' 
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-8">
        <header className="text-center mb-16">
          <h2 className="text-[48px] font-bold text-gray-900">Clients Stories</h2>
        </header>

        <div className="grid md:grid-cols-2 gap-12">
          {testimonials.map((testimonial, idx) => (
            <article key={idx} className="bg-gradient-to-br from-gray-50 to-white p-10 rounded-3xl">
              <div className="flex items-start space-x-6">
                <Image 
                  src={testimonial.img} 
                  alt={`${testimonial.author}, ${testimonial.role}`} 
                  width={96}
                  height={96}
                  className="w-24 h-24 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="text-6xl text-emerald-600 leading-none mb-4" aria-hidden="true">"</div>
                  <blockquote className="text-[16px] text-gray-700 leading-[1.7] mb-6 italic">{testimonial.quote}</blockquote>
                  <cite className="not-italic">
                    <div className="font-bold text-gray-900 text-[15px]">{testimonial.author}</div>
                    <div className="text-gray-500 text-[13px] mt-1">{testimonial.role}</div>
                  </cite>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}