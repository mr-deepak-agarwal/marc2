import { MapPin, Mail, Phone } from 'lucide-react';
import ContactForm from './ContactForm';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Address',
    content: '2nd Floor, CMM Building, Rua de Ourém, Panaji, Goa 403001, India',
    link: { text: 'See Map', href: 'https://maps.google.com' }
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'contact@marcglocal.com',
    link: { text: 'Say Hello', href: 'mailto:contact@marcglocal.com' }
  },
  {
    icon: Phone,
    title: 'Phone',
    content: '+91 93596 28675',
    link: { text: 'Call now', href: 'tel:+919359628675' }
  }
];

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8 mb-16">
        <header className="text-center">
          <h2 className="text-[48px] leading-[1.1] font-bold text-gray-900 mb-4">
            Let's have a conversation
          </h2>
          <p className="text-[17px] text-gray-600 max-w-3xl mx-auto leading-[1.7]">
            We're open to talking to good people. Just say hello, and we'll start productive cooperation. Start your own success story.
          </p>
        </header>
      </div>
      
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side - Green Gradient with Contact Cards */}
          <div className="bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 p-12 rounded-3xl relative overflow-hidden shadow-lg">
            <div className="absolute inset-0 opacity-10" aria-hidden="true">
              <svg className="w-full h-full" viewBox="0 0 1440 320">
                <path fill="white" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
              </svg>
            </div>

            <div className="relative z-10 space-y-6 h-full flex flex-col justify-center">
              {contactInfo.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <article key={idx} className="bg-white/95 backdrop-blur-sm rounded-2xl p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-emerald-600" aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-[18px] font-bold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-[14px] text-gray-600 leading-[1.6] mb-2">{item.content}</p>
                        <a 
                          href={item.link.href} 
                          className="text-emerald-600 hover:text-emerald-700 font-medium text-[13px] underline"
                          {...(item.link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {item.link.text}
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="flex items-center">
            <div className="w-full">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}