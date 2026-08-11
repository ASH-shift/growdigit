export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-rose-50"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-6 animate-fade-in-up">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              #1 Digital Marketing Agency
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6 animate-fade-in-up delay-100">
              Grow Your Business with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">
                Digital Marketing
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-500 leading-relaxed mb-8 max-w-lg animate-fade-in-up delay-200">
              We craft data-driven strategies that drive real growth — from SEO and paid ads to social media that converts your audience into loyal customers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold rounded-2xl shadow-xl shadow-orange-200 hover:shadow-orange-300 hover:scale-105 transition-all duration-300 text-lg"
              >
                Get Free Consultation
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 font-bold rounded-2xl border-2 border-orange-100 hover:border-orange-300 hover:bg-orange-50 transition-all duration-300 text-lg"
              >
                Our Services
              </a>
            </div>

            {/* Stats */}
            <div className="mt-12 flex gap-8 animate-fade-in-up delay-400">
              {[
                { value: '500+', label: 'Clients Served' },
                { value: '10x', label: 'Avg. ROI' },
                { value: '98%', label: 'Satisfaction' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl sm:text-3xl font-extrabold text-orange-500">{stat.value}</p>
                  <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Illustration */}
          <div className="hidden lg:flex justify-center items-center animate-float">
            <div className="relative w-[420px] h-[420px]">
              {/* Main card */}
              <div className="absolute inset-8 bg-white rounded-3xl shadow-2xl shadow-orange-100 flex flex-col items-center justify-center p-8 border border-orange-50">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-rose-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-200">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <p className="text-gray-800 font-bold text-xl text-center mb-2">Revenue Growth</p>
                <p className="text-gray-400 text-sm text-center">Your brand, amplified</p>
                <div className="mt-6 w-full bg-orange-50 rounded-2xl p-4 flex items-end gap-1 h-20">
                  {[30, 50, 40, 70, 60, 90, 80, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-orange-400 to-rose-400"
                      style={{ height: `${h}%`, opacity: 0.5 + i * 0.07 }}
                    />
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute top-4 right-0 bg-white rounded-2xl shadow-lg shadow-orange-100 px-4 py-2 flex items-center gap-2 border border-orange-50">
                <span className="text-xl">🚀</span>
                <span className="text-gray-700 font-semibold text-sm">+127% Traffic</span>
              </div>
              <div className="absolute bottom-4 left-0 bg-white rounded-2xl shadow-lg shadow-rose-100 px-4 py-2 flex items-center gap-2 border border-rose-50">
                <span className="text-xl">⭐</span>
                <span className="text-gray-700 font-semibold text-sm">5.0 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L48 50C96 40 192 20 288 16.7C384 13.3 480 26.7 576 30C672 33.3 768 26.7 864 23.3C960 20 1056 20 1152 23.3C1248 26.7 1344 33.3 1392 36.7L1440 40V60H0Z" fill="#fffaf5" />
        </svg>
      </div>
    </section>
  );
}
