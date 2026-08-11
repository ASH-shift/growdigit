const stats = [
  { value: '8+', label: 'Years of Experience' },
  { value: '500+', label: 'Happy Clients' },
  { value: '1200+', label: 'Campaigns Launched' },
  { value: '98%', label: 'Client Retention' },
];

const values = [
  { icon: '🎯', title: 'Results-Driven', desc: 'Every strategy is built around your specific business goals and measurable outcomes.' },
  { icon: '🔍', title: 'Transparent', desc: 'Real-time reporting with no hidden fees. You always know exactly where your budget goes.' },
  { icon: '💡', title: 'Innovative', desc: 'We stay ahead of algorithm updates and emerging trends to keep you competitive.' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-4">
            Who We Are
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            About{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">
              GrowDigit
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text */}
          <div>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We help businesses grow using modern digital marketing strategies including SEO, paid advertising, and social media management.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Founded with a simple mission — to make world-class digital marketing accessible to every business — we've helped hundreds of companies across industries scale their online presence and revenue.
              Our team of certified experts brings deep expertise across all major digital channels, ensuring every campaign delivers measurable, lasting results.
            </p>

            {/* Values */}
            <div className="flex flex-col gap-4">
              {values.map((v) => (
                <div key={v.title} className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-orange-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all duration-200">
                  <span className="text-2xl flex-shrink-0 mt-0.5">{v.icon}</span>
                  <div>
                    <p className="font-bold text-gray-800 mb-1">{v.title}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white rounded-3xl p-7 border border-orange-100 shadow-sm hover:shadow-xl hover:shadow-orange-50 hover:-translate-y-1 transition-all duration-300 text-center group"
              >
                <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-orange-500 to-rose-500 mb-2 group-hover:scale-110 transition-transform duration-200 inline-block">
                  {s.value}
                </p>
                <p className="text-gray-500 text-sm font-medium">{s.label}</p>
              </div>
            ))}

            {/* Quote card */}
            <div className="col-span-2 bg-gradient-to-br from-orange-500 to-rose-500 rounded-3xl p-7 text-white shadow-xl shadow-orange-200">
              <svg className="w-8 h-8 text-white/40 mb-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-lg font-medium leading-relaxed text-white/90">
                "Our clients don't just see better numbers — they build stronger brands and more resilient businesses."
              </p>
              <p className="mt-4 text-white/70 text-sm font-semibold">— GrowDigit Team</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
