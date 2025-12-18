import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const blogs = [
  { 
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&q=85', 
    title: 'Content Marketing Steps That Will Help You to Grow Your Business', 
    desc: 'The macro-environment, over which a firm holds little control, consists of a variety of external factors that manifest on a large scale.', 
    date: 'February 13, 2022', 
    category: 'Articles' 
  },
  { 
    img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop&q=85', 
    title: 'Top Five Trends for Small Investment Companies Marketing', 
    desc: 'The micro-environment, over which a firm holds a greater amount control, typically includes Employees, Suppliers and the Media.', 
    date: 'February 11, 2023', 
    category: 'Tutorials' 
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-12 gap-12 mb-12">
          {/* Left Side - Text and Button */}
          <div className="lg:col-span-4">
            <h2 className="text-[48px] leading-[1.1] font-bold text-gray-900 mb-4">Our Blog</h2>
            <p className="text-[17px] text-gray-600 leading-[1.7] mb-8">Check the best consulting resources and the latest news about our company.</p>
            <button className="bg-pink-500 hover:bg-pink-600 text-white h-14 px-8 text-[15px] font-medium rounded-full inline-flex items-center transition-colors">
              Read All Articles
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>

          {/* Right Side - Blog Cards */}
          <div className="lg:col-span-8">
            <div className="grid md:grid-cols-2 gap-8">
              {blogs.map((blog, idx) => (
                <article key={idx} className="group overflow-hidden hover:shadow-2xl rounded-2xl border-0 bg-white transition-shadow">
                  <div className="relative overflow-hidden">
                    <Image 
                      src={blog.img} 
                      alt={blog.title} 
                      width={600}
                      height={400}
                      className="w-full h-56 object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-[20px] font-bold text-gray-900 mb-3 leading-[1.3] hover:text-emerald-600 cursor-pointer">
                      {blog.title}
                    </h3>
                    <p className="text-[15px] text-gray-600 leading-[1.7] mb-4">
                      {blog.desc}
                    </p>
                    <div className="flex items-center text-[13px] text-gray-500">
                      <time dateTime={blog.date}>{blog.date}</time>
                      <span className="mx-2">•</span>
                      <span>{blog.category}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}