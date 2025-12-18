const steps = [
  { 
    step: 'Step 1', 
    title: 'Planning the Roadmap', 
    desc: 'We analyze your business needs and develop a strategic roadmap for growth.' 
  },
  { 
    step: 'Step 2', 
    title: 'Strategy Implementation', 
    desc: 'Our team works alongside you to execute the strategy with precision.' 
  },
  { 
    step: 'Step 3', 
    title: 'Optimizing Through Empowerment', 
    desc: 'We ensure sustainable results through continuous optimization and support.' 
  }
];

export default function ThreeSteps() {
  return (
    <section className="py-32 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-[1400px] mx-auto px-8">
        <header className="text-center mb-16">
          <h2 className="text-[48px] font-bold text-gray-900 mb-4">Three Simple Steps to Work with Us</h2>
        </header>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((item, idx) => (
            <article key={idx} className="text-center">
              <div className="mb-6">
                <span className="inline-block px-5 py-2 bg-emerald-100 text-emerald-600 rounded-full text-[13px] font-semibold">{item.step}</span>
              </div>
              <h3 className="text-[22px] font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-[15px] text-gray-600 leading-[1.7]">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}