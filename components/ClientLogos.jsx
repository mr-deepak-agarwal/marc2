const brands = [
  { name: 'Envato', url: 'https://envato.com' },
  { name: 'Unsplash', url: 'https://unsplash.com' },
  { name: 'GitHub', url: 'https://github.com' },
  { name: 'Awwwards', url: 'https://awwwards.com' }
];

export default function ClientLogos() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1400px] mx-auto px-8">
        <p className="text-center text-gray-500 mb-10 text-[14px] font-medium">Trusted by leading companies</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center">
          {brands.map((brand) => (
            <a 
              key={brand.name}
              href={brand.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center opacity-30 grayscale hover:opacity-60 hover:grayscale-0 transition-all"
              aria-label={`Visit ${brand.name} website`}
            >
              <span className="text-3xl font-bold text-gray-600">{brand.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}